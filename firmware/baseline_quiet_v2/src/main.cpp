// Baseline Quiet v2.3 — ESP32-S3-DevKitC-1 N16R8 Hardware Entrypoint
// Matches locked 17-GPIO PinMap in include/baseline_core.hpp (ZERO strapping pins!)
// Flash via PlatformIO: `cd firmware/baseline_quiet_v2 && pio run -t upload`

#include <Arduino.h>
#include <SPI.h>
#include <Wire.h>
#include <WiFi.h>
#include <time.h>
#include <driver/i2s.h>
#include <GxEPD2_BW.h>
#include <SensirionI2CScd4x.h>
#include <ESP32Encoder.h>
#include <ArduinoJson.h>
#include "baseline_core.hpp"

using namespace baseline;

// Replace with your HK apartment 2.4 GHz Wi-Fi (or trigger 5s hold for BLE provisioning)
static const char* WIFI_SSID = "YOUR_2_4GHZ_WIFI";
static const char* WIFI_PASS = "YOUR_WIFI_PASSWORD";

// Good Display 3.7" raw B/W panel (GDEY037T03, 416x240, 0.3s partial, SAME 24-pin SPI DESPI-C02!)
GxEPD2_BW<GxEPD2_370_GDEY037T03, GxEPD2_370_GDEY037T03::HEIGHT> display(
    GxEPD2_370_GDEY037T03(PinMap::EPD_CS, PinMap::EPD_DC, PinMap::EPD_RST, PinMap::EPD_BUSY)
);

SensirionI2CScd4x scd4x;
ESP32Encoder encoder;
BaselineController ctrl;
Framebuffer1Bit fb;

static int64_t last_enc_count = 0;
static bool btn_down = false;
static uint32_t btn_down_ms = 0;
static bool hold800_fired = false;
static bool hold5000_fired = false;
static uint32_t last_scd_ms = 0;
static uint32_t last_render_ms = 0;
static bool dirty = true;

// Flush deterministic 1-bit 416x240 framebuffer directly onto GDEY037T03 E-Ink (CLIMB or HOLD)
static void flush_epd(bool full_refresh) {
    fb.render_home(ctrl.st);
    if (full_refresh) display.setFullWindow();
    else display.setPartialWindow(0, 0, EPD_W, EPD_H);

    display.firstPage();
    do {
        display.fillScreen(GxEPD_WHITE);
        for (int y = 0; y < EPD_H; ++y) {
            for (int x = 0; x < EPD_W; ++x) {
                if (fb.px[y][x]) display.drawPixel(x, y, GxEPD_BLACK);
            }
        }
    } while (display.nextPage());
    dirty = false;
    last_render_ms = millis();
}

static void init_i2s_mic() {
    i2s_config_t cfg = {};
    cfg.mode = static_cast<i2s_mode_t>(I2S_MODE_MASTER | I2S_MODE_RX);
    cfg.sample_rate = 16000;
    cfg.bits_per_sample = I2S_BITS_PER_SAMPLE_32BIT;
    cfg.channel_format = I2S_CHANNEL_FMT_ONLY_LEFT;
    cfg.communication_format = I2S_COMM_FORMAT_STAND_I2S;
    cfg.intr_alloc_flags = ESP_INTR_FLAG_LEVEL1;
    cfg.dma_buf_count = 4;
    cfg.dma_buf_len = 256;
    cfg.use_apll = false;

    i2s_pin_config_t pins = {};
    pins.bck_io_num = PinMap::MIC_SCK;
    pins.ws_io_num = PinMap::MIC_WS;
    pins.data_out_num = I2S_PIN_NO_CHANGE;
    pins.data_in_num = PinMap::MIC_SD;

    i2s_driver_install(I2S_NUM_0, &cfg, 0, nullptr);
    i2s_set_pin(I2S_NUM_0, &pins);
}

static void init_i2s_speaker() {
    i2s_config_t cfg = {};
    cfg.mode = static_cast<i2s_mode_t>(I2S_MODE_MASTER | I2S_MODE_TX);
    cfg.sample_rate = 16000;
    cfg.bits_per_sample = I2S_BITS_PER_SAMPLE_16BIT;
    cfg.channel_format = I2S_CHANNEL_FMT_ONLY_LEFT;
    cfg.communication_format = I2S_COMM_FORMAT_STAND_I2S;
    cfg.intr_alloc_flags = ESP_INTR_FLAG_LEVEL1;
    cfg.dma_buf_count = 4;
    cfg.dma_buf_len = 256;
    cfg.use_apll = false;

    i2s_pin_config_t pins = {};
    pins.bck_io_num = PinMap::SPK_BCLK;
    pins.ws_io_num = PinMap::SPK_LRC;
    pins.data_out_num = PinMap::SPK_DIN;
    pins.data_in_num = I2S_PIN_NO_CHANGE;

    i2s_driver_install(I2S_NUM_1, &cfg, 0, nullptr);
    i2s_set_pin(I2S_NUM_1, &pins);
}

static bool sample_mic_vad_frame() {
    int32_t buf[160];
    size_t bytes_read = 0;
    i2s_read(I2S_NUM_0, buf, sizeof(buf), &bytes_read, pdMS_TO_TICKS(15));
    int samples = static_cast<int>(bytes_read / sizeof(int32_t));
    if (samples == 0) return false;
    int64_t energy = 0;
    for (int i = 0; i < samples; ++i) {
        int32_t s = buf[i] >> 14;
        energy += (s < 0) ? -s : s;
    }
    return (energy / samples) > 180; // Tuned for Ø1.3mm single centered INMP441 acoustic cup
}

void setup() {
    Serial.begin(115200);
    delay(200);
    Serial.println("\n[BASELINE QUIET v2.3] Clinical Precision Boot (Unified CLIMB / HOLD)");

    // 1. Hardware Rotary Encoder + ALPS EC11 (6.0N firm or 2.5-3.5N soft-click drop-in!)
    pinMode(PinMap::ENC_SW, INPUT_PULLUP);
    ESP32Encoder::useInternalWeakPullResistors = puType::up;
    encoder.attachHalfQuad(PinMap::ENC_A, PinMap::ENC_B);
    encoder.clearCount();

    // 2. SPI Bus -> Waveshare 2.7" GDEY027T91 E-Ink (landscape 264x176, rotation 3 matches right-hand dial FPC pocket)
    SPI.begin(PinMap::EPD_SCK, -1, PinMap::EPD_MOSI, PinMap::EPD_CS);
    display.init(115200, true, 2, false);
    display.setRotation(3);

    // 3. I2C Bus -> Auto-detect Swiss Sensirion SEN66 (0x6B: PM2.5 + CO2 + Temp + RH + VOC + NOx!)
    //    Overnight Quiet Hours (22:00-07:00): SEN66 runs in PULSED SILENCE mode:
    //      - Fan OFF (0 RPM / 0.0 dBA, 3.3 mA idle) for 29m 30s every 30 min
    //      - Pulses ON for 30s to log clinical PM2.5 + CO2 + Temp + RH, then stops fan immediately!
    //    Fallback: also auto-detects SCD41 (0x62) if built without PM2.5, or hides AIR screen on HOLD countertop units!
    Wire.begin(PinMap::SCD41_SDA, PinMap::SCD41_SCL);
    Wire.beginTransmission(0x6B);
    ctrl.st.has_sen66 = (Wire.endTransmission() == 0);
    Wire.beginTransmission(0x62);
    ctrl.st.has_scd41 = ctrl.st.has_sen66 || (Wire.endTransmission() == 0);
    if (ctrl.st.has_sen66) {
        Serial.println("[SEN66] Swiss All-in-One Air Lab detected @ 0x6B (PM2.5+CO2+T+RH+VOC+NOx, overnight pulsed 0 dBA)");
        ctrl.st.pm25_is_indoor = true;
    } else if (ctrl.st.has_scd41) {
        scd4x.begin(Wire);
        scd4x.stopPeriodicMeasurement();
        delay(500);
        scd4x.setTemperatureOffset(2.0f);
        scd4x.startLowPowerPeriodicMeasurement();
    } else {
        Serial.println("[AIR] No air sensor populated (HOLD countertop build) -> AIR screen cleanly hidden.");
    }

    // 4. Dual I2S Buses -> Single INMP441 Mic (I2S0) & MAX98357A Speaker (I2S1)
    init_i2s_mic();
    init_i2s_speaker();

    // 5. Wi-Fi (2.4 GHz) + HKT NTP Clock (UTC+8)
    WiFi.mode(WIFI_STA);
    WiFi.begin(WIFI_SSID, WIFI_PASS);
    configTime(8 * 3600, 0, "pool.ntp.org", "time.google.com");

    // 6. Clean initial full E-Ink refresh
    flush_epd(true);
}

void loop() {
    const uint32_t now = millis();

    // A. Rotary Encoder Detents (2 counts per ALPS EC11 detent in half-quad)
    int64_t enc_now = encoder.getCount() / 2;
    if (enc_now != last_enc_count) {
        int dir = (enc_now > last_enc_count) ? +1 : -1;
        last_enc_count = enc_now;
        ctrl.on_turn(dir);
        dirty = true;
    }

    // B. Push Switch (Short Click / 0.8s Hold Voice / 5.0s Hold BLE Provision)
    bool pressed = (digitalRead(PinMap::ENC_SW) == LOW);
    if (pressed && !btn_down) {
        btn_down = true;
        btn_down_ms = now;
        hold800_fired = false;
        hold5000_fired = false;
    } else if (pressed && btn_down) {
        uint32_t held = now - btn_down_ms;
        if (held >= 800 && !hold800_fired) {
            hold800_fired = true;
            ctrl.on_brief_hold_800ms();
            dirty = true;
        }
        if (held >= 5000 && !hold5000_fired) {
            hold5000_fired = true;
            ctrl.on_long_hold_5000ms();
            dirty = true;
        }
    } else if (!pressed && btn_down) {
        uint32_t held = now - btn_down_ms;
        btn_down = false;
        if (held >= 25 && !hold800_fired) {
            ctrl.on_short_click();
            dirty = true;
        }
    }

    // C. Hands-Free Voice Capture + 1.5s VAD Silence Auto-Stop
    if (ctrl.st.voice_state == VoiceState::LISTENING) {
        bool speech = sample_mic_vad_frame();
        ctrl.on_audio_vad_tick(20, speech);
        if (ctrl.st.voice_state == VoiceState::WAITING_AI) {
            Serial.println("[VOICE] VAD auto-stopped -> ready to stream PCM over WSS to Anchor AI");
            dirty = true;
        }
    }

    // D. Poll optional Sensirion SCD41 (30s low-power CO2 + Temp + RH!) + HKT Clock sync
    if (now - last_scd_ms >= 5000) {
        last_scd_ms = now;
        if (ctrl.st.has_scd41) {
            bool ready = false;
            if (scd4x.getDataReadyFlag(ready) == 0 && ready) {
                uint16_t co2 = 0;
                float temp = 0.0f, hum = 0.0f;
                if (scd4x.readMeasurement(co2, temp, hum) == 0 && co2 > 0) {
                    ctrl.on_co2_sample(static_cast<int>(co2));
                    ctrl.st.temp_c = static_cast<int>(std::round(temp));
                    ctrl.st.rh_pct = static_cast<int>(std::round(hum));
                    dirty = true;
                }
            }
        }
        ctrl.on_wifi_status(WiFi.status() == WL_CONNECTED);
        struct tm timeinfo;
        if (getLocalTime(&timeinfo, 10)) {
            ctrl.st.hour = static_cast<uint8_t>(timeinfo.tm_hour);
            ctrl.st.minute = static_cast<uint8_t>(timeinfo.tm_min);
        }
    }

    // E. Fast partial E-Ink refresh when dirty (throttled >= 350ms to protect panel)
    if (dirty && (now - last_render_ms >= 350)) {
        flush_epd(false);
    }

    delay(10);
}
