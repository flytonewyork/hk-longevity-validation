#pragma once
#include <cstdint>
#include <cstdio>
#include <cstring>
#include <cmath>

namespace baseline {

// Locked Baseline Quiet v2.3 Hardware GPIO Map (ESP32-S3-DevKitC-1 N16R8, Zero Strapping Pins!)
struct PinMap {
    static constexpr int EPD_MOSI = 11;
    static constexpr int EPD_SCK  = 12;
    static constexpr int EPD_CS   = 10;
    static constexpr int EPD_DC   = 9;
    static constexpr int EPD_RST  = 8;
    static constexpr int EPD_BUSY = 13;

    static constexpr int SCD41_SDA = 4;
    static constexpr int SCD41_SCL = 5;

    static constexpr int ENC_A  = 1;
    static constexpr int ENC_B  = 2;
    static constexpr int ENC_SW = 7;   // 6.0N ALPS EC11E15244G1 / Bourns PEC11H push switch

    static constexpr int MIC_SCK = 15; // Single centered INMP441
    static constexpr int MIC_WS  = 16;
    static constexpr int MIC_SD  = 17;

    static constexpr int SPK_BCLK = 18; // MAX98357A -> 2030 Cavity Speaker
    static constexpr int SPK_LRC  = 21;
    static constexpr int SPK_DIN  = 47;
};

static constexpr int EPD_W = 264;
static constexpr int EPD_H = 176;

enum class OperatingMode : uint8_t { CLIMB = 0, HOLD = 1 };
enum class Screen : uint8_t { HOME = 0, CLOCK = 1, AIR = 2, GOALS = 3, VOICE = 4 };
enum class SubMode : uint8_t { NONE = 0, STAMP_PICK = 1, ALARM_MENU = 2, ALARM_TIME = 3, GOAL_PICK = 4 };
enum class VoiceState : uint8_t { IDLE = 0, LISTENING = 1, WAITING_AI = 2, SPEAKING = 3 };

struct Goal {
    const char* code;
    const char* name;
    const char* unit;
    const char* goal_lbl;
    const char* draw_lbl;
    float t0_val;
    float cur_val;
    float daily_delta;
    int t0_x;
    int cur_x;
    int day;
    int total_days;
    bool stamped_today;
    uint8_t stamp_type; // CLIMB: 0=CLEAN,1=PARTIAL,2=OFF | HOLD: 0=STRONG,1=STEADY,2=REST
};

// Anti-anxiety 7-day rolling weight smoother for HOLD mode (Garmin Index S2 Wi-Fi scale sync)
struct HoldEquilibrium {
    float baseline_kg = 68.5f;
    float steady_band_kg = 1.5f;  // Calm [67.0 .. 70.0 kg] steady band
    float raw_weights_7d[7] = {68.9f, 68.1f, 68.6f, 67.9f, 68.8f, 68.2f, 68.3f};
    uint8_t sample_count = 7;
    uint8_t rhythm_7d[7] = {1, 1, 1, 1, 2, 1, 0}; // 1=STRONG, 2=STEADY, 3=REST, 0=today pending
    bool stamped_today = false;
    uint8_t today_stamp = 0; // 0=STRONG, 1=STEADY, 2=REST

    void push_weigh_in(float kg) {
        if (kg < 30.0f || kg > 200.0f) return;
        for (int i = 0; i < 6; ++i) raw_weights_7d[i] = raw_weights_7d[i + 1];
        raw_weights_7d[6] = kg;
        if (sample_count < 7) sample_count++;
    }

    float smoothed_7d_kg() const {
        if (sample_count == 0) return baseline_kg;
        float sum = 0.0f;
        for (int i = 7 - sample_count; i < 7; ++i) sum += raw_weights_7d[i];
        return sum / static_cast<float>(sample_count);
    }

    bool in_steady_band() const {
        return std::fabs(smoothed_7d_kg() - baseline_kg) <= steady_band_kg;
    }
};

struct DeviceState {
    OperatingMode mode = OperatingMode::CLIMB;
    bool has_scd41 = true; // Auto-detected via I2C 0x62 on boot (false on countertop HOLD units!)

    Screen screen = Screen::HOME;
    SubMode submode = SubMode::NONE;
    VoiceState voice_state = VoiceState::IDLE;

    uint8_t goal_idx = 0;
    uint8_t goal_cursor = 0;
    uint8_t stamp_cursor = 0;
    uint8_t alarm_menu_cursor = 0;

    uint8_t hour = 7;
    uint8_t minute = 14;
    int temp_c = 19;
    int co2_ppm = 680;
    int co2_peak_ppm = 1420;

    bool alarm_on = true;
    int alarm_mins = 7 * 60 + 15; // 07:15
    bool alarm_ringing = false;

    bool wifi_connected = true;
    bool ble_provisioning = false;
    uint8_t offline_queue_count = 0;

    // Audio & VAD guardrails
    uint32_t listen_ms = 0;
    uint32_t silence_ms = 0;
    bool speaker_active = false;

    char last_heard[96] = "Skipped rice & sake at Yardbird, took 4g EPA.";
    char last_reply[128] = "Clean execution. Hepatic VLDL blunted. Day 19 stamped.";

    HoldEquilibrium hold;

    Goal goals[4] = {
        {"TG",   "TRIGLYCERIDES",   "mmol/L", "<1.0 GOAL",  "T1 DRAW JAN 10", 1.80f, 1.34f, -0.02f, 198, 134, 18, 90,  false, 0},
        {"ApoB", "APOLIPOPROTEIN B","g/L",    "<0.70 GOAL", "T1 DRAW FEB 14", 1.22f, 0.84f, -0.01f, 206, 122, 42, 90,  false, 0},
        {"VAT",  "VISCERAL FAT",    "g",      "<400g GOAL", "DXA MAR 20",     680.f, 515.f, -3.00f, 200, 140, 64, 180, false, 0},
        {"VT1",  "ZONE 2 POWER",    "W",      ">210W GOAL", "HKU FEB 02",     182.f, 196.f, +0.40f, 196, 136, 35, 90,  false, 0}
    };

    bool is_quiet_hours() const {
        return (hour >= 21 || hour < 7);
    }
};

// Pure deterministic firmware controller (zero Arduino globals -> 100% HIL testable on host + ESP32-S3!)
class BaselineController {
public:
    DeviceState st;

    void configure_mode(OperatingMode mode, bool has_scd41 = true) {
        st.mode = mode;
        st.has_scd41 = has_scd41;
        st.screen = Screen::HOME;
        st.submode = SubMode::NONE;
    }

    void on_turn(int dir) {
        if (dir == 0) return;
        int d = (dir > 0) ? 1 : -1;
        if (st.alarm_ringing) { st.alarm_ringing = false; st.speaker_active = false; return; }
        if (st.voice_state == VoiceState::LISTENING) return;

        if (st.submode == SubMode::STAMP_PICK) {
            st.stamp_cursor = (st.stamp_cursor + d + 3) % 3;
        } else if (st.submode == SubMode::ALARM_MENU) {
            st.alarm_menu_cursor = (st.alarm_menu_cursor + d + 2) % 2;
        } else if (st.submode == SubMode::ALARM_TIME) {
            st.alarm_mins = ((st.alarm_mins + d * 5) % 1440 + 1440) % 1440;
        } else if (st.submode == SubMode::GOAL_PICK) {
            st.goal_cursor = (st.goal_cursor + d + 4) % 4;
        } else {
            int idx = static_cast<int>(st.screen);
            if (idx > 3) idx = 0;
            for (int step = 0; step < 4; ++step) {
                idx = (idx + d + 4) % 4;
                Screen cand = static_cast<Screen>(idx);
                // Countertop HOLD units without SCD41 skip AIR cleanly; HOLD skips CLIMB goal picker
                if (cand == Screen::AIR && !st.has_scd41) continue;
                if (cand == Screen::GOALS && st.mode == OperatingMode::HOLD) continue;
                st.screen = cand;
                break;
            }
        }
    }

    void on_short_click() {
        if (st.alarm_ringing) { st.alarm_ringing = false; st.speaker_active = false; return; }
        if (st.voice_state == VoiceState::LISTENING) {
            finish_voice_capture();
            return;
        }
        if (st.screen == Screen::VOICE) {
            st.screen = Screen::HOME;
            st.submode = SubMode::NONE;
            st.speaker_active = false;
            return;
        }

        if (st.screen == Screen::HOME) {
            if (st.mode == OperatingMode::HOLD) {
                if (st.submode != SubMode::STAMP_PICK) {
                    st.submode = SubMode::STAMP_PICK;
                    st.stamp_cursor = st.hold.stamped_today ? st.hold.today_stamp : 0;
                } else {
                    apply_hold_stamp(st.stamp_cursor);
                    st.submode = SubMode::NONE;
                }
            } else {
                Goal& g = st.goals[st.goal_idx];
                if (st.submode != SubMode::STAMP_PICK) {
                    st.submode = SubMode::STAMP_PICK;
                    st.stamp_cursor = g.stamped_today ? g.stamp_type : 0;
                } else {
                    apply_stamp(g, st.stamp_cursor);
                    st.submode = SubMode::NONE;
                }
            }
        } else if (st.screen == Screen::CLOCK) {
            if (st.submode == SubMode::NONE) {
                st.submode = SubMode::ALARM_MENU;
                st.alarm_menu_cursor = 0;
            } else if (st.submode == SubMode::ALARM_MENU) {
                if (st.alarm_menu_cursor == 0) {
                    st.alarm_on = true;
                    st.submode = SubMode::ALARM_TIME;
                } else {
                    st.alarm_on = !st.alarm_on;
                    st.submode = SubMode::NONE;
                }
            } else if (st.submode == SubMode::ALARM_TIME) {
                st.submode = SubMode::NONE;
            }
        } else if (st.screen == Screen::AIR) {
            st.screen = Screen::HOME;
        } else if (st.screen == Screen::GOALS) {
            if (st.submode != SubMode::GOAL_PICK) {
                st.submode = SubMode::GOAL_PICK;
                st.goal_cursor = st.goal_idx;
            } else {
                st.goal_idx = st.goal_cursor;
                st.submode = SubMode::NONE;
                st.screen = Screen::HOME;
            }
        }
    }

    // 0.8-second brief hold -> release -> hands-free listening with 1.5s VAD silence auto-stop!
    void on_brief_hold_800ms() {
        if (st.alarm_ringing) { st.alarm_ringing = false; st.speaker_active = false; return; }
        st.submode = SubMode::NONE;
        st.screen = Screen::VOICE;
        st.voice_state = VoiceState::LISTENING;
        st.listen_ms = 0;
        st.silence_ms = 0;
        st.speaker_active = false;
    }

    // 5-second hold enters BLE 5.0 Wi-Fi provisioning mode
    void on_long_hold_5000ms() {
        st.ble_provisioning = true;
        st.wifi_connected = false;
    }

    void on_audio_vad_tick(uint32_t dt_ms, bool speech_detected) {
        if (st.voice_state != VoiceState::LISTENING) return;
        st.listen_ms += dt_ms;
        if (speech_detected) st.silence_ms = 0;
        else st.silence_ms += dt_ms;
        if ((st.listen_ms >= 600 && st.silence_ms >= 1500) || st.listen_ms >= 15000) {
            finish_voice_capture();
        }
    }

    void on_anchor_ai_reply(const char* heard, const char* reply, uint8_t auto_stamp) {
        std::snprintf(st.last_heard, sizeof(st.last_heard), "%s", heard);
        std::snprintf(st.last_reply, sizeof(st.last_reply), "%s", reply);
        if (st.mode == OperatingMode::HOLD) apply_hold_stamp(auto_stamp);
        else apply_stamp(st.goals[st.goal_idx], auto_stamp);
        st.screen = Screen::VOICE;
        // HARD HARDWARE GUARDRAIL: Speaker NEVER activates during Quiet Hours (21:00 - 07:00)!
        if (st.is_quiet_hours()) {
            st.voice_state = VoiceState::IDLE;
            st.speaker_active = false;
        } else {
            st.voice_state = VoiceState::SPEAKING;
            st.speaker_active = true;
        }
    }

    void on_co2_sample(int ppm) {
        if (!st.has_scd41 || ppm < 350 || ppm > 10000) return;
        st.co2_ppm = ppm;
        if (ppm > st.co2_peak_ppm) st.co2_peak_ppm = ppm;
    }

    void on_garmin_weight_sample(float kg) {
        st.hold.push_weigh_in(kg);
    }

    void on_wifi_status(bool connected) {
        st.wifi_connected = connected;
        if (connected && st.offline_queue_count > 0) {
            st.offline_queue_count = 0;
        }
    }

private:
    void finish_voice_capture() {
        st.voice_state = VoiceState::WAITING_AI;
        if (!st.wifi_connected && st.offline_queue_count < 30) {
            st.offline_queue_count++;
            st.voice_state = VoiceState::IDLE;
        }
    }

    void apply_stamp(Goal& g, uint8_t stamp_type) {
        if (!g.stamped_today) {
            g.day += 1;
            g.cur_val += g.daily_delta;
            if (g.cur_x > 78) g.cur_x -= 4;
        }
        g.stamped_today = true;
        g.stamp_type = stamp_type % 3;
        if (!st.wifi_connected && st.offline_queue_count < 30) {
            st.offline_queue_count++;
        }
    }

    void apply_hold_stamp(uint8_t stamp_type) {
        uint8_t s = stamp_type % 3; // 0=STRONG, 1=STEADY, 2=REST
        st.hold.stamped_today = true;
        st.hold.today_stamp = s;
        st.hold.rhythm_7d[6] = static_cast<uint8_t>(s + 1);
        if (!st.wifi_connected && st.offline_queue_count < 30) {
            st.offline_queue_count++;
        }
    }
};

// Exact 1-bit 264x176 E-Ink Framebuffer Renderer (matches GDEY027T91 pixel-for-pixel!)
class Framebuffer1Bit {
public:
    uint8_t px[EPD_H][EPD_W]; // 0 = paper white (#F3F4EE), 1 = pure black ink (#141517)

    void clear() { std::memset(px, 0, sizeof(px)); }
    void set(int x, int y, uint8_t v = 1) {
        if (x >= 0 && x < EPD_W && y >= 0 && y < EPD_H) px[y][x] = v;
    }
    void hline(int x0, int x1, int y, int t = 1) {
        for (int dy = 0; dy < t; ++dy)
            for (int x = x0; x <= x1; ++x) set(x, y + dy, 1);
    }
    void vline(int x, int y0, int y1, int t = 1, bool dashed = false) {
        for (int y = y0; y <= y1; ++y) {
            if (dashed && ((y / 3) % 2 == 1)) continue;
            for (int dx = 0; dx < t; ++dx) set(x + dx, y, 1);
        }
    }
    void fill_circle(int cx, int cy, int r, uint8_t ink = 1) {
        for (int dy = -r; dy <= r; ++dy)
            for (int dx = -r; dx <= r; ++dx)
                if (dx * dx + dy * dy <= r * r) set(cx + dx, cy + dy, ink);
    }
    void stroke_circle(int cx, int cy, int r) {
        for (int dy = -r; dy <= r; ++dy)
            for (int dx = -r; dx <= r; ++dx) {
                int d2 = dx * dx + dy * dy;
                if (d2 <= r * r && d2 >= (r - 2) * (r - 2)) set(cx + dx, cy + dy, 1);
            }
    }
    void draw_rect(int x, int y, int w, int h, bool filled = false) {
        if (filled) {
            for (int yy = y; yy < y + h; ++yy)
                for (int xx = x; xx < x + w; ++xx) set(xx, yy, 1);
        } else {
            hline(x, x + w - 1, y); hline(x, x + w - 1, y + h - 1);
            vline(x, y, y + h - 1); vline(x + w - 1, y, y + h - 1);
        }
    }

    static const uint8_t* glyph_5x7(char c) {
        if (c >= 'a' && c <= 'z') c = static_cast<char>(c - 'a' + 'A');
        switch (c) {
            case '0': { static const uint8_t g[5]={0x3E,0x51,0x49,0x45,0x3E}; return g; }
            case '1': { static const uint8_t g[5]={0x00,0x42,0x7F,0x40,0x00}; return g; }
            case '2': { static const uint8_t g[5]={0x42,0x61,0x51,0x49,0x46}; return g; }
            case '3': { static const uint8_t g[5]={0x21,0x41,0x45,0x4B,0x31}; return g; }
            case '4': { static const uint8_t g[5]={0x18,0x14,0x12,0x7F,0x10}; return g; }
            case '5': { static const uint8_t g[5]={0x27,0x45,0x45,0x45,0x39}; return g; }
            case '6': { static const uint8_t g[5]={0x3C,0x4A,0x49,0x49,0x30}; return g; }
            case '7': { static const uint8_t g[5]={0x01,0x71,0x09,0x05,0x03}; return g; }
            case '8': { static const uint8_t g[5]={0x36,0x49,0x49,0x49,0x36}; return g; }
            case '9': { static const uint8_t g[5]={0x06,0x49,0x49,0x29,0x1E}; return g; }
            case 'A': { static const uint8_t g[5]={0x7E,0x11,0x11,0x11,0x7E}; return g; }
            case 'B': { static const uint8_t g[5]={0x7F,0x49,0x49,0x49,0x36}; return g; }
            case 'C': { static const uint8_t g[5]={0x3E,0x41,0x41,0x41,0x22}; return g; }
            case 'D': { static const uint8_t g[5]={0x7F,0x41,0x41,0x22,0x1C}; return g; }
            case 'E': { static const uint8_t g[5]={0x7F,0x49,0x49,0x49,0x41}; return g; }
            case 'F': { static const uint8_t g[5]={0x7F,0x09,0x09,0x09,0x01}; return g; }
            case 'G': { static const uint8_t g[5]={0x3E,0x41,0x49,0x49,0x7A}; return g; }
            case 'H': { static const uint8_t g[5]={0x7F,0x08,0x08,0x08,0x7F}; return g; }
            case 'I': { static const uint8_t g[5]={0x00,0x41,0x7F,0x41,0x00}; return g; }
            case 'J': { static const uint8_t g[5]={0x20,0x40,0x41,0x3F,0x01}; return g; }
            case 'K': { static const uint8_t g[5]={0x7F,0x08,0x14,0x22,0x41}; return g; }
            case 'L': { static const uint8_t g[5]={0x7F,0x40,0x40,0x40,0x40}; return g; }
            case 'M': { static const uint8_t g[5]={0x7F,0x02,0x0C,0x02,0x7F}; return g; }
            case 'N': { static const uint8_t g[5]={0x7F,0x04,0x08,0x10,0x7F}; return g; }
            case 'O': { static const uint8_t g[5]={0x3E,0x41,0x41,0x41,0x3E}; return g; }
            case 'P': { static const uint8_t g[5]={0x7F,0x09,0x09,0x09,0x06}; return g; }
            case 'Q': { static const uint8_t g[5]={0x3E,0x41,0x51,0x21,0x5E}; return g; }
            case 'R': { static const uint8_t g[5]={0x7F,0x09,0x19,0x29,0x46}; return g; }
            case 'S': { static const uint8_t g[5]={0x46,0x49,0x49,0x49,0x31}; return g; }
            case 'T': { static const uint8_t g[5]={0x01,0x01,0x7F,0x01,0x01}; return g; }
            case 'U': { static const uint8_t g[5]={0x3F,0x40,0x40,0x40,0x3F}; return g; }
            case 'V': { static const uint8_t g[5]={0x1F,0x20,0x40,0x20,0x1F}; return g; }
            case 'W': { static const uint8_t g[5]={0x3F,0x40,0x38,0x40,0x3F}; return g; }
            case 'X': { static const uint8_t g[5]={0x63,0x14,0x08,0x14,0x63}; return g; }
            case 'Y': { static const uint8_t g[5]={0x07,0x08,0x70,0x08,0x07}; return g; }
            case 'Z': { static const uint8_t g[5]={0x61,0x51,0x49,0x45,0x43}; return g; }
            case '.': { static const uint8_t g[5]={0x00,0x60,0x60,0x00,0x00}; return g; }
            case ':': { static const uint8_t g[5]={0x00,0x36,0x36,0x00,0x00}; return g; }
            case '/': { static const uint8_t g[5]={0x20,0x10,0x08,0x04,0x02}; return g; }
            case '-': { static const uint8_t g[5]={0x08,0x08,0x08,0x08,0x08}; return g; }
            case '<': { static const uint8_t g[5]={0x08,0x14,0x22,0x41,0x00}; return g; }
            case '>': { static const uint8_t g[5]={0x00,0x41,0x22,0x14,0x08}; return g; }
            case '|': { static const uint8_t g[5]={0x00,0x00,0x7F,0x00,0x00}; return g; }
            case '*': { static const uint8_t g[5]={0x00,0x1C,0x1C,0x1C,0x00}; return g; }
            default:  { static const uint8_t g[5]={0x00,0x00,0x00,0x00,0x00}; return g; }
        }
    }

    void draw_text(int x, int y, const char* s, int scale = 1, uint8_t ink = 1) {
        int cx = x;
        for (size_t i = 0; s[i] != '\0'; ++i) {
            const uint8_t* g = glyph_5x7(s[i]);
            for (int col = 0; col < 5; ++col) {
                for (int row = 0; row < 7; ++row) {
                    if (g[col] & (1 << row)) {
                        for (int sy = 0; sy < scale; ++sy)
                            for (int sx = 0; sx < scale; ++sx)
                                set(cx + col * scale + sx, y + row * scale + sy, ink);
                    }
                }
            }
            cx += 6 * scale;
        }
    }

    static int gauss_y(int x) {
        double z = (x - 138.0) / 40.0;
        return static_cast<int>(std::round(134.0 - 44.0 * std::exp(-0.5 * z * z)));
    }

    // Unified entry point dispatches automatically to CLIMB Bell-Curve or HOLD Equilibrium Horizon!
    void render_home(const DeviceState& st) {
        if (st.mode == OperatingMode::HOLD) render_hold_equilibrium(st);
        else render_home_bell_curve(st);
    }

    // HOLD Mode (Chronic Care / Oncology Stewardship): No-glasses typography (14px-28px),
    // 7-day anti-anxiety smoothed weight inside YOUR BASELINE band, zero countdowns, zero shame!
    void render_hold_equilibrium(const DeviceState& st) {
        clear();
        char buf[64];
        const float sm = st.hold.smoothed_7d_kg();

        // 1. Clean Large Top Bar (scale=2 -> 14px tall! Hides CO2 cleanly if has_scd41 == false!)
        std::snprintf(buf, sizeof(buf), "%02u:%02u", st.hour, st.minute);
        draw_text(10, 6, buf, 2, 1);
        if (st.has_scd41) {
            std::snprintf(buf, sizeof(buf), "%d PPM", st.co2_ppm);
            draw_text(154, 10, buf, 1, 1);
        } else {
            draw_text(204, 6, "HOLD", 2, 1);
        }
        hline(8, 255, 25, 2);

        // 2. Hero 7-Day Smoothed Weight (scale=4 -> 28px tall no-glasses readability!) + Steady Pill
        draw_text(10, 32, "YOUR BASELINE  7D AVG", 1, 1);
        std::snprintf(buf, sizeof(buf), "%.1f", sm);
        draw_text(10, 44, buf, 4, 1);
        draw_text(112, 58, "KG", 2, 1);

        // Calm Zero-Shame Status Badge (STRONG / STEADY / REST — never red/guilt!)
        const char* badge = "CHECK IN";
        if (st.hold.stamped_today) {
            badge = (st.hold.today_stamp == 0) ? "STRONG" : (st.hold.today_stamp == 1 ? "STEADY" : "REST");
        }
        draw_rect(162, 42, 92, 26, st.hold.stamped_today);
        draw_text(170, 48, badge, 2, st.hold.stamped_today ? 0 : 1);

        // 3. Calm Equilibrium Horizon Band (Y = 92..118, hatched steady band around baseline_kg!)
        hline(14, 250, 105, 2);
        // Steady band region X = 76..188
        for (int x = 76; x <= 188; ++x) {
            for (int y = 94; y <= 116; ++y) {
                if (((x + y) % 6) == 0) set(x, y, 1);
            }
        }
        vline(76, 92, 118, 2, false);
        vline(188, 92, 118, 2, false);
        // Smoothed weight position dot (clamped gently inside track X = 28..236)
        float norm = (sm - st.hold.baseline_kg) / (st.hold.steady_band_kg * 2.0f);
        if (norm < -1.0f) norm = -1.0f;
        if (norm > 1.0f) norm = 1.0f;
        int dot_x = static_cast<int>(std::round(132.0f + norm * 88.0f));
        fill_circle(dot_x, 105, 7, 1);
        fill_circle(dot_x, 105, 3, 0); // Crisp bullseye ring

        std::snprintf(buf, sizeof(buf), "%.1f", st.hold.baseline_kg - st.hold.steady_band_kg);
        draw_text(64, 122, buf, 1, 1);
        draw_text(112, 122, "STEADY", 1, 1);
        std::snprintf(buf, sizeof(buf), "%.1f", st.hold.baseline_kg + st.hold.steady_band_kg);
        draw_text(178, 122, buf, 1, 1);

        // 4. Quiet 7-Day Rhythm Strip (Y = 148..168, zero /90 countdown!)
        hline(8, 255, 138, 1);
        draw_text(10, 152, "7D", 2, 1);
        for (int i = 0; i < 7; ++i) {
            int cx = 62 + i * 28;
            uint8_t s = st.hold.rhythm_7d[i];
            if (s == 1) {
                fill_circle(cx, 157, 7, 1);          // STRONG = solid black dot
            } else if (s == 2) {
                stroke_circle(cx, 157, 7);
                fill_circle(cx, 157, 3, 1);          // STEADY = bullseye dot
            } else if (s == 3) {
                stroke_circle(cx, 157, 7);           // REST = calm open ring
            } else {
                stroke_circle(cx, 157, 6);           // Today pending = subtle open ring
            }
        }
    }

    void render_home_bell_curve(const DeviceState& st) {
        clear();
        const Goal& g = st.goals[st.goal_idx];
        char buf[64];

        // 1. Top Status Bar (Y = 7..16, rule at Y = 22)
        std::snprintf(buf, sizeof(buf), "%02u:%02u", st.hour, st.minute);
        draw_text(10, 8, buf, 1, 1);
        if (st.has_scd41) {
            std::snprintf(buf, sizeof(buf), "%d PPM", st.co2_ppm);
            draw_text(108, 8, buf, 1, 1);
        }
        std::snprintf(buf, sizeof(buf), "%dC HK", st.temp_c);
        draw_text(216, 8, buf, 1, 1);
        hline(8, 255, 22, 1);

        // 2. Biomarker Title & Large Readout (left) + DAY Badge (right)
        draw_text(10, 29, g.name, 1, 1);
        if (g.cur_val >= 100.0f) std::snprintf(buf, sizeof(buf), "%.0f", g.cur_val);
        else std::snprintf(buf, sizeof(buf), "%.2f", g.cur_val);
        draw_text(10, 41, buf, 3, 1);
        int unit_x = 14 + static_cast<int>(std::strlen(buf)) * 18;
        draw_text(unit_x, 55, g.unit, 1, 1);

        // DAY 18/90 Commitment Badge (inverts solid black when stamped today!)
        draw_rect(176, 32, 78, 18, g.stamped_today);
        std::snprintf(buf, sizeof(buf), g.stamped_today ? "DAY %d/%d *" : "DAY %d/%d", g.day, g.total_days);
        draw_text(182, 38, buf, 1, g.stamped_today ? 0 : 1);
        draw_text(178, 55, g.stamped_today ? "LOCKED IN" : "CLICK STAMP", 1, 1);

        // 3. Optimal Left-Tail Diagonal Braun Hatch (X = 12..94)
        for (int x = 12; x <= 94; ++x) {
            int cy = gauss_y(x);
            for (int y = cy + 1; y < 134; ++y) {
                if (((x + y) % 5) == 0) set(x, y, 1);
            }
        }
        vline(94, gauss_y(94), 134, 1, true);
        draw_text(14, 139, g.goal_lbl, 1, 1);

        // 4. Gaussian Bell Curve Stroke (2px crisp) & Baseline Axis
        for (int x = 12; x <= 252; ++x) {
            int y = gauss_y(x);
            set(x, y, 1); set(x, y + 1, 1);
        }
        hline(10, 254, 134, 2);

        // 5. T0 Baseline Dotted Pin + Label
        vline(g.t0_x, gauss_y(g.t0_x), 134, 1, true);
        if (g.t0_val >= 100.0f) std::snprintf(buf, sizeof(buf), "T0 %.0f", g.t0_val);
        else std::snprintf(buf, sizeof(buf), "T0 %.2f", g.t0_val);
        draw_text(g.t0_x - 16, 139, buf, 1, 1);

        // 6. Live Biomarker Needle (bold 3px vertical + solid black dot on curve!)
        int cy = gauss_y(g.cur_x);
        vline(g.cur_x - 1, cy, 134, 3, false);
        fill_circle(g.cur_x, cy, 4);

        // 7. Footer Rule (Y = 152) + Blood Draw & Alarm Status
        hline(8, 255, 152, 1);
        std::snprintf(buf, sizeof(buf), "%s | ALM %02d:%02d",
                      g.draw_lbl, st.alarm_mins / 60, st.alarm_mins % 60);
        draw_text(10, 160, buf, 1, 1);
    }
};

} // namespace baseline
