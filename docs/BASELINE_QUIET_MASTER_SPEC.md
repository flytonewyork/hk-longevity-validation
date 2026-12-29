# Baseline Quiet (`基準`) — Single-Frame Vision, Hardware Spec, Sensor Stack & Shenzhen BOM

**Status:** Design Locked (Golden Square Cube + Tight-Fitted Leica Matte-Black Foam Box)  
**Target Cohort:** Hong Kong Founding 30 (`001/030 – 030/030`), Doctor-Led by Dr. Thomas Hu (`+852 9573 7700`)  
**Locked Hardware Renders:**
- Bedside Instrument (Golden Proportions): [`docs/assets/baseline-quiet/baseline_quiet_golden_final.jpg`](assets/baseline-quiet/baseline_quiet_golden_final.jpg)
- Founding 001/030 Matte-Black Box (Zero Visible Cable): [`docs/assets/baseline-quiet/baseline_quiet_leica_box_final.jpg`](assets/baseline-quiet/baseline_quiet_leica_box_final.jpg)

---

## 1. The Overarching Single-Frame Vision ("The Razor's Edge")

> **One 90-day clinical commitment. One tactile orange dial. Zero phone by the bed.**

Phones destroy health adherence because they do a million things—blue light, alerts, 40 competing scores, and manual calorie forms. **Baseline Quiet** strips longevity hardware back **95%** for Launch `v1.0` so it executes **one habit loop with 10/10 joy**:

1. **Physical Commitment on Your Nightstand (`07:14 Glance`):** A bead-blasted `6061-T6` aluminum cube (`~76 × 76 × 20 mm`) sits where your phone used to sit. Its flush, glare-free matte paper E-Ink screen quietly shows **one 90-day clinical biomarker target** (`e.g. TG 1.8 → <1.0 mmol/L`), your overnight Sleep score (synced from Apple Watch / Oura / Whoop), and your live Hong Kong bedroom `CO₂` level.
2. **One 15-Second Daily Voice Ritual (`22:30 Hold Dial`):** Press and hold the vertical knurled `#E04F26` orange corner dial. Speak naturally for 15 seconds (*"Two whiskies at Yardbird, skipped the rice, took my omega-3s"*). Accurate transcription feeds a frontier LLM + **Anchor-style 90-day longitudinal memory**—it speaks back calmly through the Braun side grille, logs your adherence, and updates the E-Ink ruler.
3. **Closed-Loop Clinical Truth (`Day 90 Proof`):** Fasting T1 venipuncture at **KingMed HK / QHMS** (signed directly by Dr. Thomas Hu) confirms real physiological movement, then you turn the dial to lock your next 90-day target.
4. **Provisioned for 10× Later — Pure OTA:** Because the hardware is a thin Wi-Fi voice + E-Ink terminal (`ESP32-S3`), every advanced Baseline OS capability (calendar pre-briefings, Foodpanda/Gmail receipt ingestion, one-sentence KingMed lab re-booking, Dr. Thomas Hu SOAP escalation, switchable coach personas) ships **over-the-air** *only* when members actually ask for it.

---

## 2. Locked Industrial Design & Proportions (Dieter Rams / iPhone Benchmark)

- **Form Factor:** Compact square `6061-T6` CNC clear-anodized silver aluminum cube (`~76 × 76 × 20 mm`), bead-blasted `180-grit` matte finish, soft `R6` corner radii, crisp perimeter chamfer.
- **Display:** Flush, zero-bezel matte paper E-Ink occupying ~66–70% of the top face with balanced iPhone-like perimeter borders. High-contrast typographic hierarchy:
  - Top bar: `TUE 29 DEC · 07:14` + single emerald status dot
  - Hero: bold `1.2 TG mmol/L`
  - Progress: bottom-ruled tick-dash vernier ruler with tiny `#E04F26` downward triangle
  - Bottom 3-column strip: `SLEEP 86` | `CO₂ 680` (w/ mini trend wave) | `RESP 13.4`
- **Single Tactile Control:** Vertical stick-up knurled `#E04F26` signal-orange anodized aluminum rotary encoder (`Ø16 mm`, `+9 mm` protrusion) nestled cleanly in the lower-right corner notch (`Turn` = cycle screens/goals, `Short Click` = select, `Hold` = speak).
- **Acoustic & Branding Discipline:** Dual tiny MEMS mic pinholes centered along the top edge; whisper-quiet `Baseline` etched ONLY on the left vertical wall; precision Braun micro-perforated speaker/CO₂ grille on the right vertical wall; smooth matte-vermilion coiled USB-C cable plugged into the rear-left port.
- **RF Physics Rule:** Bottom plate MUST be RF-transparent matte dark polycarbonate/glass (not solid aluminum) so `2.4 GHz` Wi-Fi (`ESP32-S3`) has zero Faraday-cage attenuation.
- **Packaging (`Locked`):** Tight-fitted dense matte-black CNC EVA foam inside an architectural hinged matte-black rigid box with thumb-notches and a clean lid pocket holding the `T0 PRE-FLIGHT PROTOCOL` cotton card. **Zero visible cable clutter** (cable sits beneath the lift-out foam tray).

---

## 3. Exact Sensor Stack (What's In vs. Deliberately Cut)

| Subsystem | Exact Part (V1 Locked) | Why It's In / Engineering Rationale |
| :--- | :--- | :--- |
| **MCU + Wi-Fi/BLE** | `ESP32-S3-WROOM-1-N16R8` (16MB Flash, 8MB PSRAM) | Pre-certified module (SRRC/FCC/CE/OFCA-aligned); 8MB PSRAM buffers real-time `16 kHz` PCM voice streaming effortlessly. |
| **Display** | `2.7"` or `2.9"` Matte Paper E-Ink (Good Display / Waveshare) | Zero blue light, zero flicker, holds frame at `0 mW`, looks like printed Dieter Rams paper. *(Note: `2.7"` 264×176 or `2.13"`/`2.9"` square-cropped aspect fits the square cube best.)* |
| **True Bedroom CO₂** | **Sensirion `SCD41`** (Photoacoustic NDIR CO₂ + Temp + RH) | **Real** CO₂ physics for sealed HK AC bedrooms (`1,200–1,600 ppm` spikes wreck slow-wave sleep). Never substitute cheap `$5` MOX `CCS811`/`ENS160` "eCO₂" chips. |
| **Voice Input** | `2× INMP441` (or `ICS-43434`) I²S MEMS Mics | Clean digital I²S far-field voice capture for accurate Whisper / Gemini Live transcription. |
| **Voice Output** | `MAX98357A` I²S Class-D Amp + `2030` 8Ω 2W Cavity Speaker | Warm, intelligible bedside spoken coaching through the side Braun grille. |
| **Tactile Dial** | `ALPS EC11E` 20-detent Clickable Rotary Encoder | Crisp mechanical detent feel + push-to-talk switch. |
| **DELIBERATELY CUT FROM V1** | `60 GHz mmWave Radar (Seeed MR60BHA2)` | Adds `HK$187/unit` AND requires cutting an RF-transparent radome window into the aluminum body. 95% of Founding 30 already wear Apple Watch / Oura / Whoop—sync sleep over Wi-Fi for V1; add radar in V2 only if demanded. |

---

## 4. Weekend Hackable Toy Kit (`Qty 1`, 100% Off-the-Shelf, Zero PCB/CNC)

Goal: **Talk to a working nightstand prototype by Sunday night** wired to **Gemini Live / OpenAI Realtime + Anchor-style 90-day memory JSON**.

| Part | Exact Off-the-Shelf Module | Taobao / Shenzhen Search Term | Est. Cost (`USD` / `HKD`) |
| :--- | :--- | :--- | :---: |
| **Brain + E-Ink** | Waveshare `ESP32-S3-ePaper-2.9` (or `2.7"` + `ESP32-S3-N16R8`) | `微雪 ESP32-S3 2.9寸 墨水屏` | `US$25.99` (`HK$203`) |
| **True CO₂** | Sensirion `SCD41` I²C Breakout | `SCD41 二氧化碳传感器 模块` | `US$25.00` (`HK$195`) |
| **Mic** | `INMP441` I²S MEMS Mic Module (×2) | `INMP441 I2S 麦克风模块` | `US$2.00` (`HK$16`) |
| **Amp + Speaker** | `MAX98357A` + `2030` 8Ω 2W Cavity Speaker | `MAX98357A 功放` + `2030 腔体喇叭` | `US$3.50` (`HK$27`) |
| **Dial + Knob** | `ALPS EC11` Module + `16mm` Knurled Orange Alu Knob | `EC11 编码器模块` + `16mm 铝合金 旋钮 橙色` | `US$4.50` (`HK$35`) |
| **Wires / Power** | Dupont Female-to-Female + Mini Breadboard + USB-C | Sham Shui Po (Apliu St / WECL) today | `US$3.00` (`HK$23`) |
| **TOTAL WEEKEND CART** | **Core Voice Coach + E-Ink + True CO₂ + Dial (No Radar)** | **SF Express SZ → HK (24–36h)** | **`~US$64` (`HK$500`)** |

---

## 5. Realistic 30-Unit Founding Batch Costing (Shenzhen Production)

| Cost Line (`Qty = 30`, V1 No Radar) | Per Unit (`USD`) | Per Unit (`HKD`) | Total × 30 (`HKD`) |
| :--- | :---: | :---: | :---: |
| Electronics BOM (`ESP32-S3`, raw E-Ink, bare `SCD41`, mics/amp/spk, `ALPS EC11`, USB-C/passives) | `$44.00` | `HK$343` | `HK$10,290` |
| JLCPCB 4-Layer ENIG PCB + Automated SMT Assembly (qty 30) | `$15.00` | `HK$117` | `HK$3,510` |
| CNC `6061-T6` Square Cube + RF-Safe Base + `16mm` Knurled Orange Dial (Bao'an / JLCPCB CNC) | `$35.00` | `HK$273` | `HK$8,190` |
| Tight-Fitted Matte-Black Rigid Box + CNC EVA Foam + Hidden Vermilion USB-C + Cotton `T0` Card | `$14.00` | `HK$109` | `HK$3,270` |
| **TOTAL LANDED HARDWARE COST (V1)** | **`$108.00`** | **`HK$842`** | **`~HK$25,260`** |
| *Optional One-Time NRE (Freelance SZ EE/ME for DFM CAD + 4-layer layout; or `~HK$5k` if DIY)* | — | — | *`HK$20k–HK$43k`* |

**Unit Economics Reality Check:** At **`HK$842/unit`**, the physical hardware is only **`3.5%–5.5%`** of a `HK$15,000–HK$25,000/yr` Founding Membership—creating a permanent physical moat on every member's nightstand at negligible COGS.
