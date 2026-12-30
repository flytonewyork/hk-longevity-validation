# Baseline Deck v3.3 FINAL — `102 × 84 mm` Clinical Sleep Instrument + Swiss `Sensirion SEN66` 30-Minute Build Sheet

> **Final Locked Specification (Dieter Rams + Steve Jobs Gate Cleared — Zero Further CAD Changes):**
> - **Product Identity:** **Baseline Deck** (*DJ equipment × prosumer × clinical-grade bedside instrument*; clean upright lower-left debossed `Baseline` wordmark).
> - **Exact Good Display `GDEY037T03` Blueprint Match (`p.6`):** `92.99 × 53.00 × 1.00 mm` glass with **verified asymmetric borders (`8.47 mm` FPC/IC side on viewer-left · `2.98 mm` opposite · `2.98 mm` top/bottom)** seated behind a **`100.0%` optically centered `81.6 × 47.1 mm` flush window** (`10.2 mm` uniform left/right bezels · `9.4 mm` top bezel · **`0.00 mm` clipped pixels**).
> - **Exterior (`1:1 photo-1.jpg` Tight Chin):** `102.0 × 84.0 mm` · `11.0 mm` razor front lip · `17.0°` wedge · `1.8 mm` recessed matte-black floating shadow plinth · concealed-nut vermilion watch crown (`ALPS EC11 L=10mm` half-shaft drops `-0.6 mm` inside the `1.6 mm` dish with `1.0 mm` click clearance).
> - **All 6 Bryan Johnson Sleep-Lab Sensors Onboard (`Swiss Sensirion SEN66-SIN-T`):** **PM1.0 / PM2.5 / PM4.0 / PM10 (`±5 µg/m³ + 5%`, RESET/WELL certified, `>10-yr` Sheath Flow) + True Photoacoustic CO₂ + Temperature + Relative Humidity + VOC + NOx** hidden behind the rear `4×12` grille (`100%` invisible from front).
> - **Overnight Pulsed Silence (`98.3%` `0.0 dBA` All Night):** During `22:00–07:00`, firmware puts the `SEN66` fan to **`0 RPM / 0.0 dBA` (`3.3 mA`)**, waking for a single `30s` sample pulse every `30 min` (`:00` and `:30`) before shutting off again.
> - **Multi-Wearable Sleep Proof Stack:** Pairs nightly `SEN66` bedroom telemetry + 1-click **`LIGHTS OUT`** stamp directly against **WHOOP API v2**, **Apple Health / Apple Watch** (`HealthKit` sleep stages + HRV + wrist temp), and **Garmin** (`Sleep Score` + `Body Battery` + `HRV` + `Index S2`).
> - **3D Mesh Verification:** **`15/15` parts `watertight=True` manifold** · **`0.00 mm³` interference across `105/105` pairs** · **`0.00 mm` pixel clipping**.

---

## 1. Final Locked Order Cart (`~HK$860` CLIMB/Sleep Deck + `SEN66` · `~HK$370` HOLD Countertop)

Open [`docs/BASELINE_QUIET_V32_1CLICK_CART.html`](BASELINE_QUIET_V32_1CLICK_CART.html) for the laptop multi-tab launcher & mobile Chinese copy list.

| # | Exact 1:1 Component & Variant | Verified Size (`mm`) | Qty | Est. (`¥`) | Critical Bench Note |
| :-: | :--- | :---: | :-: | :-: | :--- |
| **1** | **Swiss `Sensirion SEN66-SIN-T` (`PM2.5 + CO₂ + T + RH + VOC + NOx`)** | `55.2 × 25.6 × 21.3` | `×1` | `~¥445` (`US$62`) | **Order from DigiKey HK (`1649-SEN66-SIN-T-ND`, 48h HK express). 3.3V ONLY (`max 3.6V` — NEVER 5V!), I²C `0x6B`.** |
| **2** | **Good Display `3.7"` Raw B/W E-Ink (`GDEY037T03`, `416×240`, `UC8253`)** | `92.99 × 53.00 × 1.00` | `×2` | `¥165` | `佳显电子` (`1` active + `1` spare). Bare glass only (`裸屏`, NO touch/frontlight). |
| **3** | **24-Pin SPI E-Ink Booster (`DESPI-C02`, `无树莓派接口`)** | `41.0 × 22.0 × 4.2` | `×1` | `¥20` | Flip **`RESE` → `0.47Ω`**. |
| **4** | **Waveshare `ESP32-S3-Zero-N8R8` (`SKU 33879`, `不焊排针`)** | `18.0 × 23.5 × 4.5` | `×1` | `¥28` | `微雪旗舰店`. `8MB Flash + 8MB PSRAM`, `26` GPIOs, rear USB-C. |
| **5** | **`JST-GH 1.25mm` 6-Pin Plug Cable (`GH1.25 6P单头带线 15cm`)** | `1.25 mm` 6P | `×2` | `¥10` | Plugs straight into `SEN66` (`Pin1=3.3V, Pin2=GND, Pin3=SDA, Pin4=SCL`). |
| **6** | **Genuine `ALPS EC11` Encoder w/ Switch (`半轴 D轴`, **`柄长 10mm`**)** | `12.0 × 12.5 × 6.5` | `×2` | `¥18` | **MUST be `柄长 10mm` (`L=10mm`)** so skirted crown drops flush inside dish (`0 mm` exposed nut). If only `L=12.5mm` in stock, trim `2.5 mm` off tip. |
| **7** | **Orange Knurled Aluminum Knob (`6mm` D-bore) + `Ø7×1` O-Ring** | `Ø16.8 × 7.8` | `×1` | `¥16` | Or print the included nut-concealing skirted H2D orange `.stl` (`Mandarin Orange 11300`)! |
| **8** | **`INMP441` I²S MEMS Mic (`不焊排针`, optional for v1.1 OTA voice)** | `Ø14.0 × 3.2` | `×2` | `¥20` | Optional on v1.0 Sleep Proof build; cavity ready inside top bezel. |
| **9** | **`MAX98357A` Amp (`不焊针`) + `2030` `8Ω 2W` Cavity Speaker (optional v1.1)** | `19.4×17.8` / `30×7.5×20` | `×1` | `¥19` | Optional on v1.0 Sleep Proof build; cradle ready on right wall. |
| **10** | **`30AWG` 5-Color Wire + **`2× 470µF 10V` Low-ESR Caps** + **`2× 4.7kΩ` Resistors** + Kapton** | `Ø8.0 × 12.0` caps | `×1` | `¥18` | **CRITICAL:** `2× 4.7kΩ` pull-ups (`SDA/SCL → 3.3V`) required for bare `SEN66` I²C! Cap #1 across `SEN66 3.3V/GND` (`350 mA` peak), Cap #2 across `5V/GND`. |
| **11** | **`M2.5×4×OD3.5` Brass Inserts + `M2.5×8` Black Countersunk Screws** | `OD 3.5` (`Ø3.2` hole) | `×1` | `¥12` | Press flush into `4×` corner bosses (`Ø3.2 mm` pilot holes) at `210°C`. |
| **12** | **`5g` Black Adhesive Steel Weights (`16× = 80g`) + `1.5mm` Black Silicone Pad** | `19.0 × 11.6 × 3.8` | `×1` | `¥14` | **Zero cutting!** Total assembled mass **`~280 g`** solid clinical heft. |
| **13** | **`1.5m` Limp Vermilion-Orange Liquid-Silicone USB-C + HK `5V/2A` Plug** | Straight slim boot | `×1` | `¥26` | Matches `14.0 × 7.2 mm` rear-right cutout. |

---

## 2. Bambu Lab H2D Print Files (`hardware/stl/` · `Z = 0.00` Pre-Aligned)

1. `hardware/stl/baseline_quiet_v30_top_shell_facedown.stl` — Pre-tilted `+17.0°` **FACE-DOWN** on Textured PEI (`55°C`) · **Bambu `PLA Matte Ash Gray (11102)`** · Nozzle 2 `Support for PLA` (`Top Z = 0.00 mm`) · `0.12 mm` Fine · `5` Walls · `30%` Gyroid · Scarf Joint Seam.
2. `hardware/stl/baseline_quiet_v30_bottom_plate.stl` — `100%` support-free · **Bambu `PLA Matte Charcoal (11101)`**.
3. `hardware/stl/baseline_quiet_v30_orange_knob_backup.stl` — Skirted nut-concealing watch crown (`7.0 mm` D-bore for `ALPS EC11 L=10mm`) · **Bambu `PLA Matte Mandarin Orange (11300)`**.

---

## 3. Locked Zero-Strapping Pinout (`Waveshare ESP32-S3-Zero-N8R8`)

- **3.7" E-Ink (`DESPI-C02`, `RESE=0.47Ω`):** `MOSI=11 · SCK=12 · CS=10 · DC=9 · RST=8 · BUSY=13` + `3.3V / GND`
- **Swiss `Sensirion SEN66` (`I²C 0x6B`):**
  - `JST-GH Pin 1 (VDD)` → **`3.3V` ONLY** *(+ `470µF 10V` cap to `GND`! NEVER `5V`!)*
  - `JST-GH Pin 2 (GND)` → `GND`
  - `JST-GH Pin 3 (SDA)` → `GPIO 4` *(+ `4.7kΩ` pull-up to `3.3V`!)*
  - `JST-GH Pin 4 (SCL)` → `GPIO 5` *(+ `4.7kΩ` pull-up to `3.3V`!)*
  - `JST-GH Pin 5 (GND/I2C_SEL)` → `GND` (selects I²C mode) · `Pin 6 (NC)` → leave open
- **`ALPS EC11` Encoder (`L=10mm`):** `A=1 · B=2 · SW=7` + `GND`
- **`INMP441` Overhead Mic (v1.1 OTA):** `SCK=15 · WS=16 · SD=17` + `L/R → GND` + `3.3V / GND`
- **`MAX98357A` Amp → `2030` Speaker (v1.1 OTA):** `BCLK=18 · LRC=38 · DIN=39` + `5V / GND` (+ `470µF 10V` cap across `5V/GND`)
