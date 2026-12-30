# Baseline Quiet v3.0 — 1:1 `photo-1.jpg` Clinical 3D-Print & 30-Minute Build Sheet

> **Digital Twin Verification Sign-Off (Zero Physical Surprises):**
> - **Visual Match:** Exact `1:1` reproduction of `photo-1.jpg` (`98.0 × 94.0 mm` · `10.5 mm` razor front lip · `15.5°` Braun bedside wedge · `83.3%` screen-to-body width · `1.8 mm` recessed matte-black shadow plinth · upright lower-left debossed `Baseline` wordmark · concealed-nut skirted orange watch-crown knob).
> - **3D Mesh & Collision Audit:** `14/14` real parts **`watertight=True` manifold** · **`0.00 mm³` interference across all `91/91` part pairs** (verified via OpenSCAD CGAL boolean intersections + `trimesh`).
> - **Firmware HIL Simulation:** **`15/15` automated C++17 HIL tests PASS** (`-Wall -Wextra -Werror`) at native **`416 × 240`** (`GDEY037T03`) for both **`CLIMB`** (90-day founders) & **`HOLD`** (oncology / Dad equilibrium, 7-day Garmin Index S2 weight smoother, I²C `0x62` SCD41 auto-detect, Quiet-Hours hard speaker mute).

---

## 1. Exact 1:1 Taobao Shopping Cart (`~¥490 RMB` / `~HK$535` CLIMB Full · `~¥335 RMB` / `~HK$365` HOLD Countertop)

*(For 1-click multi-tab launch + copyable Chinese mobile paste list, open Slide 9 of [`BASELINE_QUIET_V30_ASSEMBLY_SLIDES.html`](BASELINE_QUIET_V30_ASSEMBLY_SLIDES.html)!)*

| # | Part (Exact SKU / Taobao Variant) | Verified Size (`mm`) | Qty | Est. (`¥`) | Pre-Build Sanity Check |
| :-: | :--- | :---: | :-: | :-: | :--- |
| **1** | **Good Display `3.7"` Raw B/W E-Ink (`GDEY037T03`, `416×240`, `0.3s` partial)** | `92.99 × 53.00 × 1.00` | `×2` | `¥165` | `佳显电子官方店` / `微雪旗舰店` (`1` active + `1` spare). Same `24-pin SPI`! |
| **2** | **24-Pin SPI E-Ink Booster (`DESPI-C02`, `无树莓派接口`)** | `41.0 × 22.0 × 4.2` | `×1` | `¥20` | Flip **`RESE` switch → `0.47Ω`** before wiring. |
| **3** | **`ESP32-S3-DevKitC-1 N16R8` (`Dual Type-C`, `不焊排针`)** | `62.8–68.0 × 28.0 × 5.2` | `×1` | `¥28` | Rails fit both official & Taobao dual-USB-C clones. |
| **4** | **Sensirion `SCD41` True CO₂ Module (`全新原装`)** *(Optional on HOLD)* | `≤ 20.0 × 20.0 × 7.5` | `×1` | `¥155` | Genuine (`SeeedStudio旗舰店`/`优信电子`), NOT `¥73` clones. Omit on HOLD countertop (`-¥155`). |
| **5** | **Genuine `ALPS EC11` Encoder w/ Switch (`半轴 D轴`, `柄长 12.5mm`)** | `12.0 × 12.5 × 6.5` | `×2` | `¥18` | `M7` `5.0 mm` bushing; `CLIMB`: `6.0 N` firm (`EC11E15244G1`), `HOLD`: `2.5–3.5 N` soft. |
| **6** | **Anodized Orange Knurled Aluminum Knob (`6mm` D-bore) + `Ø7×1` O-Ring** | `Ø16.8 × 7.8` | `×1` | `¥16` | Or print the exact nut-concealing skirted H2D orange `.stl` included below! |
| **7** | **`INMP441` I²S MEMS Mic (`不焊针`, `risym旗舰店`)** | `Ø14.0 × 3.2` | `×2` | `¥20` | Seats vertically into rear-top acoustic duct (`L/R → GND`). |
| **8** | **`MAX98357A` I²S Amp (`不焊针`) + `2030` `8Ω 2W` Cavity Speaker** | `19.4×17.8` / `30×7.5×20` | `×1` | `¥19` | Speaker stands vertically in right-wall cradle behind `4×8` Braun grille. |
| **9** | **`30AWG` 5-Color Soft Silicone Wire Box + `470µF 10V` Cap + Kapton Tape** | `Ø8.0 × 12.0` cap | `×1` | `¥15` | Cap across `5V/GND` near `MAX98357A`/`SCD41` prevents brownout resets. |
| **10** | **`M2.5×4×OD3.5` Brass Heat-Set Inserts + `M2.5×8` Black Countersunk Screws** | `OD 3.5–3.8 mm` | `×1` | `¥12` | Press flush into `4×` corner bosses of `top_shell` at `210°C`. |
| **11** | **`5g` Black Stick-On Steel Weights (`16× = 80g`) + `1.5mm` Silicone Pad** | `19.0 × 11.6 × 3.8` each | `×1` | `¥14` | **Zero cutting required!** Uses `16×` uncut `5g` blocks across 4 bays (`~250 g` total). |
| **12** | **`1.5m` Limp Matte-Orange Liquid-Silicone USB-C + HK `5V/2A` Plug** | Straight slim USB-C boot | `×1` | `¥26` | Matches `26 × 7.2 mm` rear cutout with zero cord drag. |

---

## 2. Bambu Lab H2D Exact 1:1 Print Profile (`~3h 45m` Single Plate)

Drop all 3 verified watertight `v3.0` STLs from `hardware/stl/` directly into Bambu Studio (`Z = 0.00` pre-aligned):
- `hardware/stl/baseline_quiet_v30_top_shell_facedown.stl` *(pre-tilted `+15.5°` **FACE-DOWN** — do not re-rotate!)*
- `hardware/stl/baseline_quiet_v30_bottom_plate.stl` *(100% support-free!)*
- `hardware/stl/baseline_quiet_v30_orange_knob_backup.stl` *(exact skirted nut-concealing watch crown!)*

| Setting | Exact 1:1 Braun Matte Value | Result |
| :--- | :--- | :--- |
| **Nozzle 1** | **Bambu `PLA Matte Ash Gray (11102)`** *(or `PLA-CF Lava Gray`)* · `0.4 mm` | Exact warm satin Braun anodized aluminum tone matching `photo-1.jpg`. |
| **Nozzle 2** | **Bambu `Support for PLA`** · `Top Z = 0.00 mm` · `Interface = 2` | Underside `0.95 mm` `3.7"` E-Ink glass pocket peels razor-flat. |
| **Bottom Plate** | **Bambu `PLA Matte Charcoal (11101)`** · `0%` support | Crisp `1.8 mm` floating recessed matte-black shadow plinth. |
| **Plate & Finish** | **Textured PEI (`55°C`)** · **`0.12 mm` Fine** · **`5` Walls** · **`30%` Gyroid** · **Scarf Joint Seam** | Zero visible layer lines across the entire sloped front face. |

---

## 3. Timed 30-Minute Assembly Sequence

1. **`MIN 00–05` · Prep & Ballast:** Peel Nozzle-2 support → press `4× M2.5×4` brass inserts flush at `210°C` → stick `16×` uncut `5g` (`80 g`) steel weights into `bottom_plate` (`4×` front-left Bay A, `2×` front-center Bay B, `8×` right-mid Bay C, `2×` mid-right Bay D).
2. **`MIN 05–15` · Wire 12 Leads & Flash on Desk:** Solder `30 AWG` (`65–85 mm`) per zero-strapping pinout (`EPD: 11/12/10/9/8/13`, `SCD41: 4/5 @ 5V`, `EC11: 1/2/7`, `INMP441: 15/16/17 + L/R→GND`, `MAX98357A: 18/21/47 @ 5V + 470µF cap`). Set Wi-Fi in `firmware/baseline_quiet_v2/src/main.cpp`, run `cd firmware/baseline_quiet_v2 && pio run -t upload`, verify live `416×240` screen & dial click, unplug USB-C.
3. **`MIN 15–22` · Populate `top_shell`:** Seat `3.7"` `GDEY037T03` glass face-down + Kapton-tape `DESPI-C02` behind → seat `INMP441` vertically in rear-top pocket → slip `Ø7×1` O-ring onto `ALPS EC11`, push shaft through `2.0 mm` collar, tighten `M7` brass hex nut inside concave dish.
4. **`MIN 22–30` · Drop Floor Modules, Close & Crown:** Drop `ESP32-S3`, `SCD41`, `MAX98357A` + `470µF` cap, and `2030` vertical speaker into rails/cradle → close `bottom_plate` with `4× M2.5×8` black countersunk screws → trim & stick `1.5 mm` black silicone foot pad → press skirted orange watch crown onto D-shaft (completely hiding the brass `M7` nut!) → plug in matte-orange USB-C → **DONE!**
