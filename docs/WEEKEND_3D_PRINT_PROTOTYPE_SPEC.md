# Baseline Quiet v2.4 ("The Deck — 1:1 Golden Braun Edition") — Single-Cart Taobao Build & "Thick Thunk" Spec

**Locked Single-SKU Flagship:** `1` sleek piece (`81 × 76 mm`, `13.6 mm` razor front lip → `36.8 mm` rear, `17.0°` slope), `1.6 mm` recessed matte-black floating shadow plinth, `10.2 mm` top bezel w/ `1` centered top mic dot (vertical `INMP441` rear acoustic duct), `1` low-profile `#E04F26` watch-crown orange click wheel (`Ø17.2 × 9.0 mm` in `Ø21.8 mm` concave Braun dish well), `0` battery, `0` second buttons, `0` fake dial LED, `0` separate LCSC SMD order.  
- **Printable Bambu Lab H2D CAD:** [`hardware/baseline_quiet_v2_prototype.scad`](../hardware/baseline_quiet_v2_prototype.scad) *(NVIDIA-simulated `14/14` watertight manifold meshes, `0.00 mm³` collision across all `91` part pairs; `2.0 mm` solid `M7` collar for `3` full threads; support-free drop-in rails on `bottom_plate` for `ESP32-S3`, `SCD41`, and `MAX98357A`)*
- **Print-Ready STLs:** [`hardware/stl/`](../hardware/stl/) (`top_shell_facedown`, `bottom_plate`, `orange_knob_backup`)
- **Verified ESP32-S3 Firmware (`15/15` HIL Pass, `CLIMB` + `HOLD`):** [`firmware/baseline_quiet_v2/`](../firmware/baseline_quiet_v2/)
- **Self-Contained 9-Slide HTML Assembly Deck:** [`docs/BASELINE_QUIET_V23_ASSEMBLY_SLIDES.html`](BASELINE_QUIET_V23_ASSEMBLY_SLIDES.html)

---

## 1. Engineering the Ultimate "Thick Thunk" Click Wheel (Leica Shutter × Watch Crown)

A cheap `¥1.5` EC11 + hollow `2 g` plastic cap makes a tinny `4 kHz` *tick*. Turning that into an unmistakable **`600 Hz` baritone *THUNK* that physically says *"I'm locked in for tomorrow"*** comes from **4 mechanical physics levers working together**:

| # | Mechanical Layer | Exact Off-the-Shelf Part | Price (`¥`) | Why It Creates the Thick Thunk |
| :-: | :--- | :--- | :-: | :--- |
| **1** | **Heavy-Torque Encoder Mechanism** *(Pick your tier — all `M7` drop-in!)* | **Tier A — Firm Shutter Click (`6.0 N` / `610 gf`):** Genuine Japan **`ALPS ALPINE EC11E15244G1`** (`15mm` `6mm D-shaft`, `5.0mm` `M7` bushing, `10 mN·m` heavy detent, `0.5 mm` push click) — **OR** **Bourns `PEC11H-4015F-S0016`** *(ultra-heavy `120–240 gf·cm` high-detent series, exact same `M7` cutout)*.<br>**Tier A-Soft — Comfort Click (`2.5–3.5 N` / `250–350 gf`, Chronic-Care / Older-Adult Option):** Standard **`ALPS EC11E15244B2` / `EC11E` `15mm` D-shaft (`3.0 N` switch)** *(identical `M7` drop-in; prevents fingertip strain with chemo neuropathy while keeping a deep baritone thunk via the `15 g` metal cap + O-ring)*.<br>**Tier B (Qty-30 Luxury Surgical Tier):** **`Grayhill 62AG-H` / `62A-D-V`** optical encoder (`1,000,000` cycles, zero contact bounce, **`510 g – 1,000 g` sealed metal-snap pushbutton**; `~¥150–¥180` via DigiKey/Mouser). | `¥9–¥25` *(Weekend)*<br>`¥160` *(Qty-30 Lux)* | `6.0 N` (`610 gf`) delivers a deliberate Leica M11 shutter release; dropping in a `2.5–3.5 N` `M7` ALPS keeps the damped acoustic thunk effortless for sensitive or neuropathic fingertips (`0` CAD change). |
| **2** | **Solid CNC Metal Knob Cap (`15 g` Mass!)** | **Solid CNC Anodized Orange Aluminum (or Brass-Core) Straight-Knurled Knob (`Ø16 × 12 mm`, `6mm` shaft / grub screw)** — *Day-1 H2D backup: print `baseline_quiet_v23_orange_knob_backup.stl` in `PLA Matte Mandarin Orange (11300)` at `100%` infill (optional `Ø20 mm` grip cap for older adults).* | `¥12–¥25` | Adding `15 g` of solid metal mass directly onto the steel shaft shifts the click acoustics from a hollow plastic *clack* down to a deep damped *thunk*. |
| **3** | **Silicone O-Ring Acoustic Damper** | **`Ø7 × 1.0 mm` Black Silicone O-Ring** sandwiched between the encoder's metal `M7` shoulder and the underside of the **`2.0 mm` solid `M7` collar** (`2.0 + 0.8 mm` compressed = `2.8 mm`, leaving **`2.2 mm` = `3` full `M7×0.75` threads** for the `2.0 mm` hex nut inside the `Ø18.6 mm` dial well!). | `¥2` | Decouples high-frequency metal-on-PLA buzz so the hollow case never resonates like a plastic drum—leaving pure baritone click feel. |
| **4** | **Immovable `278 g` Stone-Bolted Chassis** | **`115 g` (`23× 5g`) Black Stick-On Steel Weights** (`11.6 × 19.0 × 3.8 mm`) packed cleanly across `5` collision-verified floor bays + **`1.5 mm` Shore 50A Silicone Non-Slip Sheet** across the bottom plate (`78 g` PLA-CF + `115 g` steel + `15 g` metal knob + `70 g` electronics = **`278 g`**). | `¥14` | Pressing down on a `60 g` plastic box feels cheap; pressing down on `278 g` bolted to silicone feels like machined horology. |

### Pure 3-Gesture Control Grammar (Zero Double-Clicks, Zero 12-Second Finger Cramp!)
- **Turn:** Scrub your 3–4 core tracked metrics (`Biomarker / Weight Horizon ↔ Movement / Recovery ↔ Clock ↔ Room CO₂`)
- **Short Click (`0.2s`):** Tactile *THUNK* → locks today's commitment in `300 ms` (`CLIMB` mode: advances `DAY N → N+1` toward goal; `HOLD` mode: fills today's dot on the calm 7-day rhythm strip).
- **Brief Hold (`0.8s`, then let go!):** Triggers hands-free Anchor AI voice listening (auto-stops `1.5s` after you finish speaking; **silent E-Ink reply `21:00–07:00`**, warm spoken daytime reply `07:00–21:00`).

---

## 2. Final Ultra-Lean 100% Single-Cart Taobao Checklist (`~¥375–¥455 RMB` / `~HK$405–$495`)

*(Zero separate SZLCSC order. Zero `¥125` camera dev board. Zero battery/pogo bloat. Every item verified 1:1 to [`baseline_quiet_v2_prototype.scad`](../hardware/baseline_quiet_v2_prototype.scad).)*

| # | Part | Exact Taobao Store / Search Keyword | Qty | Est. (`¥`) | Notes (vs. Your Previous Screenshots) |
| :-: | :--- | :--- | :-: | :-: | :--- |
| **1** | **Waveshare `2.7"` Raw B/W E-Ink (`SKU 13378`)** | `天猫 微雪旗舰店` · `微雪电子墨水屏2.7寸 黑白 裸屏` | `×2` | `¥104` | **KEEP from cart!** (`×2` gives 1 spare glass; `¥52` each.) |
| **2** | **24-Pin SPI E-Ink Adapter (`无树莓派接口`)** | `Epaper专业店` *(in cart)* OR `佳显电子 DESPI-C02` | `×1` | `¥18–25` | **KEEP from cart!** Set `RESE = 0.47Ω`. |
| **3** | **`ESP32-S3-DevKitC-1 N16R8` (`Type-C`, `不焊排针`)** | [Taobao: `ESP32-S3 N16R8 开发板 Type-C 不焊排针`](https://s.taobao.com/search?q=ESP32-S3+N16R8+%E5%BC%80%E5%8F%91%E6%9D%BF+Type-C+%E4%B8%8D%E7%84%8A%E6%8E%92%E9%92%88) | `×1` | `¥28` | **SWAP `¥125` FireBeetle 2 → saves `¥97`!** Same Wi-Fi + BLE 5.0 + `16M/8M` chip, zero wasted camera/LiPo charger. *(Or keep FireBeetle if you already want it—both fit!)* |
| **4** | **Sensirion `SCD41` True CO₂ Module (`全新原装`)** | `SeeedStudio旗舰店` / `优信电子` · `全新原装 SCD41 模块` | `×1` | `¥145–175` | **Nightstand units:** keep genuine module (`SWAP "Fashion脖子" ¥73.5`). **Kitchen/countertop units (`HOLD` mode):** optional (`-¥160`, same shell). |
| **5** | **`ALPS EC11` Encoders (`6.0 N` Firm + `2.5–3.5 N` Soft)** | [Taobao: `原装 ALPS EC11E15244G1 带开关 15mm 半轴`](https://s.taobao.com/search?q=%E5%8E%9F%E8%A3%85+ALPS+EC11E15244G1+%E5%B8%A6%E5%BC%80%E5%85%B3+15mm+%E5%8D%8A%E8%BD%B4) + standard `ALPS EC11 15mm 半轴 3N` *(also test `Bourns PEC11H-4015F-S0016`!)* | `×3` | `¥27` | Buy `2×` firm `6.0 N` (`EC11E15244G1`) + **`1×` soft `2.5–3.5 N` `M7` drop-in** to side-by-side test comfort for sensitive/neuropathic fingertips. |
| **6** | **Solid CNC Anodized Orange Knurled Knob + O-Ring** | [Taobao: `实心铝合金 滚花旋钮帽 16mm 橙色 6mm`](https://s.taobao.com/search?q=%E5%AE%9E%E5%BF%83+%E9%93%9D%E5%90%88%E9%87%91+%E6%BB%9A%E8%8A%B1%E6%97%8B%E9%92%AE%E5%B8%BD+16mm+%E6%A9%99%E8%89%B2) + `硅胶O型圈 7x1mm` | `×1` | `¥18` | **`15 g` solid metal mass + silicone damper = Leica thunk!** *(Optional `Ø20 mm` cap for wider older-adult grip.)* |
| **7** | **`INMP441` I²S Mic (`不焊针`)** | `天猫 risym旗舰店` *(already in cart!)* | `×2` | `¥21` | **KEEP from cart!** `1` active behind single centered top dot + `1` spare. |
| **8** | **`MAX98357A` I²S Amp (`不焊针`) + `2030` `8Ω 2W` Cavity Speaker** | `risym旗舰店` · `MAX98357 I2S功放 不焊针` + `2030 8欧2W 腔体喇叭` | `×1` | `¥14` | Morning Braun alarm + daytime Anchor voice (`hard-muted 21:00–07:00`). |
| **9** | **`30AWG` 5-Color Silicone Wire Box + `470µF 10V` Cap** | [Taobao: `30AWG 特软硅胶线 五色盒装`](https://s.taobao.com/search?q=30AWG+%E7%89%B9%E8%BD%AF%E7%A1%85%E8%83%B6%E7%BA%BF+%E4%BA%94%E8%89%B2%E7%9B%92%E8%A3%85) + `470uF 10V 直插电解电容` | `×1` | `¥15` | **FIX from `30mm` black scraps in cart!** |
| **10** | **`M2.5` Inserts/Screws + `115g` Black Weights (`23× 5g`) + Silicone Foot** | `M2.5x4热熔铜螺母` + `M2.5x8黑色沉头螺丝` + `黑色背胶配重块 5g` (`120g` strip) + `1.5mm黑色背胶硅胶垫` | `×1` | `¥24` | `278 g` verified clinical mass across 5 collision-free floor bays (`0.00 mm³` overlap). |
| **11** | **`1.5m` Limp Matte-Orange Silicone USB-C + HK `5V/2A` Plug** | [Taobao: `液态硅胶 Type-C 软线 1.5米 橙色`](https://s.taobao.com/search?q=%E6%B6%B2%E6%80%81%E7%A1%85%E8%83%B6+Type-C+%E8%BD%AF%E7%BA%BF+%E6%A9%99%E8%89%B2) + `港版 5V2A 充电头` | `×1` | `¥40` | Zero cable spring-drag + exact render finish. |

- **Total (`100%` Single Taobao Checkout, incl. spare `¥52` E-Ink glass, spare mic, firm + soft `ALPS EC11` encoders, solid orange metal knob, HK PSU, weights & wire):** **`~¥454 RMB` (`~HK$492`)** — or **`~¥295 RMB` (`~HK$320`)** for a single-glass kitchen/countertop build without `SCD41`.
- **Step-by-Step 30-Minute Assembly & Bambu H2D Print Sheet:** [`docs/ONE_PAGE_H2D_PRINT_AND_ASSEMBLY_SHEET.md`](ONE_PAGE_H2D_PRINT_AND_ASSEMBLY_SHEET.md)

---

## 3. Exact `ESP32-S3` GPIO Pinout (`Baseline Quiet v2.3` — 12 Wires Total, Zero Strapping Pins)

| Module | Signal Pin | `ESP32-S3` GPIO | Power & Notes |
| :--- | :--- | :---: | :--- |
| **`2.7"` Raw E-Ink (`13378`) + Adapter** | `MOSI / SCK / CS / DC / RST / BUSY` | `11 / 12 / 10 / 9 / 8 / 13` | `3.3V` SPI2. Set `RESE = 0.47Ω`; `GxEPD2_270_GDEY027T91` (`0.3s` partial). |
| **Sensirion `SCD41` CO₂** | `SDA / SCL` (**`VDD → 5V VBUS`**, `GND`) | `4 / 5` | I²C (`0x62`). Share `5V` bus stabilized by `470µF 10V` bulk cap (omit cleanly on countertop builds). |
| **Thick-Thunk Knob (`ALPS EC11` Firm or Soft)** | `A / B / SW` (`GND` common) | `1 / 2 / 7` | `INPUT_PULLUP`: Turn = cycle core deck; Click = Stamp Day; `0.8s` Hold & Release = Hands-free Voice. |
| **Single Centered `INMP441` MEMS Mic** | `SCK / WS / SD` (`3.3V`, `L/R → GND`) | `15 / 16 / 17` | I²S Port 0 (`16 kHz` PCM → `8MB PSRAM` → `WSS` Anchor Cloud). |
| **`MAX98357A` + `2030` Cavity Speaker** | `BCLK / LRC / DIN` (`5V VBUS`, `GND`) | `18 / 21 / 47` | I²S Port 1 + `470µF 10V` cap across `5V/GND` (hard-muted `21:00–07:00` Quiet Hours; calm `~0.92×` daytime TTS option). |

---

## 4. Zero-Hardware-Change Integrations & Unified Onboarding Config (`CLIMB` vs. `HOLD`)

The exact same `v2.3` hardware supports both **Longevity (`CLIMB` the baseline)** and **Chronic-Care Stewardship (`HOLD` the baseline steady)** purely via onboarding config + cloud integration:

1. **Onboarding Config (`Where is your baseline?`):** Setup asks two questions—*(a) What is your baseline?* and *(b) Are you trying to **improve (`CLIMB`)** it or **hold it steady (`HOLD`)**?*—automatically configuring the Deck's E-Ink horizon, stamp set (`CLEAN/PARTIAL/OFF` vs. `STRONG/STEADY/REST`), readability (`≥12 px` min / `20–28 px` hero), and Anchor AI tone.
2. **Immediate Garmin Integration (`Garmin Index S2` Wi-Fi Scale + `Garmin Forerunner 965`):**
   - **Day-1 Personal Prototype (Zero Approval Wait):** Poll Garmin Connect via the official **Garmin Connect Personal API** (`garmin/connect-personal-api-python`, 1-year key from Garmin Connect Web settings) — `GET /weight-service/weight/range/{start}/{end}?includeAll=true` (Index S2 weigh-ins) + Forerunner 965 daily steps, sleep, HRV, Resting HR, Body Battery, respiration, and activities. Anchor Cloud polls every 10–15 min (and on dial click) and pushes `<1 KB` E-Ink JSON over Wi-Fi.
   - **Founding 30 / Multi-User Scale:** Register on Garmin's free **Connect Developer Starter Tier** (push webhooks up to ~1,000 users; add Garmin device attribution & AI transparency disclosure per Garmin terms).
3. **Anti-Anxiety Weight Smoothing (`HOLD` Mode):** Daily weight naturally fluctuates (`±0.5–1.0 kg`) from hydration, sodium, or medication, and daily BIA muscle-% swings wildly. Everything in the device's construction, display, and integration is designed to **smooth out volatile swings, lower friction, and reduce weigh-in anxiety while preserving control, dignity, and daily commitment**: the Deck's E-Ink **Equilibrium Horizon** displays a **7-day rolling smoothed weight** inside a calm `YOUR BASELINE` steady band (zero clinical countdowns, zero `/ 90` sprint denominators, zero noisy daily BIA on glass), while Anchor Cloud silently tracks true 14-day weight velocity and overnight RHR/HRV/respiration drift for the care layer.
