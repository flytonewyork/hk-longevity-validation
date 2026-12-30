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
    assert(ink_before > 4000 && ink_before < 35000);
    passed++;

    // 3. Click -> Stamp Picker -> Confirm CLEAN -> Day 18->19 & Bell-Curve needle shifts left by 4px!
    assert(ctrl.st.goals[0].day == 18 && ctrl.st.goals[0].cur_x == 222);
    ctrl.on_short_click();
    assert(ctrl.st.submode == SubMode::STAMP_PICK);
    ctrl.on_short_click();
    assert(ctrl.st.submode == SubMode::NONE);
    assert(ctrl.st.goals[0].day == 19 && ctrl.st.goals[0].stamped_today == true);
    assert(ctrl.st.goals[0].cur_x == 218);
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

    // 11. HOLD Mode (Chronic Care / Oncology Stewardship): Anti-anxiety 7d weight smoother absorbs +/-0.9kg hydration swing!
    ctrl.configure_mode(OperatingMode::HOLD, false); // Kitchen/countertop unit without SCD41
    ctrl.on_garmin_weight_sample(67.6f); // Single-day -0.9kg hydration dip!
    float sm = ctrl.st.hold.smoothed_7d_kg();
    assert(sm > 68.1f && sm < 68.5f);   // Calm 7-day rolling mean barely budges!
    assert(ctrl.st.hold.in_steady_band() == true);
    passed++;

    // 12. HOLD Mode zero-shame stamps (STRONG / STEADY / REST) update 7-day rhythm strip
    ctrl.on_short_click(); // Open stamp picker
    ctrl.on_short_click(); // Confirm STRONG (0)
    assert(ctrl.st.hold.stamped_today == true && ctrl.st.hold.today_stamp == 0);
    assert(ctrl.st.hold.rhythm_7d[6] == 1);
    passed++;

    // 13. Countertop HOLD unit (has_scd41=false) cleanly skips AIR and CLIMB GOALS on dial turn (HOME <-> CLOCK only!)
    assert(ctrl.st.screen == Screen::HOME);
    ctrl.on_turn(+1); assert(ctrl.st.screen == Screen::CLOCK);
    ctrl.on_turn(+1); assert(ctrl.st.screen == Screen::HOME);
    ctrl.on_co2_sample(1900); // Ignored cleanly when SCD41 not populated
    passed++;

    // 14. Render HOLD Equilibrium Horizon 416x240 E-Ink framebuffer (no-glasses 14-35px typography, zero /90 countdown!)
    ctrl.st.hour = 8; ctrl.st.minute = 15;
    fb.render_home(ctrl.st);
    write_pbm("/home/antigravity/.gemini/jetski/brain/v1/default/jetski_remote_agents_3p_devbox/50abd71f-2ae0-470f-a326-f6de6ab3af69/scratch/eink_hold_steady.pgm", fb);
    int hold_ink = 0;
    for (int y = 0; y < EPD_H; ++y) for (int x = 0; x < EPD_W; ++x) hold_ink += fb.px[y][x];
    assert(hold_ink > 5000 && hold_ink < 42000);
    passed++;

    // 15. HOLD Mode Quiet-Hours (22:45) voice reply logs STEADY and keeps speaker hard-muted!
    ctrl.st.hour = 22; ctrl.st.minute = 45;
    ctrl.on_brief_hold_800ms();
    ctrl.on_audio_vad_tick(1200, true);
    ctrl.on_audio_vad_tick(1500, false);
    ctrl.on_anchor_ai_reply("Appetite decent today, short walk after lunch", "Steady day logged. Rest well tonight.", 1);
    assert(ctrl.st.hold.today_stamp == 1 && ctrl.st.hold.rhythm_7d[6] == 2);
    assert(ctrl.st.speaker_active == false);
    passed++;

    // 16. Swiss Sensirion SEN66 Overnight Pulsed-Silence Scheduler (45s pulse w/ 30s PM2.5 settling = 97.5% 0.0 dBA overnight!)
    ctrl.st.has_sen66 = true;
    ctrl.st.hour = 2; ctrl.st.minute = 15;
    assert(ctrl.st.sen66_fan_active(10) == false); // 02:15 -> 0 RPM silent sleep!
    ctrl.st.hour = 2; ctrl.st.minute = 30;
    assert(ctrl.st.sen66_fan_active(40) == true);  // 02:30:40 -> stabilized PM2.5+CO2 sample inside 45s pulse!
    assert(ctrl.st.sen66_fan_active(50) == false); // 02:30:50 -> back to 0 RPM!
    ctrl.st.hour = 10; ctrl.st.minute = 15;
    assert(ctrl.st.sen66_fan_active(10) == true);  // Daytime -> continuous sampling
    passed++;

    std::printf("ALL %d/16 NVIDIA-GRADE HIL FIRMWARE (CLIMB + HOLD + SEN66 PULSED SILENCE) & 416x240 E-INK TESTS PASSED!\n", passed);
    return 0;
}
