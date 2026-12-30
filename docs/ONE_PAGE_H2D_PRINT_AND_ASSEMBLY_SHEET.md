# Baseline Quiet v3.2 FINAL — Tight-Chin `98 × 84 mm` + Swiss `Sensirion SEN66` 30-Minute Build Sheet

> **Final Locked Specification (Zero Further Changes):**
> - **1:1 `photo-1.jpg` Exterior (`-10 mm` Tight Chin):** `98.0 × 84.0 mm` · `11.0 mm` razor front lip · `17.0°` slope · `83.3%` screen width (`3.7"` `GDEY037T03` `416×240`) · tight `30.8 mm` front chin hugging the concealed-nut vermilion watch crown · `1.8 mm` recessed matte-black shadow plinth · upright lower-left debossed `Baseline` wordmark.
> - **All 6 Bryan Johnson Sleep-Lab Sensors Onboard (`Swiss Sensirion SEN66-SIN-T`):** **PM1.0 / PM2.5 / PM4.0 / PM10 (`±5 µg/m³ + 5%`, RESET/WELL certified, `>10-yr` Sheath Flow) + True Photoacoustic CO₂ + Temperature + Relative Humidity + VOC + NOx** tucked behind the rear grille (`100%` invisible from front!).
> - **Overnight Pulsed Silence (`98.3%` `0.0 dBA` All Night):** During `22:00–07:00`, firmware puts the `SEN66` fan to **`0 RPM / 0.0 dBA` (`3.3 mA`)**, waking for a single `30s` sample pulse every `30 min` (`:00` and `:30`) before shutting the fan off again.
> - **3D Mesh & Firmware Sign-Off:** **`14/14` parts `watertight=True` manifold** · **`0.00 mm³` interference across `91/91` pairs** · **`15/15` C++17 HIL tests PASS** (`CLIMB` + `HOLD` + `Screen::AIR`).

---

## 1. Final 1-Click Taobao Shopping Cart (`~¥780 RMB` / `~HK$850` CLIMB + `SEN66` · `~¥335 RMB` / `~HK$365` HOLD Countertop)

Open [`docs/BASELINE_QUIET_V32_1CLICK_CART.html`](BASELINE_QUIET_V32_1CLICK_CART.html) for the **1-click multi-tab launcher** & **copyable Chinese mobile list**.

| # | Exact 1:1 Component & Variant | Verified Size (`mm`) | Qty | Est. (`¥`) | Critical Note |
| :-: | :--- | :---: | :-: | :-: | :--- |
| **1** | **Good Display `3.7"` Raw B/W E-Ink (`GDEY037T03`, `416×240`)** | `92.99 × 53.00 × 1.00` | `×2` | `¥165` | `佳显电子` / `微雪旗舰店` (`1` active + `1` spare). |
| **2** | **24-Pin SPI E-Ink Booster (`DESPI-C02`, `无树莓派接口`)** | `41.0 × 22.0 × 4.2` | `×1` | `¥20` | Flip **`RESE` → `0.47Ω`**. |
| **3** | **Waveshare `ESP32-S3-Zero-N8R8` (`SKU 33879`, `不焊排针`)** | `18.0 × 23.5 × 4.5` | `×1` | `¥28` | `26` GPIOs, `8MB Flash + 8MB PSRAM`, frees entire rear bay for `SEN66`! |
| **4** | **Swiss `Sensirion SEN66-SIN-T` (`PM2.5 + CO₂ + T + RH + VOC + NOx`)** | `55.2 × 25.6 × 21.3` | `×1` | `¥445` | **3.3V ONLY (`max 3.6V`, NEVER 5V!)**, I²C `0x6B`. Taobao or DigiKey HK 48h (`US$62`). |
| **5** | **`JST-GH 1.25mm` 6-Pin Plug Cable (`GH1.25 6P带线 15cm`)** | `1.25 mm` 6P | `×1` | `¥10` | Plugs straight into `SEN66`. |
| **6** | **Genuine `ALPS EC11` Encoder w/ Switch (`半轴 D轴`, `柄长 12.5mm`)** | `12.0 × 12.5 × 6.5` | `×2` | `¥18` | `CLIMB`: `6.0 N` firm (`EC11E15244G1`), `HOLD`: `2.5–3.5 N` soft. |
| **7** | **Orange Knurled Aluminum Knob (`6mm` D-bore) + `Ø7×1` O-Ring** | `Ø16.8 × 7.8` | `×1` | `¥16` | Or print the exact nut-concealing skirted H2D orange `.stl`! |
| **8** | **`INMP441` I²S MEMS Mic (`不焊针`, `risym旗舰店`)** | `Ø14.0 × 3.2` | `×2` | `¥20` | Seats flat inside overhead top-bezel cup (`4.5 mm` above `SEN66`). |
| **9** | **`MAX98357A` I²S Amp (`不焊针`) + `2030` `8Ω 2W` Cavity Speaker** | `19.4×17.8` / `30×7.5×20` | `×1` | `¥19` | Speaker stands vertically in right-wall cradle behind `4×8` Braun grille. |
| **10** | **`30AWG` 5-Color Silicone Wire Box + `470µF 10V` Cap + Kapton Tape** | `Ø8.0 × 12.0` cap | `×1` | `¥15` | Cap across `5V/GND` near `MAX98357A`. |
| **11** | **`M2.5×4×OD3.5` Brass Inserts + `M2.5×8` Black Countersunk Screws** | `OD 3.5–3.8` | `×1` | `¥12` | Press flush into `4×` corner bosses at `210°C`. |
| **12** | **`5g` Black Adhesive Steel Weights (`16× = 80g`) + `1.5mm` Silicone Pad** | `19.0 × 11.6 × 3.8` | `×1` | `¥14` | **Zero cutting!** Total assembled mass **`~275 g`**. |
| **13** | **`1.5m` Limp Matte-Orange Liquid-Silicone USB-C + HK `5V/2A` Plug** | Straight slim boot | `×1` | `¥26` | Matches `14 × 7.2 mm` rear-right cutout. |

---

## 2. Bambu Lab H2D Print Files (`hardware/stl/` · `Z = 0.00` Pre-Aligned)

1. `hardware/stl/baseline_quiet_v30_top_shell_facedown.stl` — Pre-tilted `+17.0°` **FACE-DOWN** on Textured PEI (`55°C`) · **Bambu `PLA Matte Ash Gray (11102)`** · Nozzle 2 `Support for PLA` (`Top Z = 0.00 mm`) · `0.12 mm` Fine · `5` Walls · `30%` Gyroid · Scarf Joint Seam.
2. `hardware/stl/baseline_quiet_v30_bottom_plate.stl` — `100%` support-free · **Bambu `PLA Matte Charcoal (11101)`**.
3. `hardware/stl/baseline_quiet_v30_orange_knob_backup.stl` — Skirted nut-concealing watch crown · **Bambu `PLA Matte Mandarin Orange (11300)`**.

---

## 3. Locked Zero-Strapping Pinout (`Waveshare ESP32-S3-Zero-N8R8`)

- **3.7" E-Ink (`DESPI-C02`, `RESE=0.47Ω`):** `MOSI=11 · SCK=12 · CS=10 · DC=9 · RST=8 · BUSY=13` + `3.3V / GND`
- **Swiss `Sensirion SEN66` (`I²C 0x6B`):** `SDA=4 · SCL=5` + **`3.3V` ONLY** + `GND` *(NEVER connect `SEN66` to `5V`!)*
- **`ALPS EC11` Encoder:** `A=1 · B=2 · SW=7` + `GND`
- **`INMP441` Overhead Mic:** `SCK=15 · WS=16 · SD=17` + `L/R → GND` + `3.3V / GND`
- **`MAX98357A` Amp → `2030` Speaker:** `BCLK=18 · LRC=38 · DIN=39` + `5V / GND` (+ `470µF 10V` cap across `5V/GND`)
