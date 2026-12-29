# Baseline (基準) — Brand Design System & Marketing Brand Book

**Version:** `2027.3 · Anodized Instrument Suite & High-Contrast OLED Spectrum Edition`  
**Brand Marks:** **`Baseline`** (Sentence-Case Architectural Wordmark) · **`基準`** (`gei1 zeon2`, Cantonese `zh-HK` Seal)  
**Three Core Brand Words:** **`Baseline`** *(where you start)* · **`Assay`** *(how we measure)* · **`Cadence`** *(how you progress)*  
**Hero Copy Anchor:** **"Your biology, on a 180-day cadence."** / **「以 180 天為節奏，實測你的生理基準。」**

---

## 1. Eight Design & Spatial Principles

1. **Gallery Negative Space Over Box Clutter:** Seventy percent of every viewport remains open `#F2F3F1` anodized daylight or `#FFFFFF` assay white. Replace nested card-in-card grids with generous vertical rhythm (`96px–144px` section breathing room) and thin `1px` Swiss grid hairlines (`#DCDFD9`).
2. **Three-Modality Anodized, Borosilicate & Optical-Acrylic Suite:** Center photography on our cohesive `6061-T6` clear-anodized laboratory hardware suite—pairing optical borosilicate glass specimen vessels, SK-4 beveled crystal-clear optical acrylic hoods & vernier windows, and machined radial spirometry turbines with pitch-black OLED biomarker readouts rendered in true `Schibsted Grotesk` + `Barlow Semi Condensed`. Never use syringes, amber apothecary jars, obscure calibration staircase phantoms, random sine-wave squiggles, or glowing AI clouds.
3. **Calm Sentence Case — Zero All-Caps Shouting:** Every headline, navigation item, button (`Reserve Batch 01`, `Join the waitlist`), and specification title is set in natural sentence case. Never use all-caps buttons, `//` developer code-comment slashes, or `[01]` sci-fi HUD brackets.
4. **Scandinavian Neo-Grotesk Scale (`Schibsted Grotesk` Regular `400`):** Display headlines (`h1`, `h2`) and large metrics render in **`Schibsted Grotesk` Regular (`400`)** (paired with `Noto Sans HK` `300/400` in Traditional Chinese) with tight `-0.035em` tracking—achieving effortless Bang & Olufsen / Teenage Engineering calm rather than heavy bold template typography.
5. **Kinetic DIN-Lineage Technical Type (`Barlow Semi Condensed` `400/500`, Zero Computer Monospace):** Never use programmer/terminal monospace fonts. All technical units, athletic telemetry, wattage, and cadence tags (`68 mg/dL`, `340 g`, `51.4 mL/kg/min`, `215 W`, `180-day cadence`, `HK$7,800`) render in **`Barlow Semi Condensed`** with `font-variant-numeric: tabular-nums`—echoing German DIN 1451 instrument dials, Porsche chronographs, and endurance ergometry with forward motion and zero computer geekiness.
6. **Anodized Daylight + Pitch-Black OLED Spectrum Verniers:** Editorial narrative lives on `#F2F3F1` and `#FFFFFF`; multi-marker telemetry sits inside a high-contrast pitch-black OLED instrument chassis (`#07090C` bezel / `#040608` graticule window) featuring 40-bin stepped phosphor cohort histograms, 24-segment glowing bar meters, 41-tick vernier rulers, and large `48px–60px` tabular readouts.
7. **Signal Color Restraint (`<= 3%` Area):** **Bore-01 Signal Vermilion (`#E04F26` / `#FF5A2E` on OLED)** marks only the `10px` brand alignment dot and active threshold cursor; **Calibrated Emerald (`#12805C`)** and **OLED Phosphor (`#36D399`)** illuminate optimal physiological bands.
8. **Statutory Honesty as Quiet Engineering:** Present Hong Kong UMAO Cap. 231, MCHK, PDPO Cap. 486, and TDO Cap. 362 disclosures in clean, calm tabular lines at the base of the sheet—zero legal clutter in the hero.

---

## 2. Wordmark & Bilingual Lockup

### 2.1 Primary Architectural Lockup (`EN`)
- **Mark:** `10px` solid circle in **Bore-01 Vermilion (`#E04F26`)** set `14px` left of **`Baseline`** in **sentence-case `Schibsted Grotesk` Medium (`500`)**, tracking `-0.035em`, ink `#111213` (or `#FFFFFF` on `#07090C`).
- **Why Sentence Case (`Baseline`, not `BASELINE` in bold mono):** Matches Dieter Rams' sculpted `Braun` wordmark and `teenage engineering`—quiet, architectural, and immune to cheap developer-template associations.

### 2.2 Bilingual Hong Kong Lockup (`zh-HK`)
- **`●  Baseline  |  基準`** — Append `基準` (`Noto Sans HK` Regular `400`, tracking `+0.08em`) separated by a `1px` vertical hairline (`#D0D3CE`).
- **Hard Bans:** Never append `"Health"`, `"Longevity"`, or `"HK"` to the brand mark; never use `康 / 健 / 醫 / 壽` in Chinese naming.

---

## 3. Material & Color Tokens (`src/app/globals.css`)

| Token | CSS Variable | Hex | Usage Role |
| :--- | :--- | :--- | :--- |
| **Anodized Ground** | `--color-chassis-ground` | `#F2F3F1` | Primary page canvas (matte bead-blasted aluminum). |
| **Subtle Plate** | `--color-chassis-plate` | `#EAECE8` | Secondary table headers and subtle surface shifts. |
| **Assay White** | `--color-chassis-card` | `#FFFFFF` | Open gallery frames, specification sheets, form fields. |
| **Hairline Rule** | `--color-chassis-border` | `#DCDFD9` | `1px` Swiss grid dividers and quiet card outlines. |
| **Carbon Ink** | `--color-ink` | `#111213` | Primary display headlines, body text, primary action fill. |
| **Graphite Prose** | `--color-ink-muted` | `#52565B` | Calm editorial subheadlines and body paragraphs. |
| **Scale Grey** | `--color-ink-subtle` | `#7A7F85` | Unit captions, quiet numerical indices (`01`, `180d`), legal notes. |
| **Pitch-Black OLED** | `--color-oled-recessed` | `#07090C` | High-contrast spectrum vernier console and selected `Assay 02` chassis. |
| **OLED Graticule** | `--color-oled-border` | `#1E2631` | Recessed screen bezel and graticule dividers inside `#07090C`. |
| **Bore-01 Vermilion** | `--color-rams-orange` | `#E04F26` | Alignment dot and threshold needle (`<= 3%` surface area). |
| **Calibrated Emerald** | `--color-signal-emerald` | `#12805C` | Optimal range band fill (`#36D399` OLED Phosphor bar caps & cursor). |

---

## 4. Typography & Spatial Rhythm (`src/app/layout.tsx`)

### 4.1 Loaded Font Stack
- **Display & Prose (`--font-sans`):** `"Schibsted Grotesk", -apple-system, BlinkMacSystemFont, "Noto Sans HK", "PingFang HK", sans-serif`
- **Kinetic Technical & Unit Type (`--font-unit` / `.font-mono-tabular`):** `"Barlow Semi Condensed", -apple-system, BlinkMacSystemFont, "Noto Sans HK", sans-serif` (`400` / `500`, `tabular-nums`, `+0.02em` tracking — DIN 1451 athletic-instrument lineage; zero computer monospace)

### 4.2 Scale & Whitespace Specification

| Element | Desktop | Mobile | Weight & Casing | Tracking | Leading |
| :--- | :--- | :--- | :--- | :--- | :--- |
| **Hero `H1`** | `60px–68px` | `38px` | `Schibsted Grotesk` `400` · Sentence case | `-0.038em` | `1.05` (`1.2` zh) |
| **Section `H2`** | `40px–48px` | `30px` | `Schibsted Grotesk` `400` · Sentence case | `-0.032em` | `1.10` (`1.24` zh) |
| **OLED Spectrum Numeral** | `48px–60px` | `44px` | `Schibsted Grotesk` `400` `tabular-nums` | `-0.035em` | `1.00` |
| **OLED Channel Numeral** | `28px–32px` | `24px` | `Schibsted Grotesk` `400` `tabular-nums` | `-0.03em` | `1.05` |
| **Body Copy** | `15px–16px` | `15px` | `Schibsted Grotesk` `400` · Sentence case | `0` | `1.65` (`1.75` zh) |
| **Technical Unit / Vernier Scale** | `13px–15px` | `12.5px` | `Barlow Semi Condensed` `400/500` `tabular-nums` | `+0.02em` | `1.4` |

- **Section Padding Standard:** Minimum `py-24 sm:py-36` (`96px–144px`) between major sections; hero opens with spacious `pt-16 pb-24 sm:pt-28 sm:pb-36` and zero above-the-fold tab bars or promotional banners.

---

## 5. Signature Hardware Suite & Zero-Paid-Ads Hong Kong Collateral

### 5.1 Five-Plate Anodized, Borosilicate & Optical-Acrylic Hardware Suite (`public/brand/`)
1. **`public/brand/anodized-assay-block.jpg` (`16:9` Primary Hero):** CNC-milled clear-anodized `6061-T6` `2×4` holding block (`Baseline · Batch 01`) with optical borosilicate glass specimen vials (`硼矽玻璃靜脈採樣瓶`) and diamond-knurled aluminum caps, paired beside a full-screen portrait OLED biomarker slate rendered in true `Schibsted Grotesk` + `Barlow Semi Condensed` (`ApoB 68 mg/dL`, `HbA1c 5.1%`, `DEXA VAT 340 g`, `VO₂ max 51.4`).
2. **`public/brand/acrylic-borosilicate-carrier.jpg` (`4:3` SK-4 Venous Carrier):** Beveled crystal-clear optical acrylic protective hood with knurled stainless thumb fasteners enclosing six optical borosilicate specimen bottles in a `6061-T6` aluminum carrier block.
3. **`public/brand/body-comp-vernier.jpg` (`4:3` Axial Body Composition):** `6061-T6` densitometric readout console featuring a flush crystal-clear optical-acrylic `0–10` mechanical vernier cursor and high-contrast segmented OLED bars (`LEAN 64.2 kg`, `VAT 340 g`, `BMD +0.9`).
4. **`public/brand/vo2-turbine-instrument.jpg` (`4:3` Cardiopulmonary VO₂ Suite):** Machined `6061-T6` radial-impeller spirometry flow turbine on CNC cradle paired with a pitch-black OLED stepped phosphor spectrum analyzer (`VO₂ 51.4`, `215 W`).
5. **`public/brand/anodized-vial-macro.jpg` (`3:4` Partner Studio Invitation Macro):** Tight isometric study of the borosilicate specimen vessels, diamond-knurled caps, laser vernier graduations, and `2 mm` `#E04F26` Bore-01 pin.

### 5.2 Hong Kong Studio, Referral & Member Collateral (Zero Meta / Google Paid Ads)
`Baseline` (`基準`) runs **zero Meta or Google paid advertising in Hong Kong**. Every external touchpoint is a physical or direct peer-to-peer artifact:
- **Partner Studio & Batch 01 Private Invitation Card (`A5 / 350gsm Uncoated Cotton-Grey Stock` & Private Share Sheet):** Top 60% clean studio crop of `anodized-vial-macro.jpg`; bottom 40% `#F7F8F6` plate with `● Baseline · Assay 02`, sentence-case headline **"Your biology, on a 180-day cadence."** / **「以 180 天為節奏，實測你的生理基準。」**, and private `baseline.hk` Batch 01 allocation QR / URL.
- **One-Page Coach Plan (`A4 / 160gsm` & Mobile Sheet):** Four clean hairline quadrants (`01 Venous assay`, `02 Axial DEXA`, `03 Ergometry zones`, `04 Nutrition & recovery`) set in `Schibsted Grotesk` with `Barlow Semi Condensed` right-aligned units—built to hand directly to a member's Hong Kong coach on Day 1 of a training block.
- **Batch 01 Anodized Member Pass (`85.6 × 54 mm`):** `0.8 mm` bead-blasted clear-anodized aluminum card with a single `2 mm` `#E04F26` Bore-01 index dot and laser-etched `Baseline · Batch 01`.

---

## 6. Central Hong Kong Flagship Architecture & Mapped Real Estate Floorplans

The interactive Design Manual ([`public/brand-book.html`](../public/brand-book.html), Chapters `07`–`09`) preserves **two selectable interior directions** so we can match the finish directly to the signed Central lease, engineered around **ready-made China / GBA modular fitout pieces** (saving 65–70% capex vs bespoke Central clinic joinery):

1. **Option A — Precision Mineral Plaster (`public/brand/central-plaster-*.jpg`):** Flowing pale limewash mineral plaster (`#EDE9E1`), honed limestone, sheer daylight curtains, curved cast optical-acrylic dividers, dove-grey bouclé on anodized aluminum plinths, and recessed pitch-black OLED screens (`~HK$1,100–1,450 / sq ft`, 4–5 wk install). **Best match:** **H Queen's (`80 Queen's Road Central`)** — `4,843 sq ft` Gross (`~3,150 sq ft` Net) column-free gallery plate with `4.70 m` ceiling height, raised floor, and Mon–Sat `10:00–22:00` A/C.
2. **Option B — Warm SK-4 Oak & Soft-Touch Hospitality (`public/brand/central-oak-*.jpg`):** Directly inspired by Dieter Rams' Braun SK-4 triad (warm oak + optical acrylic + anodized aluminum) using Foshan pre-finished acoustic oak slat panels (`2400×600 mm`), click-lock warm SPC oak flooring, woven wool rugs, sheer voile drapery, oatmeal bouclé sofas, cognac saddle-leather aluminum armchairs, borosilicate carafes, and portable Shenzhen CNC `6061-T6` reception/Assay consoles (`~HK$750–1,050 / sq ft`, 3–4 wk dry install). **Best match:** **Entertainment Building (`娛樂行 · 30 Queen's Road Central`)** (`2,908 sq ft` Lettable half-floor @ `~HK$70/sq ft`, `2.93 m` ceiling, medical & semi-retail permitted, rear wet risers) or **China Building (`華人行 · 29 Queen's Road Central`)** (`2,299 sq ft` wing @ `~HK$60/sq ft`, direct atop Central MTR Exit G).
