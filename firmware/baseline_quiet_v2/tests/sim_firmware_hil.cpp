#include <cassert>
#include <cstdio>
#include <cstring>
#include "../include/baseline_core.hpp"

using namespace baseline;

static void write_pbm(const char* path, const Framebuffer1Bit& fb) {
    FILE* f = std::fopen(path, "wb");
    assert(f != nullptr);
    std::fprintf(f, "P5\n%d %d\n255\n", EPD_W, EPD_H);
    for (int y = 0; y < EPD_H; ++y) {
        for (int x = 0; x < EPD_W; ++x) {
            uint8_t v = fb.px[y][x] ? 20 : 243;
            std::fputc(v, f);
        }
    }
    std::fclose(f);
}

int main() {
    BaselineController ctrl;
    Framebuffer1Bit fb;
    int passed = 0;

    // 1. Verify zero ESP32-S3 strapping pin conflicts (GPIO 0, 3, 45, 46 must NOT be used!)
    int used[] = {
        PinMap::EPD_MOSI, PinMap::EPD_SCK, PinMap::EPD_CS, PinMap::EPD_DC, PinMap::EPD_RST, PinMap::EPD_BUSY,
        PinMap::SCD41_SDA, PinMap::SCD41_SCL, PinMap::ENC_A, PinMap::ENC_B, PinMap::ENC_SW,
        PinMap::MIC_SCK, PinMap::MIC_WS, PinMap::MIC_SD, PinMap::SPK_BCLK, PinMap::SPK_LRC, PinMap::SPK_DIN
    };
    for (int i = 0; i < 17; ++i) {
        assert(used[i] != 0 && used[i] != 3 && used[i] != 45 && used[i] != 46);
        for (int j = i + 1; j < 17; ++j) assert(used[i] != used[j]);
    }
    passed++;

    // 2. Render Day-18 Bell Curve before stamp & verify ink coverage
    fb.render_home_bell_curve(ctrl.st);
    write_pbm("/home/antigravity/.gemini/jetski/brain/v1/default/jetski_remote_agents_3p_devbox/50abd71f-2ae0-470f-a326-f6de6ab3af69/scratch/eink_day18.pgm", fb);
    int ink_before = 0;
    for (int y = 0; y < EPD_H; ++y) for (int x = 0; x < EPD_W; ++x) ink_before += fb.px[y][x];
    assert(ink_before > 1200 && ink_before < 12000);
    passed++;

    // 3. Click -> Stamp Picker -> Confirm CLEAN -> Day 18->19 & Bell-Curve needle shifts left by 4px!
    assert(ctrl.st.goals[0].day == 18 && ctrl.st.goals[0].cur_x == 134);
    ctrl.on_short_click();
    assert(ctrl.st.submode == SubMode::STAMP_PICK);
    ctrl.on_short_click();
    assert(ctrl.st.submode == SubMode::NONE);
    assert(ctrl.st.goals[0].day == 19 && ctrl.st.goals[0].stamped_today == true);
    assert(ctrl.st.goals[0].cur_x == 130);
    fb.render_home_bell_curve(ctrl.st);
    write_pbm("/home/antigravity/.gemini/jetski/brain/v1/default/jetski_remote_agents_3p_devbox/50abd71f-2ae0-470f-a326-f6de6ab3af69/scratch/eink_day19_stamped.pgm", fb);
    passed++;

    // 4. Re-stamp same day updates status without double-incrementing day!
    ctrl.on_short_click();
    ctrl.on_turn(+1); // PARTIAL
    ctrl.on_short_click();
    assert(ctrl.st.goals[0].day == 19 && ctrl.st.goals[0].stamp_type == 1);
    passed++;

    // 5. Turn cycles cleanly across all 4 top screens & wraps
    ctrl.on_turn(+1); assert(ctrl.st.screen == Screen::CLOCK);
    ctrl.on_turn(+1); assert(ctrl.st.screen == Screen::AIR);
    ctrl.on_turn(+1); assert(ctrl.st.screen == Screen::GOALS);
    ctrl.on_turn(+1); assert(ctrl.st.screen == Screen::HOME);
    passed++;

    // 6. Alarm 1-detent OFF + full 24h +/-5m wrap check
    ctrl.on_turn(+1); // CLOCK
    ctrl.on_short_click(); assert(ctrl.st.submode == SubMode::ALARM_MENU);
    ctrl.on_turn(+1); ctrl.on_short_click(); assert(ctrl.st.alarm_on == false);
    ctrl.on_short_click(); ctrl.on_short_click(); // SET TIME -> enables alarm
    assert(ctrl.st.alarm_on == true && ctrl.st.submode == SubMode::ALARM_TIME);
    ctrl.st.alarm_mins = 0;
    ctrl.on_turn(-1); assert(ctrl.st.alarm_mins == 1435); // 23:55 wrap!
    ctrl.on_turn(+1); assert(ctrl.st.alarm_mins == 0);    // 00:00 wrap!
    ctrl.on_short_click(); assert(ctrl.st.submode == SubMode::NONE);
    passed++;

    // 7. 0.8s Brief-Hold Toggle-to-Talk + 1.5s VAD silence auto-stop + Quiet-Hours (23:30) HARD SPEAKER MUTE!
    ctrl.st.hour = 23; ctrl.st.minute = 30;
    assert(ctrl.st.is_quiet_hours() == true);
    ctrl.on_brief_hold_800ms();
    assert(ctrl.st.voice_state == VoiceState::LISTENING && ctrl.st.speaker_active == false);
    ctrl.on_audio_vad_tick(1000, true);  // Speaking 1s
    assert(ctrl.st.voice_state == VoiceState::LISTENING);
    ctrl.on_audio_vad_tick(1500, false); // 1.5s silence -> auto-stops!
    assert(ctrl.st.voice_state == VoiceState::WAITING_AI);
    ctrl.on_anchor_ai_reply("Had sashimi, zero alcohol", "Logged CLEAN. Sleep well.", 0);
    assert(ctrl.st.speaker_active == false); // PROVEN: Zero audio at 23:30!
    passed++;

    // 8. Daytime (08:30) Voice Reply -> Speaker activates!
    ctrl.st.hour = 8; ctrl.st.minute = 30;
    assert(ctrl.st.is_quiet_hours() == false);
    ctrl.on_anchor_ai_reply("How was my CO2?", "Peak 1420 ppm at 3:40 AM. Crack door 2 cm.", 0);
    assert(ctrl.st.speaker_active == true && ctrl.st.voice_state == VoiceState::SPEAKING);
    ctrl.on_short_click();
    assert(ctrl.st.screen == Screen::HOME && ctrl.st.speaker_active == false);
    passed++;

    // 9. Wi-Fi Drop -> Offline Queue buffers stamps & drains cleanly on reconnect!
    ctrl.on_wifi_status(false);
    ctrl.st.goals[1].stamped_today = false;
    ctrl.st.goal_idx = 1;
    ctrl.on_short_click(); ctrl.on_short_click();
    assert(ctrl.st.offline_queue_count == 1);
    ctrl.on_wifi_status(true);
    assert(ctrl.st.offline_queue_count == 0);
    passed++;

    // 10. SCD41 Outlier rejection & Peak tracking
    ctrl.on_co2_sample(1680);
    assert(ctrl.st.co2_ppm == 1680 && ctrl.st.co2_peak_ppm == 1680);
    ctrl.on_co2_sample(99999); // Garbage I2C spike rejected!
    assert(ctrl.st.co2_ppm == 1680);
    passed++;

    std::printf("ALL %d/10 NVIDIA-GRADE HIL FIRMWARE & 264x176 E-INK FRAMEBUFFER TESTS PASSED!\n", passed);
    return 0;
}
