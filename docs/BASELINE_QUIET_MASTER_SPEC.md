# Baseline Quiet (`基準`) — v2.0 Master Spec (Pixel- & Millimeter-Locked)

**Status:** v2.0 Engineering & Industrial Design Revision (Post-Rams & Jobs Audit)  
**Target Cohort:** Hong Kong Founding 30 (`001/030 – 030/030`), Doctor-Led by Dr. Thomas Hu (`+852 9573 7700`)  
**Locked Hardware Assets:**
- Bedside 15° Wedge Instrument: [`docs/assets/baseline-quiet/baseline_quiet_v2_wedge.jpg`](assets/baseline-quiet/baseline_quiet_v2_wedge.jpg)
- Founding 001/030 Matte-Black Box: [`docs/assets/baseline-quiet/baseline_quiet_v2_box.jpg`](assets/baseline-quiet/baseline_quiet_v2_box.jpg)

---

## 1. Overarching Single-Frame Vision ("The Toothbrush for Long-Term Health")

> **One physical commitment in your home. One silent click every day. Zero phone by the bed.**

1. **Unified Environmental Commitment Loop (`CLIMB` vs. `HOLD` Onboarding Config):** Long-term health fails in the adherence chasm between clinic visits. Claiming a dedicated physical spot on a nightstand or breakfast counter wires the brain into an effortless daily stewardship loop—configured once during onboarding by asking: *"Where is your baseline, and is your goal to **improve (`CLIMB`)** it or **hold it steady (`HOLD`)**?"*
   - **`CLIMB` Mode (Longevity / Performance):** Finite 90/180-day blocks (`DAY 18 / 90` + `T1 DRAW JAN 10`) moving a biomarker needle across the Bell Curve (`TG 1.8 → <1.0 mmol/L`, `ApoB`, `DEXA VAT`, `Zone 2 VT1`).
   - **`HOLD` Mode (Chronic Care / Oncology Stewardship):** Continuous, open-ended equilibrium—**zero clinical countdowns, zero `/ 90` sprint denominators, zero disease reminders on glass.** Displays a calm **Equilibrium Horizon (`YOUR BASELINE`)** and a quiet 7-day rhythm strip (`● ● ● ● ○ ● ●`) using zero-shame stamps (`STRONG ✓ / STEADY ~ / REST ○`) and no-glasses typography (`20–28 px` hero, `≥12 px` minimum labels).
2. **Anti-Anxiety Measurement Smoothing & Asymmetric Care Layer:** Daily body weight swings (`±0.5–1.0 kg`) from hydration, sodium, or medication create needless weigh-in stress, and daily BIA muscle-% fluctuates wildly. The device's hardware, UI, and cloud integration are built to **smooth out volatile swings, lower friction, and reduce anxiety while preserving control, dignity, and adherence**—showing a **7-day rolling Equilibrium Band** on E-Ink while Anchor Cloud silently monitors true 14-day weight velocity, overnight RHR/HRV/respiration drift, and auto-compiles 1-page pre-clinic briefs for the care/family layer (with consent).
3. **1-Second Silent Click First; Voice Optional (`Zero 11pm Spouse Friction`):**
   - **Default Ritual (`Short Click`):** One crisp tactile *thunk* on the `#E04F26` orange dial (`6.0 N` firm or `2.5–3.5 N` comfort-click `M7` drop-in for sensitive/neuropathic fingertips) locks today's commitment → `300 ms` partial E-Ink refresh → **zero audio**.
   - **Optional Voice Check-In (`0.8s Hold & Release`):** Speak a hands-free 10–15 second note anytime (Cantonese, Mandarin, or English; auto-stops `1.5s` after speaking). During **Quiet Hours (`21:00–07:00`)**, the Anchor AI reply renders **silently on E-Ink** (speaker hard-muted). During daytime (`07:00–21:00`), warm spoken coaching plays through the right Braun grille.
4. **Immediate Garmin Ecosystem Sync & Closed-Loop Clinical Proof:** Thin `ESP32-S3` Wi-Fi hardware integrates directly via Anchor Cloud with **Garmin Index S2 (Wi-Fi scale)** + **Garmin Forerunner 965** (official **Garmin Connect Personal API** for rapid single-account prototypes; free **Connect Developer Starter Tier** push webhooks for cohort scale), alongside fasting T1 venipuncture at KingMed HK / QHMS under Dr. Thomas Hu. Calendar guardrails, receipt sync, one-sentence lab booking, and SOAP briefs unlock over-the-air *only* when members ask.

---

## 2. Exact Millimeter Mechanical & DFM Specification (Zero Collisions)

Built strictly around a **real off-the-shelf fast-partial-refresh monochrome B/W E-Ink panel** — zero notched-glass fantasy, zero 15-second multi-color flash.

| Dimension / Feature | Exact Millimeter Spec | Engineering & Ergonomic Proof |
| :--- | :--- | :--- |
| **Footprint (`W × D`)** | **`84.0 × 72.0 mm`**, `R6.0 mm` outer corners | Compact bedside presence; generous interior volume for thermal isolation. |
| **Ergonomic Bedside Angle** | **`15.0°` sloped wedge** (`12.0 mm` front edge → `31.3 mm` rear edge; sloped face length `74.5 mm`) | Effortlessly readable from a pillow at `60–90 cm` without lifting; eliminates flat-slab viewing glare. |
| **E-Ink Panel (Real Part)** | **Good Display `GDEY027T91` (`2.7"` B/W, `264 × 176 px`, `0.3s` partial refresh)** | Physical outline `70.42 × 45.80 × 0.98 mm`; active area **`57.29 × 38.19 mm`**. Pure 1-bit B/W = crisp paper look + `300 ms` partial refresh. |
| **Display Placement on Sloped Face** | Active window centered horizontally (`X = 13.35–70.65 mm`), `Y = 10.0–48.2 mm`, flush under `0.55 mm` anti-glare etched cover glass | `10.0 mm` top margin houses **one centered `Ø0.9 mm` MEMS mic pinhole (`1× INMP441 / ICS-43434`)** at `X = W/2, Y = 5.0 mm`. Zero visible plastic bezel. |
| **Rotary Encoder (`ALPS EC11E`)** | Centered at **`X = 68.0 mm, Y = 61.5 mm`** (lower-right aluminum deck below glass) | `Ø16.0 mm` knurled `#E04F26` orange aluminum cap (`+6.5 mm` protrusion from a `2.0 mm` recessed chamfered well). **`5.3 mm` solid aluminum bridge** to E-Ink glass edge; **`8.0 mm`** to right wall; **`5.0 mm`** to front edge. Zero glass/wall/boss collision; box lid foam has `8.5 mm` recessed relief pocket so knob never touches the cotton card. |
| **Thermal & Acoustic Isolation (`SCD41` vs. Speaker)** | **`SCD41`** mounted on a **thermally slotted PCB peninsula** (`1.5 mm` air-gap routing slots) behind dedicated **`3×6` passive vent on LEFT wall**. **`2030` 8Ω 2W cavity speaker** gasket-sealed behind **`4×10` Braun grille on RIGHT wall**. `ESP32-S3` positioned rear-right. | Eliminates self-heating drift and speaker acoustic-pressure corruption of the photoacoustic `SCD41` CO₂ cavity. |
| **Stability, Weight & RF Base** | **`140 g` full-footprint CNC brass ballast plate (with explicit RF keepout window beneath the `ESP32-S3` antenna)** + matte dark **RF-transparent polycarbonate bottom plate** + full-perimeter **Shore 50A silicone foot ring** | Total mass **`~290 g`**. Zero sliding or rocking during off-center push-to-click; `2.4 GHz` Wi-Fi radiates freely through the non-metal base. |
| **Power Entry & Cable** | Recessed **bottom-rear center USB-C port** + **limp, zero-memory soft-silicone matte-vermilion (`#E04F26`) USB-C cable** | Zero spring torque (never drags the instrument across stone); flush rear cable routing. |
| **Branding Discipline** | Whisper-quiet `Baseline` laser-etched ONLY on the lower-left vertical side wall | Zero logos or Chinese characters cluttering the top display plane. |

---

## 3. Pixel-Accurate `264 × 176 px` Monochrome B/W E-Ink UI Specification

Pure **1-bit monochrome (`#141517` ink on `#F3F4EE` paper)** — zero color-ink fantasies. Every pixel serves one job:

| Screen Zone | Pixel Band (`Y`) | Exact Content (Home Screen) | Why Every Pixel Earns Its Place |
| :--- | :---: | :--- | :--- |
| **Header Bar** | `Y = 0–24 px` (`1px` bottom rule) | Left: `TUE 29 DEC · 07:14` · Right: `CO₂ 680 ppm` (flips inverted black pill `CO₂ 1,380!` if `>1,100 ppm`) | Live time + live actionable HK bedroom air quality (nothing else). |
| **Daily Hero** | `Y = 25–128 px` | Left: Giant `DAY 18` (`/ 90` muted) · Right: Crisp `LOCKED ✓` (solid black pill) or `CLICK TO LOCK` (outlined pill) · Below: Full-width **`240 px` bottom-ruled vernier tick ruler (`0–90`)** with solid black downward triangle pointer | Moves **every single night** upon 1-second click (`300 ms` partial refresh). Zero brain blindness. |
| **Clinical Anchor Footer** | `Y = 129–176 px` (`1px` top rule) | Left: `TG 1.8 → <1.0 mmol/L` · Right: `T1 DRAW JAN 10` | Grounds the daily habit in real Dr. Thomas Hu blood pathology. Zero ghost metrics (`RESP` removed). |

**4 Minimal E-Ink States (Turn Dial to Cycle, Click to Act):**
1. **`01 HOME`** — Daily `DAY 18/90` commitment + live `CO₂` + `TG` anchor.
2. **`02 CO₂ TREND`** — 8-hour overnight HK bedroom `SCD41` bar graph + peak timestamp (`1,420 ppm @ 03:40`) + 1-line vent cue.
3. **`03 GOALS`** — Switch active 90-day clinical commitment (`TG`, `ApoB`, `DEXA VAT`, `Zone 2 VT1`).
4. **`04 COACH`** — Silent text reply during Quiet Hours (`21:00–07:00`) or spoken transcript + Anchor memory confirmation during daytime.

---

## 4. Weekend Toy Kit (`HK$500`) & 30-Day Validation Gate (Anti-Shenzhen Trap)

### 30-Day Execution Gate (Freeze CNC Until Proven!)
1. **This Weekend (`Day 1–2`, `~HK$500`):** Build 1 breadboard/3D-printed `15°` wedge prototype for yourself (`Waveshare 2.7" B/W E-Ink` + `ESP32-S3-N16R8` + `SCD41` + `INMP441` + `MAX98357A` + `ALPS EC11`). Validate the 1-second silent click + silent post-21:00 E-Ink reply on your own nightstand.
2. **Weeks 1–2 (`Days 3–16`, `HK$0` CNC):** Run the exact 90-day clinical commitment + nightly 1-second binary check-in / optional 15-second voice note on your **first 10 Founding members via WhatsApp + KingMed/QHMS T0 labs**.
3. **Day 17 Gate (`≥8/10` active on Night 14):** Release the 30-unit Shenzhen CNC aluminum + JLCPCB PCBA order.

### Weekend Toy Cart (`Qty 1`, Off-the-Shelf Shenzhen / Sham Shui Po)
| Part | Exact Module | Taobao / SZ Search | Est. Cost |
| :--- | :--- | :--- | :---: |
| **Display + MCU** | `ESP32-S3-N16R8` + Waveshare `2.7"` B/W e-Paper (`264×176`, fast partial) | `ESP32-S3 N16R8` + `微雪 2.7寸 黑白 墨水屏` | `US$26` (`HK$203`) |
| **True CO₂** | Sensirion `SCD41` I²C Breakout | `SCD41 二氧化碳传感器 模块` | `US$25` (`HK$195`) |
| **Audio** | `INMP441` I²S Mic + `MAX98357A` Amp + `2030` Cavity Speaker | `INMP441` + `MAX98357A` + `2030 腔体喇叭` | `US$5.50` (`HK$43`) |
| **Dial + Wires** | `ALPS EC11` + `16mm` Knurled Orange Knob + Dupont Jumpers | `EC11 编码器` + `16mm 橙色 旋钮` (SSP) | `US$7.50` (`HK$58`) |
| **TOTAL** | **100% Off-the-Shelf, Ships SZ → HK in 24–36h** | — | **`~US$64` (`HK$500`)** |

### Realistic 30-Unit Shenzhen Production Cost (`v2.0`, Includes Brass Ballast & Silicone Foot)
| Cost Line (`Qty = 30`) | Per Unit (`USD`) | Per Unit (`HKD`) | Total × 30 (`HKD`) |
| :--- | :---: | :---: | :---: |
| Electronics BOM (`ESP32-S3`, raw `2.7"` B/W E-Ink, bare `SCD41`, `2× INMP441`, `MAX98357A`, `2030` spk, `ALPS EC11`, USB-C/passives) | `$44.00` | `HK$343` | `HK$10,290` |
| JLCPCB 4-Layer ENIG PCB (w/ `SCD41` thermal isolation slots) + SMT Assembly | `$15.50` | `HK$121` | `HK$3,630` |
| CNC `6061-T6` 15° Wedge + `140 g` Brass Ballast + RF Base + Shore 50A Foot + `16mm` Orange Dial | `$40.00` | `HK$312` | `HK$9,360` |
| Tight-Fitted Matte-Black Rigid Box (w/ lid knob relief) + CNC EVA Foam + Hidden Limp Vermilion Silicone USB-C + Cotton `T0` Card | `$14.50` | `HK$113` | `HK$3,390` |
| **TOTAL LANDED HARDWARE COST (`v2.0`)** | **`$114.00`** | **`HK$889`** | **`~HK$26,670`** |
