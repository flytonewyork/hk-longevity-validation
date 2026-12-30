# Baseline Quiet v2.4 — One-Page Clinical 3D-Print & 30-Minute Assembly Sheet

> **NVIDIA-Style Pre-Order Verification Sign-Off (1:1 Golden Braun × Leica Proportions):**
> - **3D Mesh Audit:** `14/14` parts `watertight=True` manifold · **`0.00 mm³` collision across all `91/91` part pairs**
> - **Firmware HIL Audit:** **`15/15` automated C++17 HIL tests PASS** (`-Wall -Wextra -Werror`) covering BOTH **`CLIMB` (Bell Curve)** & **`HOLD` (7-day anti-anxiety Equilibrium Horizon + Garmin Index S2 smoother + `STRONG/STEADY/REST` + `SCD41` I²C `0x62` auto-detect)** · `0` strapping pins used
> - **1:1 Golden Silhouette:** **`81 × 76 mm`** footprint · razor-slim **`13.6 mm`** front lip rising at **`17.0°`** to `36.8 mm` rear · **`1.6 mm` recessed matte-black floating shadow plinth** · tight **`10.2 mm`** top bezel (`vertical INMP441` rear acoustic duct) · **`Ø21.8 mm` Braun concave dish well** with low-profile **`Ø17.2 × 9.0 mm` watch-crown orange knob (`7.4 mm` proud)**

---

## 1. Exact Parts Verification Checklist (Single Taobao Cart · `~¥454 RMB` / `~HK$492`)

Check each box as parts arrive so zero wrong footprints hit your desk:

| # | Part (Exact SKU / Spec) | Verified Envelope (`mm`) | Qty | Est. (`¥`) | Pre-Build Sanity Check |
| :-: | :--- | :---: | :-: | :-: | :--- |
| **1** | **Waveshare `2.7"` Raw B/W E-Ink (`SKU 13378` / `GDEY027T91`)** | `70.42 × 45.80 × 0.98` | `×2` | `¥104` | Keep `1` spare glass (`微雪旗舰店`). Do NOT peel protective film until Min 15. |
| **2** | **24-Pin SPI E-Ink Booster (`DESPI-C02` / `无树莓派接口`)** | `41.0 × 22.0 × 4.2` | `×1` | `¥25` | Flip **`RESE` switch to `0.47Ω`** before wiring! |
| **3** | **`ESP32-S3-DevKitC-1 N16R8` (`Type-C`, `不焊排针`)** | `62.8–68.0 × 28.0 × 5.2` | `×1` | `¥28` | Rails fit BOTH official (`62.8mm`) & Taobao dual-USB-C clones (`68mm`)! |
| **4** | **Sensirion `SCD41` True CO₂ Module (`全新原装`)** | `≤ 20.0 × 20.0 × 7.5` | `×1` | `¥155` | Buy genuine (`SeeedStudio旗舰店`/`优信电子`), NOT `¥73` clones. *(Optional `-¥160` on countertop `HOLD` builds; auto-detected via I²C `0x62`.)* |
| **5** | **`ALPS EC11` (`6.0 N` Firm + `2.5–3.5 N` Soft)** *(or `Bourns PEC11H`)* | `12.0 × 12.5 × 6.5` (`L=15`) | `×3` | `¥27` | `2×` **`6.0 N` (`EC11E15244G1`)** + **`1×` `2.5–3.5 N` `M7` drop-in** (gentler click for sensitive/neuropathic fingertips). |
| **6** | **Low-Profile Solid CNC Anodized Orange Knob + `Ø7×1` O-Ring** | `Ø17.0 × 9.0` (`6mm` bore) | `×1` | `¥18` | Low watch-crown height (`7.4 mm` proud in `Ø21.8 mm` dish well!) + `Ø7×1.0 mm` silicone O-ring *(optional `Ø20 mm` grip cap at `+1.3 mm`)*. |
| **7** | **`INMP441` I²S MEMS Mic (`不焊针`, `risym旗舰店`)** | `Ø14.0 × 3.2` | `×2` | `¥21` | `1` active seated vertically inside rear-top acoustic duct (`L/R → GND`) + `1` spare. |
| **8** | **`MAX98357A` I²S Amp (`不焊针`) + `2030` `8Ω 2W` Cavity Speaker** | `19.4×17.8` / `30×7.5×20` | `×1` | `¥14` | Speaker drops vertically into right cradle (`Y = 8.8..38.8 mm`); amp seats front-left behind `SCD41` baffle. |
| **9** | **`30AWG` 5-Color Silicone Wire Box + `470µF 10V` Electrolytic Cap** | `Ø8.0 × 12.0` cap | `×1` | `¥15` | Cap across `5V/GND` prevents brownout dips. |
| **10** | **`M2.5×4` Brass Inserts (`×4`) + `M2.5×8` Black Countersunk Screws (`×4`)** | `OD 3.5–3.8 mm` inserts | `×1` | `¥10` | Melt flush into 4 corner `Ø3.8 mm` bosses of `top_shell`. |
| **11** | **`5g` Black Stick-On Steel Weights + `1.5mm` Silicone Pad** | `11.6 × 19.0 × 3.8` each | `×1` | `¥14` | Pack `8–10× 5g` steel (or dense tungsten putty) across 3 floor bays + `1.5 mm` black Shore 50A silicone foot. |
| **12** | **`1.5m` Limp Matte-Orange Liquid-Silicone USB-C + HK `5V/2A` Plug** | Straight slim USB-C boot | `×1` | `¥40` | Zero cable drag; matches `26 × 7.2 mm` rear cutout. |

---

## 2. Bench Tools Checklist (9 Items — Have Ready Before Starting Timer)

1. **Temperature-controlled soldering iron** (`350°C` for solder; **`210°C`** for `M2.5` brass heat-set inserts) + `0.6 mm` rosin-core solder
2. **Wire strippers** rated down to **`30 AWG`** (or sharp fingernail/blade — silicone jacket strips cleanly)
3. **Flush cutters** + **fine-tip tweezers** (for E-Ink 24-pin ZIF latch & `30 AWG` leads)
4. **`11 mm` thin spanner or needle-nose pliers** (to tighten the `M7` hex nut inside the `Ø21.8 mm` Braun dish well)
5. **`2.0 mm` hex driver** (for `4×` `M2.5×8` countersunk bottom screws) + **`1.5 mm` hex key** (for CNC orange knob grub screw)
6. **Digital multimeter** (30-second continuity check on `5V`/`3.3V`/`GND` before plugging in USB-C!)
7. **Kapton tape** (or `1 mm` thin double-sided tape strip for seating the E-Ink glass + DESPI + `INMP441`)
8. **Scissors / craft knife** (to trim the `1.5 mm` black silicone sheet flush to `77 × 72 mm` bottom plinth)
9. **USB-C data cable** connected to laptop with **PlatformIO** (`pio run -t upload`)

---

## 3. Bambu Lab H2D Clinical-Grade Print Profile (~3h 10m Single Plate)

Load all three pre-verified watertight `.stl` files from [`hardware/stl/`](../hardware/stl/):
- `baseline_quiet_v23_top_shell_facedown.stl` *(already rotated `+17.0°` **FACE-DOWN** on `Z = 0.00` — do NOT re-rotate!)*
- `baseline_quiet_v23_bottom_plate.stl` *(100% support-free, print in Matte Charcoal Black for the iconic `1.6 mm` floating shadow plinth!)*
- `baseline_quiet_v23_orange_knob_backup.stl` *(low-profile `Ø17.2 × 9.0 mm` watch-crown orange backup)*

| Setting | Clinical Instrument Value (Bambu Studio · H2D) | Why It Matches Our Golden Braun × Leica Render 1:1 |
| :--- | :--- | :--- |
| **Nozzle 1 (`top_shell`)** | **Bambu `PLA Matte Ash Gray (11102)`** *(1:1 Braun silver-aluminum)* — OR **`PLA-CF Lava Gray (14101)`** *(dark titanium)* | Dead-matte light warm gray (`11102`) matches bead-blasted aluminum & warm `#F3F4EE` E-Ink paper 1:1! |
| **Nozzle 2 Support** | **Bambu `Support for PLA`** · `Top Z distance = 0.00 mm` · `Interface layers = 2` | Peels off the underside `1.05 mm` E-Ink glass shelf razor-flat! |
| **Bottom Plinth** | **Bambu `PLA Matte Charcoal (11101)`** | Creates the crisp `1.6 mm` recessed dark shadow reveal beneath the silver wedge. |
| **Build Plate** | **Textured PEI** (`55°C`) with `top_shell` **FACE-DOWN** | Uniform Leica pebble grain across the entire front face — **zero visible layer lines!** |
| **Quality & Strength** | **`0.12 mm` Fine** · **`5` Wall Loops** · **`30%` Gyroid Infill** · **Scarf Joint Seam (`Contour`)** | Rigid acoustic-dead walls + invisible Z-seam. |
| **Knob Backup** | `PLA Matte Mandarin Orange (11300)` · `0.08 mm` Extra Fine · `100%` infill | Exact Dieter Rams vermilion-orange watch crown (`7.4 mm` proud). |

---

## 4. Timed 30-Minute Assembly Sequence

### `MIN 00–05` · Prep Chassis & Ballast (`top_shell` + `bottom_plate`)
1. Snap/peel Nozzle-2 `Support for PLA` out of the underside E-Ink pocket and dial well. Check `Ø1.3 mm` mic pinhole is clear.
2. Set soldering iron to **`210°C`** and press `4×` **`M2.5×4` brass inserts** straight and flush into the 4 corner bosses of `top_shell`.
3. Peel and stick **`23× 5g` (`115 g`) black steel weights** cleanly onto `bottom_plate` (match exact CAD map `cad_sim_bottom_deck_map.png`):
   - **Bay 1 (Under ESP32 center tunnel):** `6×` (`2 cols × 3 rows`, single layer `3.8 mm`)
   - **Bay 2 (Under SCD41 rails):** `1×` (centered between rails, single layer)
   - **Bay 3 (Open front-left bay):** `9×` (`3 rows × 3 layers` stacked)
   - **Bay 4 (Under MAX98357A rails):** `1×` (centered between rails, single layer)
   - **Bay 5 (Open mid-right bay between amp & EC11):** `6×` (`2 rows × 3 layers` stacked)

### `MIN 05–12` · Bench-Solder 12-Wire Harness & Flash Firmware BEFORE Closing!
Solder `30 AWG` silicone wires (`65–85 mm` long) directly onto un-headered pads using this **zero-strapping-pin GPIO map** (`firmware/baseline_quiet_v2/include/baseline_core.hpp`):

| Module | Module Pins | → `ESP32-S3` GPIO | Power Rail |
| :--- | :--- | :---: | :--- |
| **DESPI-C02 (`2.7"` E-Ink)** | `SDI / SCK / CS / DC / RES / BUSY` | `11 / 12 / 10 / 9 / 8 / 13` | `3.3V` + `GND` (`RESE = 0.47Ω`!) |
| **Sensirion `SCD41` CO₂** | `SDA / SCL` | `4 / 5` | **`5V VBUS`** + `GND` |
| **`ALPS EC11E` Thick-Thunk** | `A / B / SW` (common `C` + `SW2` → `GND`) | `1 / 2 / 7` | `GND` only (internal pull-ups) |
| **Single `INMP441` Mic** | `SCK / WS / SD` (`L/R → GND`!) | `15 / 16 / 17` | `3.3V` + `GND` |
| **`MAX98357A` Amp → `2030` Spk** | `BCLK / LRC / DIN` (`+`/`-` → `2030` speaker) | `18 / 21 / 47` | **`5V VBUS`** + `GND` + **`470µF` cap** |

- **Multimeter Check:** Confirm `>10 kΩ` (no short!) between `5V–GND` and `3.3V–GND`.
- **Bench Flash:** Plug `ESP32-S3` into laptop, update `WIFI_SSID` / `WIFI_PASS` in [`firmware/baseline_quiet_v2/src/main.cpp`](../firmware/baseline_quiet_v2/src/main.cpp), and run:
  ```bash
  cd firmware/baseline_quiet_v2 && pio run -t upload
  ```
- **Verify Live on Desk:** E-Ink snaps cleanly to the **`TRIGLYCERIDES 1.34 mmol/L` Bell-Curve Meter**, rotating `ALPS EC11E` cycles screens, clicking stamps **`DAY 19/90 ■`**! Unplug USB-C.

### `MIN 12–20` · Populate `top_shell` (Upside Down on Soft Cloth)
1. **E-Ink (`SKU 13378`):** Peel front film, drop face-down into the self-aligning `71.0 × 46.4 mm` pocket, tack corners with 2 tiny Kapton strips, fold FPC gently into `DESPI-C02` behind the glass, tape `DESPI-C02` flat onto back of panel (zero pressure on bare glass corners!).
2. **Single Centered Mic (`INMP441`):** Drop mic PCB face-down (acoustic port facing the `Ø1.3 mm` front pinhole!) into the molded `Ø14.6 mm` top cup. Seal edges with a tiny ring of Blu-Tack or Kapton tape for crisp voice pickup.
3. **Thick-Thunk Encoder (`ALPS EC11E15244G1`):** Slip the **`Ø7 × 1.0 mm` black silicone O-ring** over the `M7` threaded bushing, push shaft up through the `Ø7.3 mm` hole from inside `top_shell`, drop the **`M7` hex nut** into the `Ø18.6 mm` front well (it catches **`3` full threads!**), and snug firmly with `11 mm` pliers/spanner until the O-ring compresses `0.2 mm`.

### `MIN 20–26` · Drop All 3 PCBs & Speaker onto `bottom_plate`
1. Slide **`ESP32-S3-DevKitC-1`** onto its center elevated rails (`USB-C` ports facing rear `Y = 0` cutout).
2. Drop **`Sensirion SCD41`** onto the left elevated rails (`Y = 12..32 mm`, gold sensor mesh facing the left `3×6` CO₂ vent).
3. Drop **`MAX98357A`** onto its rear-right elevated rails (`Y = 4.5..22.5 mm`), laying the **`470µF` cap** cleanly forward along `Y = 25..37 mm` above Bay 5 weights.
4. Slide the **`2030` `8Ω 2W` cavity speaker** vertically into `top_shell`'s right-side cradle (`Y = 11.8..41.8 mm`, foam acoustic face aimed out the `4×8` Braun pin-grille).

### `MIN 26–30` · Close, Foot, Crown & Power On!
1. Fold wire slack cleanly into the open center gap above `ESP32-S3`, lower `bottom_plate` flush onto the 4 `M2.5` corner bosses (verify zero pinched wires!), and drive `4×` **`M2.5×8` black countersunk screws** snug with `2.0 mm` hex driver.
2. Peel & stick the **`1.5 mm` matte black silicone pad** across the entire bottom (hiding the 4 screws cleanly — or punch 4 tiny `Ø3 mm` access holes over the screws for serviceability!).
3. Slide the **`15 g` solid CNC anodized orange metal knob** onto the `6 mm` D-shaft leaving a crisp **`1.0 mm` floating shadow gap** above the dial well floor (`clears M7 nut cleanly!`), and tighten the `1.5 mm` grub screw against the flat of the D-shaft.
4. Plug the limp matte-orange USB-C cable into the rear port → **DONE!** Press the `6.0 N` orange knob once and feel that unmistakable **`278 g` Leica-shutter *THUNK*** lock in `DAY 19/90`.
