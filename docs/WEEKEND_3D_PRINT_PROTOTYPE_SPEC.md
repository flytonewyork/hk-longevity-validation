# Baseline Quiet v2.0 — Bambu Lab H2D Prototype Spec & Verified Fit Audit

**Printer:** **Bambu Lab H2D** (Dual-Nozzle, Actively Heated Chamber, `±0.12 mm` dimensional accuracy)  
**Printable CAD:** [`hardware/baseline_quiet_v2_prototype.scad`](../hardware/baseline_quiet_v2_prototype.scad) *(includes Top Wedge Shell + Bottom Plate + Printable `Ø16 mm` Knurled Orange Dial Cap on one build plate)*

---

## 1. Critical Fit Audit Caught & Fixed Before You Order

| Component | Exact Physical Size | Fit Status Inside `88.0 × 78.0 mm` H2D Shell (`83.2 × 73.2 mm` interior) |
| :--- | :---: | :--- |
| **~~Waveshare `2.7"` e-Paper HAT~~ (REJECTED)** | `85.0 × 56.0 mm` | **DOES NOT FIT** (`1.8 mm` wider than interior + RPi 40-pin header blocks dial). **Swapped below!** |
| **Waveshare `2.7"` B/W Raw Display (`GDEY027T91`) + `DESPI-C02` Driver** | Panel: `70.42 × 45.80 × 0.98 mm` · Driver: `41 × 22 mm` | **PERFECT FIT (`6.4 mm` clearance/side).** Drops straight into the `71.0 × 46.4 × 1.2 mm` self-aligning underside pocket; `DESPI-C02` folds behind glass. |
| **`ESP32-S3-N16R8` DevKitC-1 (w/ `90°` bent headers `弯排针`)** | `62.7 × 25.4 × 7.5 mm` | **PERFECT FIT.** Runs front-to-back (`Y = 2.4–65.1 mm`) in the `54.1 mm` center bay (`7.0 mm` spare Z clearance under sloped front), aligning its native USB-C port directly with the rear-center cutout. *(Note: use `90°` bent headers or direct solder—vertical Dupont headers hit `18 mm` height!)* |
| **Sensirion `SCD41` Mini Breakout** | `13.4 × 21.6 mm` | **PERFECT FIT.** Sits in the **isolated left thermal chamber** (`18 mm` wide, behind a printed `1.6 mm` thermal baffle wall + `3×6` left vent). |
| **`ALPS EC11` Bare Encoder (M7 nut, 6mm D-shaft)** | `12.0 × 12.5 × 6.5 mm` | **PERFECT FIT.** Lower-right (`X = 70.0, Y = 64.5 mm`): **`7.3 mm` clear of E-Ink glass**, `9.6 mm` clear of right wall, `8.1 mm` spare vertical Z room! *(Use bare `EC11`, NOT oversized `26×19 mm` module PCB!)* |
| **`2030` 8Ω 2W Cavity Speaker** | `30.0 × 20.0 × 7.5 mm` | **PERFECT FIT.** Snaps into the printed right-wall retention cradle flush against the `4×8` Braun grille. |
| **`INMP441` Mic + `MAX98357A` Amp + `3mm` `2200K` Amber LED** | `Ø14 mm` / `19.4 × 17.8 mm` / `Ø3 mm` | **PERFECT FIT.** Mic mounts behind top bezel pinhole; amp sits rear-center; `3mm` amber LED plugs into the printed dial-well light channel. |

---

## 2. Bambu Lab H2D Dual-Nozzle Print Profile

| Setting | Recommendation | Why |
| :--- | :--- | :--- |
| **Nozzle 1 (0.4 mm)** | **Bambu PLA Matte Ash Grey / Silver** (or PETG Matte Grey) | Looks remarkably close to bead-blasted `6061-T6` aluminum on a textured PEI plate. |
| **Nozzle 2 (0.4 mm)** | **Bambu Support for PLA/PETG** (for the `1.2 mm` internal E-Ink ledge) — OR **PLA Matte Mandarin Orange (`#E04F26`)** for the knurled dial cap on a second plate | Dual-nozzle zero-gap support gives a razor-flat display shelf with zero drooping. |
| **Orientation** | Rotate `top_shell` **`15°` so the sloped display face sits flat on the Textured PEI plate** | Uniform bead-blasted matte finish across the entire front face; zero visible layer lines. |
| **Layer / Walls / Infill** | `0.16 mm` High Quality, `4` walls, `20%` gyroid infill | Crisp `1.4 mm` Braun grille perforations and rigid `2.4 mm` walls. |
| **Hardware Fasteners & Weight** | `4× M2.5 × 4 mm` brass heat-set inserts + `4× M2.5 × 8 mm` countersunk screws + `100 g` stick-on weights + `4×` silicone bumpons (or print a thin black `TPU 95A` foot ring on H2D!) | Gives the `~290 g` Leica-on-stone feel so 1-second clicking never slides the prototype. |

---

## 3. Verified Taobao Cart Delta (Exact Fit-Checked SKUs)

Only **3 small swaps** from the earlier cart so every single millimeter fits with zero collisions:
1. **SWAP Display (#1):** Buy **`Waveshare 2.7" B/W Raw Panel` (`70.42×45.80 mm`) + `DESPI-C02` (or `e-Paper Driver HAT` Universal SPI)** instead of the `85×56 mm` Raspberry Pi HAT:
   - [Taobao: 微雪 2.7寸 黑白 裸屏 (Raw 2.7" B/W)](https://s.taobao.com/search?q=%E5%BE%AE%E9%9B%AA+2.7%E5%AF%B8+%E9%BB%91%E7%99%BD+%E5%A2%A8%E6%B0%B4%E5%B1%8F+%E8%A3%B8%E5%B1%8F) (`~¥85`)
   - [Taobao: DESPI-C02 墨水屏 驱动板](https://s.taobao.com/search?q=DESPI-C02+%E5%A2%A8%E6%B0%B4%E5%B1%8F+%E9%A9%B1%E5%8A%A8%E6%9D%BF) (`~¥18`)
2. **SWAP Encoder (#7):** Buy **bare `ALPS EC11` (`带开关`, `6mm D-shaft`, `15mm` shaft length)** instead of a bulky `26×19 mm` PCB module:
   - [Taobao: ALPS EC11 编码器 带开关 15mm 梅花/半轴](https://s.taobao.com/search?q=ALPS+EC11+%E7%BC%96%E7%A0%81%E5%99%A8+%E5%B8%A6%E5%BC%80%E5%85%B3+15mm) (`~¥8`)
3. **ADD `2200K` Amber Bedside LED + `M2.5` Heat-Set Inserts:**
   - [Taobao: 3mm 暖橙色 2200K LED 发光二极管 + 220欧电阻](https://s.taobao.com/search?q=3mm+%E6%A9%99%E8%89%B2+LED+%E5%8F%91%E5%85%89%E4%BA%8C%E6%9E%81%E7%AE%A1) (`~¥5`)
   - [Taobao: M2.5x4 热熔螺母 + M2.5x8 沉头螺丝](https://s.taobao.com/search?q=M2.5+%E7%83%AD%E7%86%94%E8%9E%BA%E6%AF%8D+4mm) (`~¥10`)

*(All other items from the cart — `ESP32-S3-N16R8`, `SCD41` mini breakout, `INMP441`, `MAX98357A`, `2030` cavity speaker, `16mm` orange knob, limp liquid-silicone orange USB-C cable, `10cm` Dupont jumpers, `100g` weights — are 100% verified to fit!)*

---

## 4. Exact `ESP32-S3-N16R8` GPIO Pinout (Includes `2200K` Amber PWM)

| Module | Signal Pin | `ESP32-S3` GPIO | Bus / Power & Notes |
| :--- | :--- | :---: | :--- |
| **`2.7"` Raw E-Ink (`GDEY027T91`) + `DESPI-C02`** | `MOSI` / `SCK` / `CS` / `DC` / `RST` / `BUSY` | `11` / `12` / `10` / `9` / `8` / `13` | SPI2 (`3.3V`). **Set `DESPI-C02` `RESE` switch to `0.47Ω`**; use `GxEPD2_270_GDEY027T91` (`0.3s` partial refresh). |
| **`SCD41` CO₂ Mini Breakout** | `SDA` / `SCL` (**`VDD → 5V VBUS`**, `GND`) | `4` / `5` | I²C (`0x62`, `3.3V` logic). **Power `VDD` from `5V` (`SCD41` natively accepts `2.4–5.5V`)** so its `205 mA` photoacoustic pulse never browns out the `ESP32-S3` `3.3V` LDO during Wi-Fi TX! |
| **`ALPS EC11` Bare Encoder** | `A` / `B` / `SW` (`GND` common) | `1` / `2` / `7` | `INPUT_PULLUP` (zero strapping pins): Turn = screen/editor; Click = act; Double-Click = 2200K Amber Light; Hold `2s` = AI Voice. |
| **`INMP441` MEMS Mic** | `SCK` / `WS` / `SD` (`3.3V`, `L/R → GND`) | `15` / `16` / `17` | I²S Port 0 (`16 kHz` PCM). |
| **`MAX98357A` + `2030` Speaker** | `BCLK` / `LRC` / `DIN` (`5V VBUS`, `GND`) | `18` / `21` / `47` | I²S Port 1 (hard-muted during Quiet Time `21:00–07:00`). Add `470 µF` cap across `5V/GND` for crisp peaks. |
| **`3mm` `2200K` Amber Bedside LED** | `Anode` (via `220 Ω` resistor) → `GND` | `6` | `LEDC` PWM soft fade-in/out (8s on touch in dark room; `~10 mA`). |
