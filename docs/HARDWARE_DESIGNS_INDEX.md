# Baseline Hardware & Industrial Design Library (Marketing & Engineering Index)

> **LOCKED SINGLE-SKU FLAGSHIP (`v2.4 1:1 Golden Braun Edition`):** **[`Baseline Quiet v2.4` ("The Original Orange-Knob Bedside Deck")](./ONE_PAGE_H2D_PRINT_AND_ASSEMBLY_SHEET.md)** — Sleek single-piece (`81 × 76 mm`, `13.6 mm` front lip → `36.8 mm` rear, `17.0°` wedge), battery-free, steel-ballasted bedside/countertop console in **Bambu `PLA Matte Ash Gray (11102)`** floating over a **`1.6 mm` recessed matte-black shadow plinth**, with flush `2.7"` B/W E-Ink **Biomarker & Equilibrium Horizon Meter**, tight `10.2 mm` top bezel w/ single centered mic pinhole (`vertical INMP441` rear acoustic duct), low-profile front-right `#E04F26` watch-crown dial (`Ø17.2 × 9.0 mm` in `Ø21.8 mm` concave Braun dish well; `ALPS EC11` `6.0 N` firm or `2.5–3.5 N` soft `M7` drop-in + silicone O-ring), optional left `SCD41` CO₂ chamber, right `4×8` Braun speaker grille, and limp matte-orange rear USB-C cord.
> - **One Hardware SKU, Two Onboarding Modes (`CLIMB` vs. `HOLD`):** Onboarding configures either longevity biomarker blocks (`CLIMB` the baseline) or chronic-care stability (`HOLD` the baseline steady with 7-day anti-anxiety weight smoothing, zero clinical countdowns, and immediate **Garmin Index S2 + Forerunner 965** sync).
> - **NVIDIA-Style Digital Twin Verified:** `14/14` watertight manifold meshes · **`0.00 mm³` collision across `91/91` part pairs** · **`15/15` C++17 HIL firmware tests PASS (`CLIMB` + `HOLD`)**.
> - **Self-Contained 9-Slide Interactive HTML Assembly Deck (Blender 4.0 Cycles):** [`docs/BASELINE_QUIET_V23_ASSEMBLY_SLIDES.html`](./BASELINE_QUIET_V23_ASSEMBLY_SLIDES.html)
> - **`45%–51%` cheaper to manufacture** across every tier (`~HK$492` single-cart H2D prototype · `HK$952` Qty-30 CNC COGS · **`US$44.00 / HK$343` Qty-10,000 mass-production COGS**), with **zero battery swelling, zero pogo corrosion, zero `UN38.3` battery air-shipping blocks, and 10+ year heirloom permanence**.

---

## 1. Locked Single-SKU Flagship — `Baseline Quiet v2.3` (Clinical Precision Bedside Deck)

- **One-Page Clinical 3D-Print & 30-Minute Assembly Sheet (Parts, 9 Bench Tools, H2D Settings, Timed Build):** [`docs/ONE_PAGE_H2D_PRINT_AND_ASSEMBLY_SHEET.md`](./ONE_PAGE_H2D_PRINT_AND_ASSEMBLY_SHEET.md)
- **Single-Cart Taobao Audit, Thick-Thunk Knob Physics & GPIO Pinout:** [`docs/WEEKEND_3D_PRINT_PROTOTYPE_SPEC.md`](./WEEKEND_3D_PRINT_PROTOTYPE_SPEC.md)
- **Ready-to-Slice Watertight Bambu Lab H2D `.stl` Files:** [`hardware/stl/`](../hardware/stl/) (`baseline_quiet_v23_top_shell_facedown.stl`, `baseline_quiet_v23_bottom_plate.stl`, `baseline_quiet_v23_orange_knob_backup.stl`)
- **Parametric OpenSCAD CAD Source (`v2.3`):** [`hardware/baseline_quiet_v2_prototype.scad`](../hardware/baseline_quiet_v2_prototype.scad)
- **Verified ESP32-S3 Firmware + 15/15 C++17 HIL Testbench (`CLIMB` + `HOLD`, PlatformIO):** [`firmware/baseline_quiet_v2/`](../firmware/baseline_quiet_v2/)
- **Master Industrial & Clinical Spec:** [`docs/BASELINE_QUIET_MASTER_SPEC.md`](./BASELINE_QUIET_MASTER_SPEC.md)
- **Interactive OS Simulator (1-Bit Gaussian Bell-Curve Biomarker Meter):** [`docs/BASELINE_QUIET_OS_SIMULATOR.html`](./BASELINE_QUIET_OS_SIMULATOR.html)
- **6-Plate Visual Spec Book & Pitch Slides:** [`docs/BASELINE_QUIET_VISUAL_SPEC_BOOK.html`](./BASELINE_QUIET_VISUAL_SPEC_BOOK.html) · [`docs/BASELINE_QUIET_PITCH_SLIDES.html`](./BASELINE_QUIET_PITCH_SLIDES.html)

### Locked Flagship Clinical, Blender 4.0 Cycles Assembly & Marketing Renders (`docs/assets/baseline-quiet/`)
- **Bambu Lab H2D `v2.3` Clinical Precision Target Finish (`PLA-CF Lava Gray` Face-Down PEI + `15 g` Anodized Orange Metal Knob):**  
  ![Baseline Quiet v2.3 Clinical H2D Finish](./assets/baseline-quiet/baseline_quiet_v23_clinical_h2d_final.jpg)
- **6-Slide Blender 4.0 Cycles HD Step-by-Step Assembly Deck (14 Exact Sourced Watertight STLs):**  
  `blender_slide_01_exploded.png` · `blender_slide_02_ballast.png` · `blender_slide_03_pcbs.png` · `blender_slide_04_upper_stack.png` · `blender_slide_05_shell_close.png` · `blender_slide_06_final_hero.png`
- **Verified 3D Digital Twin & Firmware HIL Proofs (`CLIMB` + `HOLD`):**  
  `cad_sim_eink_climb_vs_hold.png` · `cad_sim_xray_assembled.png` · `cad_sim_cutaway_section.png` · `cad_sim_exploded_build.png` · `cad_sim_bottom_deck_map.png` · `cad_sim_eink_framebuffer.png`
- **CNC `6061-T6` Aluminum Production Hero & Packaging:**  
  `baseline_quiet_deck_bellcurve_cnc.jpg` · `baseline_quiet_v2_exploded.jpg` · `baseline_quiet_v2_box.jpg` · `baseline_quiet_leica_box_final.jpg`

---

## 2. R&D Design Exploration Archives (Preserved for Marketing Story & Future Reference)

- **Exploration Archive A — `Baseline One` (Fused `22°` Lift-Off Monolith + `0-PCB` Passive Magnetic USB-C Plinth):**
  - Spec & 4-Tier DFM Comparison: [`docs/BASELINE_ONE_FUSED_MASTER_SPEC.md`](./BASELINE_ONE_FUSED_MASTER_SPEC.md) · Cart Audit HTML: [`docs/BASELINE_ONE_1CLICK_CART.html`](./BASELINE_ONE_1CLICK_CART.html) · Simulator: [`docs/BASELINE_ONE_OS_SIMULATOR.html`](./BASELINE_ONE_OS_SIMULATOR.html) · CAD: [`hardware/baseline_one_fused_h2d.scad`](../hardware/baseline_one_fused_h2d.scad) · Renders: `docs/assets/baseline-one/`
- **Exploration Archive B — `Baseline Slate v1.0` (2-MCU Handset + 5-Pin Pogo Pedestal — Retired):**
  - Spec: [`docs/BASELINE_SLATE_H2D_PROTOTYPE_SPEC.md`](./BASELINE_SLATE_H2D_PROTOTYPE_SPEC.md) · Simulator: [`docs/BASELINE_SLATE_OS_SIMULATOR.html`](./BASELINE_SLATE_OS_SIMULATOR.html) · CAD: [`hardware/baseline_slate_h2d_prototype.scad`](../hardware/baseline_slate_h2d_prototype.scad) · Renders: `docs/assets/baseline-slate/`
