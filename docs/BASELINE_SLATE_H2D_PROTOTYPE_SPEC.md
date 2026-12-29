# Baseline Slate v1.0 — Bambu Lab H2D 3D-Printed Prototype & Store-Bought Taobao Build Guide

**Printer:** Bambu Lab H2D (Dual-Nozzle, Textured PEI Plate, `0.16 mm` High Quality)  
**Printable CAD:** [`hardware/baseline_slate_h2d_prototype.scad`](../hardware/baseline_slate_h2d_prototype.scad) *(Slate Front Shell + Slate Back Plate + Matte-Charcoal Pedestal + Mandarin-Orange Pill Keycap on one H2D plate)*  
**Battery Life:** **`46 Days`** heavy unplugged use (`110+ Days` Travel Date Mode) on a single `403450` `1,000 mAh` `4.0 mm` pouch cell.

---

## 1. Complete Store-Bought Taobao Shopping Cart (100% Off-the-Shelf, Zero Custom PCB)

### A. Inside the Handheld Slate (`88.0 × 104.0 × 10.8 mm`)

| # | Store-Bought Part | Exact Physical Dimensions | Taobao One-Click Search | Price | Fit Zone |
| :-: | :--- | :---: | :--- | :---: | :--- |
| **1** | **Waveshare / Good Display `2.7"` B/W Raw E-Ink (`GDEY027T91`, `264×176`)** | `70.42 × 45.80 × 0.98 mm` | [微雪 2.7寸 黑白 裸屏](https://s.taobao.com/search?q=%E5%BE%AE%E9%9B%AA+2.7%E5%AF%B8+%E9%BB%91%E7%99%BD+%E5%A2%A8%E6%B0%B4%E5%B1%8F+%E8%A3%B8%E5%B1%8F) | `¥85` | Self-aligning front glass pocket |
| **2** | **`DESPI-C02` Universal SPI e-Paper Adapter** *(set `RESE = 0.47Ω`, remove pin header)* | `41.0 × 22.0 × 3.8 mm` | [DESPI-C02 驱动板](https://s.taobao.com/search?q=DESPI-C02+%E5%A2%A8%E6%B0%B4%E5%B1%8F+%E9%A9%B1%E5%8A%A8%E6%9D%BF) | `¥18` | Upper-right behind E-Ink glass |
| **3** | **`403450` `3.7V 1,000 mAh` Thin LiPo Battery** *(w/ PCM + NTC)* | `50.0 × 34.0 × 4.0 mm` | [403450 聚合物锂电池 1000mAh](https://s.taobao.com/search?q=403450+%E9%94%82%E7%94%B5%E6%B1%A0+1000mah) | `¥16` | Upper-left behind E-Ink (`50+22=72 ≤ 83.6mm`!) |
| **4** | **`DFRobot FireBeetle 2 ESP32-S3` (`N16R8`)** *(unpopulated headers, `18 µA` sleep + onboard charger + 26 GPIOs)* | `60.0 × 25.4 × 4.8 mm` | [FireBeetle 2 ESP32-S3](https://s.taobao.com/search?q=FireBeetle+2+ESP32-S3) | `¥65` | Lower chin bay (below glass!) |
| **5** | **5-Pin `2.54mm` Pitch Magnetic Pogo Connector Pair** *(Male + Female w/ built-in N52 magnets)* | `22.0 × 5.5 × 4.0 mm` | [5P 磁吸顶针连接器 2.54mm](https://s.taobao.com/search?q=5P+%E7%A3%81%E5%90%B8%E8%BF%9E%E6%8E%A5%E5%99%A8+2.54mm+%E5%85%AC%E6%AF%8D) | `¥12` | Female in Slate bottom; Male in Pedestal slot |
| **6** | **Panasonic `EVQWGD001` Horizontal Edge Roller Encoder** *(w/ click)* | `15.2 × 7.4 × 4.6 mm` | [EVQWGD001 滚轮编码器](https://s.taobao.com/search?q=EVQWGD001+%E6%BB%9A%E8%BD%AE%E7%BC%96%E7%A0%81%E5%99%A8) | `¥10` | Lower-right chin wall slot (`Y=24mm`, below glass!) |
| **7** | **`SS-12D00G3` Mini SPDT Slide Switch** + **`12×12×4.3mm` Silent Silicone Tactile Switch** | `8×4×3.5 mm` / `12×12×4.3 mm` | [SS-12D00 拨动开关](https://s.taobao.com/search?q=SS-12D00+%E6%8B%A8%E5%8A%A8%E5%BC%80%E5%85%B3) · [12x12 静音轻触开关](https://s.taobao.com/search?q=12x12+%E9%9D%99%E9%9F%B3+%E8%BD%BB%E8%A7%A6%E5%BC%80%E5%85%B3) | `¥8` | Right-edge `ALARM` slide + Front Orange Pill Key |
| **8** | **`INMP441` MEMS Mic + `MAX98357A` Amp + `1508` Handset Earpiece + `2× 3mm 2200K` Warm Orange LEDs** | `Ø14mm` / `19×18mm` / `15×8×2.5mm` | [1508 听筒喇叭](https://s.taobao.com/search?q=1508+%E5%90%AC%E7%AD%92+%E5%96%87%E5%8F%AD) · [INMP441](https://s.taobao.com/search?q=INMP441+%E9%BA%A6%E5%85%8B%E9%A3%8E) | `¥24` | Bottom whisper mic + top `<25 dBA` earpiece |

### B. Inside the Matte-Charcoal Pedestal (`96.0 × 74.0 × 24.0 mm`)

| # | Store-Bought Part | Exact Physical Dimensions | Taobao One-Click Search | Price | Fit Zone |
| :-: | :--- | :---: | :--- | :---: | :--- |
| **9** | **Sensirion `SCD41` Photoacoustic CO₂ Breakout** | `13.4 × 21.6 × 7.0 mm` | [SCD41 二氧化碳传感器 模块](https://s.taobao.com/search?q=SCD41+%E4%BA%8C%E6%B0%A7%E5%8C%96%E7%A2%B3%E4%BC%A0%E6%84%9F%E5%99%A8+%E6%A8%A1%E5%9D%97) | `¥175` | Isolated left thermal chamber (`3×6` vent) |
| **10** | **`Seeed XIAO ESP32C3`** *(USB-C wall power + 24/7 `SCD41` logger + pogo UART bridge)* | `21.0 × 17.8 × 4.4 mm` | [Seeed XIAO ESP32C3](https://s.taobao.com/search?q=XIAO+ESP32C3) | `¥28` | Rear-center USB-C port cutout |
| **11** | **`2030` `8Ω 2W` Cavity Speaker + `MAX98357A` + `150g` Stick-On Steel Ballast + `30 AWG` Silicone Wire + `M2×3` Heat-Set Inserts** | `30 × 20 × 7.5 mm` | [30AWG 特软硅胶线](https://s.taobao.com/search?q=30AWG+%E7%89%B9%E8%BD%AF%E7%A1%85%E8%83%B6%E7%BA%BF) · [配重块 背胶](https://s.taobao.com/search?q=%E9%85%8D%E9%87%8D%E5%9D%97+%E8%83%8C%E8%83%B6+100g) | `¥38` | Right `4×8` Braun alarm grille + heavy floor |

**Complete Store-Bought Prototype Total:** **`~¥479 RMB` (`~HK$520`)**

---

## 2. Bambu Lab H2D Print Instructions

1. **Filaments:**
   - **Slate Front & Back:** `Bambu PLA Matte Ash Grey` (Nozzle 1) + `Bambu Support for PLA` (Nozzle 2 — zero-gap support under the `1.0 mm` E-Ink glass retention lip). Print **`slate_front_shell` face-down** on the Textured PEI plate for a clean matte instrument finish.
   - **Pedestal & Pill Keycap:** `Bambu PLA Matte Charcoal` (Nozzle 1) for `pedestal_body` + `Bambu PLA Matte Mandarin Orange` (Nozzle 2) for `orange_pill_keycap`.
2. **Wiring Rule (`30 AWG` Silicone Wire, Zero Stacked Dupont Headers):**
   - Solder `30 AWG` flexible silicone wire directly to the unpopulated pads of `FireBeetle 2 ESP32-S3` and `DESPI-C02` so the entire Slate closes flush at **`10.8 mm`** with zero pinching.
3. **5-Pin Magnetic Pogo Pinout (`Left → Right`):**
   - `Pin 1: GND` · `Pin 2: UART_TX (Base → Slate CO₂)` · `Pin 3: 5V VBUS (charges FireBeetle 2)` · `Pin 4: UART_RX (Slate → Base Alarm)` · `Pin 5: DOCK_SENSE (pulled to GND in Base; wakes Slate on lift!)`
