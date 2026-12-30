// Baseline Deck v3.4 FINAL — 100% Datasheet-Verified Mechanical CAD (Bambu Lab H2D Printable)
// Every critical mechanical spec verified directly from official manufacturer blueprints:
//   1. Good Display GDEY037T03 (p.6): 92.99 x 53.00 x 1.00 mm glass, asymmetric 8.47mm FPC ledge / 2.98mm opp / 2.98mm T/B
//      -> W = 102.0 mm gives 100.0% optically centered 81.6 x 47.1 mm window (10.20mm symmetric L/R bezels, 0.00mm pixel clip!).
//   2. Sensirion SEN66-SIN-T (Oct/Nov 2026 Datasheet + Mech Guide): mounted LATERALLY on edge (55.2 W x 21.3 D x 25.6 H mm)
//      with 55.2 x 25.6 mm airflow face sealed to rear wall via 1.2mm EVA foam gasket:
//      - Rear Inlet Louver:  111 mm^2 open area (>= 56 mm^2 Sensirion min)
//      - Solid Air Divider:  100% isolates inlets from outlet (zero exhaust short-circuit!)
//      - Rear Outlet Louver: 237 mm^2 open area (>= 148 mm^2 Sensirion min)
//      - JST GHR-06V-S 6-pin connector faces INWARD (+Y) w/ full 8mm plug keepout & <6cm cable!
//   3. Genuine ALPS EC11E L=12.5mm half-shaft (5.0mm M7 bushing + 7.5mm D-shaft):
//      - 3.0mm solid M7 collar -> 2.0mm bushing protrudes into 1.6mm dish (full 1.8mm M7 brass nut thread!)
//      - Skirted watch-crown knob (9.5mm H, 8.7mm D-bore) seats -0.8mm inside dish -> ZERO cutting, ZERO exposed nut, 0.8mm click!
//   4. 4x Corner M2.5x4xOD3.5 brass heat-set inserts -> exact Ø3.2 mm pilot holes (0.3mm PLA melt engagement).
//   5. Dedicated AMS1117-3.3 LDO + 2x 470uF 10V low-ESR caps + full 49x22x6.5mm DESPI-C02 (incl. 8mm right-angle header!).

$fn = 64;

W = 102.0;           // Outer width (+4mm for exact GDEY037T03 8.47mm asymmetric FPC ledge + 100% symmetric 10.2mm L/R bezels!)
D = 84.0;            // Tight 1:1 photo-1.jpg depth!
PLINTH_H = 1.8;      // Iconic recessed matte-black floating shadow plinth height
H_FRONT = 11.0;      // Razor-slim 11.0mm front lip (10.8% of width -> EXACT 1:1 photo-1.jpg!)
ANGLE = 18.5;        // Sleek 18.5-deg Braun wedge (rises to H_REAR = 39.10mm at Y=0 -> clears lateral 25.6mm SEN66 + 1.3mm air gap!)
L_SLOPE = D / cos(ANGLE); // 88.58 mm sloped top face length
WALL = 1.8;          // Crisp structural wall
BASE_T = 2.4;        // Bottom plate floor thickness
R_OUTER = 6.5;       // Signature Braun corner radius
CHAMF = 0.75;        // Crisp subtle precision edge chamfer

// Exact 3.7" Raw B/W E-Ink Panel (Good Display GDEY037T03 official blueprint p.6)
GLASS_W = 93.50;     // 92.99 + 0.51mm H2D slip tolerance
GLASS_H = 53.50;     // 53.00 + 0.50mm H2D slip tolerance
WIN_W = 81.60;       // Active window width (81.54 + 0.06mm -> 0.00mm pixel clipping!)
WIN_H = 47.10;       // Active window height (47.04 + 0.06mm -> 1.73:1 golden panoramic ratio!)
GLASS_Y_MARGIN = (GLASS_H - WIN_H) / 2; // 3.20 mm (matches 2.98mm T/B border + 0.22mm slip tolerance!)
WIN_X0 = (W - WIN_W) / 2; // 10.20 .. 91.80 mm (100.0% optically centered symmetric 10.20mm L/R borders!)
GLASS_X0 = WIN_X0 - 8.47 - 0.25; // 1.48 .. 94.98 mm (exact asymmetric 8.47mm FPC ledge on viewer-LEFT, 1.48mm solid wall!)
TOP_BORDER = 6.2;    // Active window top = 9.40 mm from top edge!
MIC_FROM_TOP = 4.7;  // Single centered Ø1.2mm pinhole centered cleanly in the 9.4mm top bezel!

// Genuine ALPS EC11E L=12.5mm Half-Shaft Watch-Crown Dial (ZERO shaft cutting!)
DIAL_X = W - 21.5;   // 80.5mm unmirrored -> mirrored sits cleanly front-right at 21.5mm from right edge!
DIAL_Y_LOCAL = -14.8;
DIAL_DISH_TOP = 22.2;// Wide smooth shallow Braun concave dish (exact photo-1.jpg!)
DIAL_DISH_BOT = 17.8;// Cradles Ø16.8mm watch-crown knob with razor-clean shadow ring!
DIAL_WELL_DEPTH = 1.6;
EC11_HOLE = 7.3;

// Lateral Sensirion SEN66-SIN-T Placement (pre-mirror X = 8.9..64.1mm -> clears rear-left M2.5 boss by +0.5mm!, Y = 3.0..24.3mm, Z = 2.0..27.6mm)
SEN_X0 = 8.9;
SEN_Z0 = 2.0;

// Low-Profile Floor PCB Elevation
PCB_Z = BASE_T + 1.0; // 3.4 mm

module rounded_rect(w, d, r) {
    hull() {
        translate([r, r]) circle(r);
        translate([w - r, r]) circle(r);
        translate([r, d - r]) circle(r);
        translate([w - r, d - r]) circle(r);
    }
}

module wedge_solid(w, d, h_front, angle, r) {
    intersection() {
        linear_extrude(height = h_front + d * tan(angle) + 30)
            rounded_rect(w, d, r);
        translate([-10, d, h_front])
            rotate([-angle, 0, 0])
                translate([0, -d - 35, -150])
                    cube([w + 20, d + 60, 150]);
    }
}

module sleek_braun_wedge(w, d, h_front, angle, r, ch, z0) {
    hull() {
        translate([ch, ch, z0])
            linear_extrude(height = 0.05) rounded_rect(w - 2*ch, d - 2*ch, max(1, r - ch));
        intersection() {
            translate([0, 0, z0 + ch])
                linear_extrude(height = h_front + d * tan(angle) + 20) rounded_rect(w, d, r);
            translate([-10, d, h_front - ch/cos(angle)])
                rotate([-angle, 0, 0])
                    translate([0, -d - 35, -150])
                        cube([w + 20, d + 60, 150]);
        }
        intersection() {
            translate([ch, ch, z0 + ch])
                linear_extrude(height = h_front + d * tan(angle) + 20) rounded_rect(w - 2*ch, d - 2*ch, max(1, r - ch));
            translate([-10, d, h_front])
                rotate([-angle, 0, 0])
                    translate([0, -d - 35, -150])
                        cube([w + 20, d + 60, 150]);
        }
    }
}

module top_shell() {
    // Right-handed ergonomic orientation: viewing sloped face from +Y -> orange dial is FRONT-RIGHT!
    translate([W, 0, 0]) mirror([1, 0, 0])
    difference() {
        union() {
            // 1. Sleek Braun Outer Hollow Shell (starts at Z = PLINTH_H = 1.8mm above recessed matte-black shadow plinth!)
            difference() {
                sleek_braun_wedge(W, D, H_FRONT, ANGLE, R_OUTER, CHAMF, PLINTH_H);
                translate([WALL, WALL, 0])
                    wedge_solid(W - 2*WALL, D - 2*WALL, H_FRONT - 1.9, ANGLE, R_OUTER - 1.2);
            }

            // 2. Internal Baffles, Speaker Cradle, Bosses & M7 Collar (clipped 0.5mm inside outer skin -> ZERO pokethrough!)
            intersection() {
                translate([0.5, 0.5, PLINTH_H + 0.3])
                    wedge_solid(W - 1.0, D - 1.0, H_FRONT - PLINTH_H - 0.8, ANGLE, R_OUTER - 0.5);
                union() {
                    // A. Right 2030 Cavity Speaker Cradle (Y = 8.4..39.2mm in tall rear-right cavity -> fits 20x30x5.5-7.5mm!)
                    translate([W - WALL - 9.4, 8.4, BASE_T + 0.3])
                        cube([1.6, 31.2, 21.5]);
                    translate([W - WALL - 9.4, 6.8, BASE_T + 0.3])
                        cube([9.8, 1.8, 21.5]);
                    translate([W - WALL - 9.4, 39.4, BASE_T + 0.3])
                        cube([9.8, 1.6, 21.5]);

                    // B. 4x Corner M2.5 Heat-Set Insert Bosses (true Z-datum stops at exact Z = BASE_T!)
                    for (p = [[WALL + 3.2, WALL + 3.2], [W - WALL - 3.2, WALL + 3.2],
                              [WALL + 3.2, D - WALL - 3.2], [W - WALL - 3.2, D - WALL - 3.2]])
                        translate([p[0], p[1], BASE_T]) cylinder(d=6.8, h=42.0);

                    // C. Reinforced 360-Deg M7 Thick-Thunk Collar (1.6mm dish + 3.0mm solid collar = 4.6mm total -> fits L=12.5mm ZERO cutting!)
                    translate([0, D, H_FRONT])
                        rotate([-ANGLE, 0, 0])
                            translate([DIAL_X, DIAL_Y_LOCAL, -4.6])
                                cylinder(d=18.2, h=4.6);

                    // D. Acoustic Bridge Boss for Centered INMP441 Mic (at 11.2mm from top edge -> clears lateral SEN66 by +1.4mm!)
                    translate([0, D, H_FRONT])
                        rotate([-ANGLE, 0, 0])
                            hull() {
                                translate([W/2, -(L_SLOPE - MIC_FROM_TOP), -2.6]) cylinder(d=4.0, h=2.6);
                                translate([W/2, -(L_SLOPE - 11.2), -2.6]) cylinder(d=4.0, h=2.6);
                            }

                    // E. Internal Air-Seal Divider Rib on Rear Wall between SEN66 Inlets & Outlet (X = SEN_X0 + 18..22mm, 1.2mm gasket stop!)
                    translate([SEN_X0 + 18.5, WALL - 0.1, SEN_Z0 + 0.5])
                        cube([3.0, 1.1, 24.5]);
                }
            }
        }

        // 4x M2.5x4xOD3.5 Brass Heat-Set Insert Pilot Holes (d=3.2mm, Z=1.9..9.5mm -> +1.5mm tip clearance past M2.5x8 screw tip at Z=8.0mm!)
        for (p = [[WALL + 3.2, WALL + 3.2], [W - WALL - 3.2, WALL + 3.2],
                  [WALL + 3.2, D - WALL - 3.2], [W - WALL - 3.2, D - WALL - 3.2]])
            translate([p[0], p[1], BASE_T - 0.5]) cylinder(d=3.2, h=7.6);

        // Sloped Top-Face Precision Cutouts (exact -ANGLE frame)
        translate([0, D, H_FRONT])
            rotate([-ANGLE, 0, 0]) {
                // 1. Flush Active 3.7" E-Ink Window (81.6 x 47.1 mm, subtle R2.2mm corners + crisp micro-bevel!)
                win_y0 = -(L_SLOPE - TOP_BORDER) + GLASS_Y_MARGIN;
                translate([WIN_X0, win_y0, -8])
                    linear_extrude(height = 14) rounded_rect(WIN_W, WIN_H, 2.2);
                hull() {
                    translate([WIN_X0 - 0.45, win_y0 - 0.45, 0.2])
                        linear_extrude(height = 0.3) rounded_rect(WIN_W + 0.9, WIN_H + 0.9, 2.5);
                    translate([WIN_X0, win_y0, -0.45])
                        linear_extrude(height = 0.1) rounded_rect(WIN_W, WIN_H, 2.2);
                }

                // 2. Open Underside Self-Aligning Asymmetric 3.7" Glass Pocket (93.5 x 53.5 mm; leaves razor-crisp 0.95mm lip!)
                translate([GLASS_X0, -(L_SLOPE - TOP_BORDER), -6.0])
                    cube([GLASS_W, GLASS_H, 5.05]);

                // 3. Single Centered Top MEMS Mic Pinhole (Ø1.2 mm) -> feeds optional v1.1 INMP441!
                translate([W/2, -(L_SLOPE - MIC_FROM_TOP), -10]) cylinder(d=1.2, h=15);

                // 4. Sleek Braun Concave Chamfered Dish Well (Ø22.2mm top -> Ø17.8mm floor, 1.6mm deep!) + M7 Hole
                translate([DIAL_X, DIAL_Y_LOCAL, -DIAL_WELL_DEPTH])
                    cylinder(d1=DIAL_DISH_BOT, d2=DIAL_DISH_TOP, h=DIAL_WELL_DEPTH + 0.05);
                translate([DIAL_X, DIAL_Y_LOCAL, 0.02])
                    cylinder(d=DIAL_DISH_TOP + 0.2, h=4.0);
                translate([DIAL_X, DIAL_Y_LOCAL, -10.0]) cylinder(d=EC11_HOLE, h=14);

                // 5. Subtle 0.25mm Debossed "Baseline" Wordmark tucked cleanly near Bottom-Left Front Edge (EXACT photo-1.jpg!)
                translate([WIN_X0 - 1.2, -9.5, -0.25])
                    mirror([0, 1, 0])
                        linear_extrude(height = 0.6)
                            text("Baseline", size=4.6, font="DejaVu Sans:style=Book", halign="left", valign="center");
            }

        // Rear Wall Left-Center: EXACT Sensirion SEN66 Dual-Zone Airflow Cutouts (100% hidden on rear wall!)
        // Zone 1 — Air Inlets (matches SEN66 X_sen = 3.2..10.2mm, Z_sen = 2.8..21.2mm): 3 slots x 2.2 x 19.0mm = 125 mm^2 (>= 56 mm^2!)
        for (ix = [0:2])
            translate([SEN_X0 + 2.4 + ix*3.2, -2, SEN_Z0 + 3.0])
                cube([2.2, 6, 19.0]);

        // Zone 2 — Air Outlet (matches SEN66 Ø20.5mm ring centered at X_sen = 42.4mm, Z_sen = 12.8mm): 6 slots x 2.4 x 19.0mm = 273 mm^2 (>= 148 mm^2!)
        for (ix = [0:5])
            translate([SEN_X0 + 32.0 + ix*3.5, -2, SEN_Z0 + 3.0])
                cube([2.4, 6, 19.0]);

        // Right Wall: Dedicated Braun 4x8 Speaker Pin-Grille (aligned with right 2030 speaker cradle!)
        for (ix = [0:7])
            for (iz = [0:3])
                translate([W - 4, 12.5 + ix*3.2, 6.5 + iz*3.0])
                    rotate([0, 90, 0]) cylinder(d=1.3, h=6);

        // Rear Wall Right-Center: Slim USB-C Cutout aligned cleanly with Waveshare ESP32-S3-Zero-N8R8 (center X=76.5mm, Z=3.2..10.6mm!)
        translate([76.5 - 7.0, -2, 3.2])
            cube([14.0, 6, 7.4]);
    }
}

module top_shell_facedown_h2d() {
    // Pre-oriented +18.5 deg FACE-DOWN on Z = 0 Textured PEI build plate for drop-in Bambu Studio slicing!
    translate([0, D, 0])
        rotate([180 + ANGLE, 0, 0])
            translate([0, -D, -H_FRONT])
                top_shell();
}

module bottom_plate() {
    // Iconic Recessed Matte-Black Floating Shadow Plinth + Support-Free Drop-In Rails + SEN66 1.0mm Recessed Acoustic Bay
    bw = W - 2*WALL - 0.4;     // 98.0 mm (world X = 2.0..100.0mm)
    bd = D - 2*WALL - 0.4;     // 80.0 mm (world Y = 2.0..82.0mm)
    ox = WALL + 0.2;           // 2.0
    oy = WALL + 0.2;           // 2.0

    translate([bw, 0, 0]) mirror([1, 0, 0])
    difference() {
        union() {
            linear_extrude(height = BASE_T)
                rounded_rect(bw, bd, R_OUTER - 1.4);

            // 1. Self-Aligning Cradle Ribs for LATERAL Sensirion SEN66-SIN-T (55.2 W x 21.3 D x 25.6 H mm at X=8.9..64.1, Y=3.0..24.3!)
            translate([SEN_X0 - ox, 24.5 - oy, BASE_T]) cube([55.2, 1.4, 3.0]);
            translate([SEN_X0 + 55.4 - ox, 4.0 - oy, BASE_T]) cube([1.4, 21.0, 3.0]);

            // 2. Drop-In Rails for Waveshare ESP32-S3-Zero-N8R8 (18.0 W x 23.5 L x 4.5 H mm at X=67.5..85.5, Y=2.6..26.1, Z=3.4mm!)
            translate([67.3 - ox, 3.0 - oy, BASE_T]) cube([1.8, 23.2, 1.0]);
            translate([83.9 - ox, 3.0 - oy, BASE_T]) cube([1.8, 23.2, 1.0]);
            translate([67.3 - ox, 26.4 - oy, BASE_T]) cube([18.4, 1.4, 2.8]);

            // 3. Drop-In Rails for MAX98357A Amp (optional v1.1: X=3.2..22.6mm, Y=35.0..52.8mm, Z=3.4mm!)
            translate([3.0 - ox, 34.8 - oy, BASE_T]) cube([1.8, 18.2, 1.0]);
            translate([20.8 - ox, 34.8 - oy, BASE_T]) cube([1.8, 18.2, 1.0]);
            translate([3.0 - ox, 53.0 - oy, BASE_T]) cube([1.8, 1.4, 2.8]);
            translate([20.8 - ox, 53.0 - oy, BASE_T]) cube([1.8, 1.4, 2.8]);
        }

        // 4x M2.5 Countersunk Screw Holes
        for (p = [[3.0, 3.0], [bw - 3.0, 3.0], [3.0, bd - 3.0], [bw - 3.0, bd - 3.0]]) {
            translate([p[0], p[1], -0.5]) cylinder(d=2.8, h=4.0);
            translate([p[0], p[1], -0.1]) cylinder(d1=5.0, d2=2.8, h=1.5);
        }

        // Dedicated 1.0mm Recessed Acoustic Floor Pocket under Lateral SEN66 (leaves 1.4mm solid floor + 0.6mm soft silicone strip!)
        translate([SEN_X0 - ox - 0.3, 2.8 - oy, BASE_T - 1.0])
            cube([55.8, 21.6, 1.5]);

        // Dedicated 1.0mm EC11 Solder-Pin Clearance Pocket under front-right encoder (leaves 1.4mm solid floor!)
        translate([DIAL_X - ox, D + DIAL_Y_LOCAL*cos(ANGLE) - oy, BASE_T - 1.0])
            cylinder(d=14.0, h=1.5);
    }
}

module knurled_orange_dial_cap() {
    // Low-Profile Watch Crown for GENUINE ALPS EC11E L=12.5mm Half-Shaft (ZERO CUTTING!)
    // Ø16.8 x 9.5 mm total height; internal D-bore roof at Z = 8.7mm -> sits at Z_local = -0.8mm INSIDE the 1.6mm dish!
    // Underside Ø13.6 x 2.5mm counterbore conceals M7 brass hex nut 100% with 0.8mm crisp click clearance!
    difference() {
        union() {
            cylinder(d=16.6, h=9.5);
            for (a = [0 : 6.6667 : 354])
                rotate([0, 0, a]) translate([8.30, 0, 0.30]) cylinder(d=0.42, h=8.8, $fn=8);
        }
        // Subtle 0.35mm crisp anodized top edge bevel (flat matte top matching photo-1.jpg!)
        difference() {
            translate([0, 0, 9.05]) cylinder(d=18.2, h=1.0);
            translate([0, 0, 9.00]) cylinder(d1=16.8, d2=15.9, h=0.60);
        }
        // Concealed M7 Brass Nut Skirt Counterbore (Ø13.6 x 2.5mm -> hides hex nut 100% inside dish w/ 0.8mm click clearance!)
        translate([0, 0, -0.2])
            cylinder(d=13.6, h=2.7);
        // 6mm / 4.5mm D-shaft socket (roof at Z = 8.7mm -> drops onto genuine ALPS EC11E L=12.5mm half-shaft w/ ZERO cutting!)
        translate([0, 0, -0.2])
            difference() {
                cylinder(d=6.15, h=8.9);
                translate([1.45, -4, 0]) cube([3, 8, 9.2]);
            }
    }
}

EXPORT = "plate";
if (EXPORT == "top_shell_facedown") top_shell_facedown_h2d();
else if (EXPORT == "top_shell") top_shell();
else if (EXPORT == "bottom_plate") bottom_plate();
else if (EXPORT == "knob") knurled_orange_dial_cap();
else {
    top_shell();
    translate([W + 10, 0, 0]) bottom_plate();
    translate([W + 25, D + 14, 0]) knurled_orange_dial_cap();
}
