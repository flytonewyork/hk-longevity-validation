# Baseline Quiet v2.0 — Weekend 3D-Printed Prototype Spec & Pinout

**Goal:** Print, wire, and flash a **100% working `15°` bedside wedge prototype** this weekend for **`~HK$500`** using off-the-shelf Shenzhen / Sham Shui Po modules—zero custom PCB, zero CNC aluminum, zero soldering required beyond standard Dupont headers.

**Parametric Printable CAD File:** [`hardware/baseline_quiet_v2_prototype.scad`](../hardware/baseline_quiet_v2_prototype.scad) *(open in OpenSCAD → F6 → Export `.stl` → slice in Bambu Studio / PrusaSlicer)*.

---

## 1. 3D Print Settings (Bambu Lab / Prusa / HK Local Print Shop)

| Parameter | Recommended Setting | Why |
| :--- | :--- | :--- |
| **Material** | **Matte Light Grey / Silver PLA** (or Matte PETG) | Mimics bead-blasted `6061-T6` aluminum visually for Founding-10 demos. |
| **Orientation** | Print `top_shell` **sloped-face down** on a textured PEI plate (`bottom_plate` flat beside it) | Gives a gorgeous uniform matte bead-blasted texture on the display face with **zero supports** needed. |
| **Layer Height / Walls** | `0.16 mm` layers, `4` wall loops, `20%` gyroid infill | Crisp `1.4 mm` Braun grille holes and rigid `2.4 mm` walls. |
| **Print Time & Cost** | `~2h 15m` on a Bambu P1S/X1C (~`55 g` filament, `<HK$12` material) | Fast enough to iterate twice in one afternoon. |
| **Ballast Hack (Weekend)** | Tape **`4×` stacked `M12` steel washers or `100 g` stick-on tire weights** onto the inside of the bottom plate + stick `4×` `3M` rubber bumpons underneath | Replicates the `290 g` Leica-on-stone feel so 1-second silent clicking never slides the plastic prototype. |

---

## 2. Exact Off-the-Shelf Pinout (`ESP32-S3-N16R8` DevKit)

| Module | Signal Pin | `ESP32-S3` GPIO | Bus / Notes |
| :--- | :--- | :---: | :--- |
| **Waveshare `2.7"` B/W E-Ink (`264×176`)** | `DIN (MOSI)` / `CLK (SCK)` / `CS` / `DC` / `RST` / `BUSY` | `11` / `12` / `10` / `9` / `8` / `13` | Hardware SPI2 (`3.3V`). Use `GxEPD2` library (`GxEPD2_270_GDEY027T91`) for `300 ms` partial refresh! |
| **Sensirion `SCD41` CO₂ Breakout** | `SDA` / `SCL` (`3.3V`, `GND`) | `4` / `5` | Hardware I²C (`0x62`). Mount on **left wall** beside the `3×6` passive vent holes, away from ESP32-S3 heat. |
| **`ALPS EC11` Rotary Encoder** | `CLK (A)` / `DT (B)` / `SW (Click)` | `1` / `2` / `3` | Internal `INPUT_PULLUP`. `SW` short-click = 1-sec silent lock; `SW` hold `>400 ms` = record voice. |
| **`INMP441` MEMS Mic** | `SCK` / `WS` / `SD` (`L/R → GND`) | `15` / `16` / `17` | I²S Port 0 (`16 kHz`, 16-bit mono PCM). Glue directly behind the top `Ø1.2 mm` mic pinhole. |
| **`MAX98357A` Amp + `2030` Speaker** | `BCLK` / `LRC` / `DIN` (`5V`, `GND`) | `18` / `21` / `47` | I²S Port 1. Mount `2030` cavity speaker flush against **right wall** `4×8` Braun grille with foam tape gasket. |

---

## 3. Assembly Sequence (30 Minutes on Sunday)

1. Drop the **`Waveshare 2.7"` B/W E-Ink** face-down into the `58.0 × 38.8 mm` recessed window; secure with two strips of `3M VHB` or Kapton tape.
2. Screw the **`ALPS EC11`** M7 nut through the lower-right `7.4 mm` boss and press on the `16 mm` knurled `#E04F26` orange aluminum knob.
3. Tape the **`SCD41`** against the **left** `3×6` vent and the **`2030` speaker** against the **right** `4×8` grille (thermal + acoustic separation preserved even in the weekend toy!).
4. Plug in the Dupont jumpers per the pinout table above, attach `100 g` stick-on weights to the bottom plate, close with `4× M2.5 × 8 mm` screws, and route a soft USB-C cable through the rear-bottom cutout.
