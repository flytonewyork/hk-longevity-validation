// Baseline Deck v3.3 FINAL — Waveshare ESP32-S3-Zero-N8R8 Hardware Entrypoint
// Matches locked 17-GPIO PinMap in include/baseline_core.hpp (ZERO strapping pins!)
// Real Swiss Sensirion SEN66 (0x6B: PM1/2.5/4/10 + CO2 + Temp + RH + VOC + NOx) w/ Overnight Pulsed Silence (0.0 dBA)
// Flash via PlatformIO: `cd firmware/baseline_quiet_v2 && pio run -t upload`

#include <Arduino.h>
#include <SPI.h>
#include <Wire.h>
#include <WiFi.h>
#include <time.h>
#include <driver/i2s.h>
#include <GxEPD2_BW.h>
#include <SensirionI2cSen66.h>
#include <SensirionI2CScd4x.h>
#include <ESP32Encoder.h>
#include <ArduinoJson.h>
#include "baseline_core.hpp"

using namespace baseline;

// Replace with your HK apartment 2.4 GHz Wi-Fi (or trigger 5s hold for BLE provisioning)
static const char* WIFI_SSID = "YOUR_2_4GHZ_WIFI";
static const char* WIFI_PASS = "YOUR_WIFI_PASSWORD";

// Good Display 3.7" raw B/W panel (GDEY037T03, 416x240, 0.3s partial, 24-pin SPI DESPI-C02, RESE=0.47 Ohm)
GxEPD2_BW<GxEPD2_370_GDEY037T03, GxEPD2_370_GDEY037T03::HEIGHT> display(
    GxEPD2_370_GDEY037T03(PinMap::EPD_CS, PinMap::EPD_DC, PinMap::EPD_RST, PinMap::EPD_BUSY)
);

SensirionI2cSen66 sen66;
SensirionI2CScd4x scd4x;
ESP32Encoder encoder;
BaselineController ctrl;
Framebuffer1Bit fb;

static int64_t last_enc_count = 0;
static bool btn_down = false;
static uint32_t btn_down_ms = 0;
static bool hold800_fired = false;
static bool hold5000_fired = false;
static uint32_t last_sensor_ms = 0;
static uint32_t last_render_ms = 0;
static bool sen66_measuring = false;
static uint32_t sen66_started_ms = 0;
static bool dirty = true;

// Flush deterministic 1-bit 416x240 framebuffer directly onto GDEY037T03 E-Ink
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
    return (energy / samples) > 180;
}

void setup() {
    Serial.begin(115200);
    delay(200);
    Serial.println("\n[BASELINE DECK v3.3] Waveshare ESP32-S3-Zero-N8R8 Clinical Precision Boot");

    // 1. Hardware Rotary Encoder + ALPS EC11 (L=10mm half-shaft, 6.0N firm CLIMB or 2.5-3.5N soft HOLD)
    pinMode(PinMap::ENC_SW, INPUT_PULLUP);
    ESP32Encoder::useInternalWeakPullResistors = puType::up;
    encoder.attachHalfQuad(PinMap::ENC_A, PinMap::ENC_B);
    encoder.clearCount();

    // 2. SPI Bus -> Good Display 3.7" GDEY037T03 E-Ink (landscape 416x240, rotation 3 = FPC left)
    SPI.begin(PinMap::EPD_SCK, -1, PinMap::EPD_MOSI, PinMap::EPD_CS);
    display.init(115200, true, 2, false);
    display.setRotation(3);

    // 3. I2C Bus (with external 4.7k pull-ups on SDA/SCL -> 3.3V!)
    //    Auto-detect Swiss Sensirion SEN66 @ 0x6B (3.3V ONLY! PM1/2.5/4/10 + CO2 + Temp + RH + VOC + NOx)
    //    Fallback: SCD41 @ 0x62, or cleanly hides AIR screen on HOLD countertop builds.
    Wire.begin(PinMap::SCD41_SDA, PinMap::SCD41_SCL);
    Wire.setClock(100000);
    Wire.beginTransmission(0x6B);
    ctrl.st.has_sen66 = (Wire.endTransmission() == 0);
    Wire.beginTransmission(0x62);
    ctrl.st.has_scd41 = ctrl.st.has_sen66 || (Wire.endTransmission() == 0);

    if (ctrl.st.has_sen66) {
        Serial.println("[SEN66] Swiss All-in-One Air Lab detected @ 0x6B (overnight pulsed 0.0 dBA)");
        sen66.begin(Wire, 0x6B);
        sen66.stopMeasurement();
        delay(1050);
        sen66.startContinuousMeasurement();
        sen66_measuring = true;
        sen66_started_ms = millis();
        ctrl.st.pm25_is_indoor = true;
    } else if (ctrl.st.has_scd41) {
        Serial.println("[SCD41] Solid-state CO2/T/RH fallback detected @ 0x62");
        scd4x.begin(Wire);
        scd4x.stopPeriodicMeasurement();
        delay(500);
        scd4x.setTemperatureOffset(2.0f);
        scd4x.startLowPowerPeriodicMeasurement();
    } else {
        Serial.println("[AIR] No air sensor populated (HOLD countertop build) -> AIR screen hidden.");
    }

    // 4. Dual I2S Buses (hardware-ready for v1.1 OTA voice)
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

    // B. Push Switch (Short Click / 0.8s Hold / 5.0s Hold BLE Provision)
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

    // C. Hands-Free Voice Capture + 1.5s VAD Silence Auto-Stop (v1.1 OTA ready)
    if (ctrl.st.voice_state == VoiceState::LISTENING) {
        bool speech = sample_mic_vad_frame();
        ctrl.on_audio_vad_tick(20, speech);
        if (ctrl.st.voice_state == VoiceState::WAITING_AI) {
            dirty = true;
        }
    }

    // D. Poll Swiss Sensirion SEN66 (with Overnight Pulsed-Silence Scheduler!) + HKT Clock sync
    if (now - last_sensor_ms >= 2000) {
        last_sensor_ms = now;
        ctrl.on_wifi_status(WiFi.status() == WL_CONNECTED);

        uint8_t sec = 0;
        struct tm timeinfo;
        if (getLocalTime(&timeinfo, 10)) {
            ctrl.st.hour = static_cast<uint8_t>(timeinfo.tm_hour);
            ctrl.st.minute = static_cast<uint8_t>(timeinfo.tm_min);
            sec = static_cast<uint8_t>(timeinfo.tm_sec);
        }

        if (ctrl.st.has_sen66) {
            const bool want_fan = ctrl.st.sen66_fan_active(sec);
            if (want_fan && !sen66_measuring) {
                sen66.startContinuousMeasurement();
                sen66_measuring = true;
                sen66_started_ms = now;
            } else if (!want_fan && sen66_measuring) {
                sen66.stopMeasurement(); // 0 RPM / 0.0 dBA / 3.3 mA idle
                sen66_measuring = false;
            }

            // Discard first 32s of airflow/laser spin-up (official Sensirion 30s PM2.5 settling spec, Datasheet Table 2)
            if (sen66_measuring && (now - sen66_started_ms >= 32000)) {
                uint8_t pad = 0;
                bool ready = false;
                if (sen66.getDataReady(pad, ready) == 0 && ready) {
                    float pm1 = 0, pm25 = 0, pm4 = 0, pm10 = 0, hum = 0, temp = 0, voc = 0, nox = 0;
                    uint16_t co2 = 0;
                    if (sen66.readMeasuredValues(pm1, pm25, pm4, pm10, hum, temp, voc, nox, co2) == 0) {
                        if (co2 > 0 && co2 < 10000) ctrl.on_co2_sample(static_cast<int>(co2));
                        if (!std::isnan(pm25) && pm25 >= 0.0f) ctrl.st.pm25_ugm3 = static_cast<int>(std::round(pm25));
                        if (!std::isnan(temp)) ctrl.st.temp_c = static_cast<int>(std::round(temp));
                        if (!std::isnan(hum)) ctrl.st.rh_pct = static_cast<int>(std::round(hum));
                        if (!std::isnan(voc)) ctrl.st.voc_index = static_cast<int>(std::round(voc));
                        if (!std::isnan(nox)) ctrl.st.nox_index = static_cast<int>(std::round(nox));
                        dirty = true;
                    }
                }
            }
        } else if (ctrl.st.has_scd41) {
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
    }

    // E. Fast partial E-Ink refresh when dirty (throttled >= 350ms to protect panel)
    if (dirty && (now - last_render_ms >= 350)) {
        flush_epd(false);
    }

    delay(10);
}
