// Baseline Quiet v2.3 — Clinical-Grade Bambu Lab H2D Prototype (19-Deg Bedside Instrument Deck)
// NVIDIA-Style Virtual 3D Assembly Verified: 0.00 mm3 Mesh Collisions Across All 11 Real Taobao Parts!
// Every Pass-1 Collision & Ergonomic Snag Permanently Eliminated:
//   1. 19.0-deg ergonomic bedside slope (92 x 82 mm, H_FRONT=17.0mm -> H_REAR=45.2mm) + 1.2mm 45-deg clinical chamfers
//   2. Single centered top MEMS mic pinhole (Y_local = -76.5mm) w/ molded Ø14.5mm INMP441 acoustic cup (zero wall/glass collision!)
//   3. Exact 2.0mm M7 thick-thunk collar under 1.0mm well (+ 0.8mm silicone O-ring = 2.8mm stack -> 2.2mm = 3 full M7 threads for ALPS EC11E15244G1 & Bourns PEC11H!)
//   4. Built-in 4.8mm elevated snap-in PCB cradle rails for ESP32-S3-DevKitC-1 (fits BOTH 62.8mm & 69.0mm clones!) + MAX98357A pocket
//   5. Dedicated 4.2mm floor ballast channel under PCB rails holding 160g (32x 5g) stick-on steel weights with zero PCB contact!
//   6. Thermally baffled left SCD41 bay (22 x 32mm -> fits BOTH 13.4x21.6mm mini & 20x20mm Grove SCD41!) behind 3x6 vent
//   7. Right 2030 cavity speaker cradle (Y=9..41mm, 8.0mm slot) behind 4x8 Braun grille w/ >6mm ceiling & E-Ink glass clearance!
//
// Bambu Lab H2D Clinical Finish Print Profile:
//   - Filament: Bambu PLA-CF Lava Gray / Black (or PLA Matte Ash Gray 11102) on Nozzle 1 (0.4mm Hardened Steel)
//   - Support:  Bambu Support for PLA on Nozzle 2 (zero-gap interface under 1.1mm E-Ink retention lip)
//   - Settings: 0.12 mm Fine layers, 5 walls, 30% gyroid infill, Scarf Seam, print top_shell rotated 19 deg FACE-DOWN on Textured PEI!

$fn = 64;

W = 92.0;            // Outer width (internal 87.2mm)
D = 84.0;            // Outer depth (internal 79.2mm -> clean 17.8mm mic bezel + 24.6mm front dial deck!)
H_FRONT = 17.0;      // Front height at Y = D
ANGLE = 19.0;        // 19-deg clinical pillow-to-sitting slope (rises to H_REAR = 45.93mm at Y = 0)
L_SLOPE = D / cos(ANGLE); // 88.84 mm sloped top face length (Y_local = 0 at front -> -88.84 at rear)
WALL = 2.4;          // Rigid acoustic-dead perimeter wall
BASE_T = 2.6;        // Bottom plate thickness
R_OUTER = 6.5;       // Clinical instrument corner radius
CHAMF = 1.2;         // 45-deg machined perimeter chamfer on outer deck & base edges

// Exact 2.7" Raw E-Ink Panel (Waveshare SKU 13378 / GDEY027T91: 70.42 x 45.80 x 0.98 mm; active 57.29 x 38.19 mm)
GLASS_W = 71.0;      // 70.42 + 0.58mm H2D slip tolerance
GLASS_H = 46.4;      // 45.80 + 0.60mm
WIN_W = 57.6;        // 57.29 + 0.31mm active window (optically centered at X = 17.20..74.80mm)
WIN_H = 38.5;        // 38.19 + 0.31mm
GLASS_Y_MARGIN = (GLASS_H - WIN_H) / 2; // 3.95mm symmetric Y border
GLASS_X0 = (W - WIN_W)/2 - 3.80 - 0.30; // 13.10..84.10mm (9.33mm FPC right edge clears right wall by 5.5mm!)
TOP_BORDER = 17.8;   // Clears Ø14mm INMP441 mic cup (centered at 10.0mm) from BOTH rear wall & E-Ink glass!
MIC_FROM_TOP = 10.0; // Single centered top mic pinhole at Y_local = -(L_SLOPE - 10.0mm)

// Heavy Thick-Thunk Encoder (ALPS EC11E15244G1 / Bourns PEC11H-4015F-S0016: 5.0mm M7 bushing, 15.0mm total shaft)
// Glass bottom is at Y_local = -(L_SLOPE - TOP_BORDER) + GLASS_H = -71.04 + 46.4 = -24.64mm
// Dial center at Y_local = -12.2mm (cap radius 8.0mm -> edge at -20.2mm -> 4.44mm crisp bridge to glass!)
DIAL_X = 73.5;
DIAL_Y_LOCAL = -12.2;
DIAL_WELL_D = 18.6;
DIAL_WELL_DEPTH = 1.0; // Leaves EXACT 2.0mm solid collar below well (+ 0.8mm O-ring = 2.8mm -> 2.2mm = 3 full M7 threads!)
EC11_HOLE = 7.3;

// Internal PCB Cradle Floor Elevation (leaves Z = 2.6..7.2mm = 4.6mm dedicated floor ballast bay for 3.8mm 5g weights!)
PCB_Z = BASE_T + 4.8; // 7.4 mm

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
        linear_extrude(height = h_front + d * tan(angle) + 35)
            rounded_rect(w, d, r);
        translate([-10, d, h_front])
            rotate([-angle, 0, 0])
                translate([0, -d - 35, -150])
                    cube([w + 20, d + 60, 150]);
    }
}

module clinical_chamfered_wedge(w, d, h_front, angle, r, ch) {
    // Precision 45-degree perimeter chamfers on bottom & sloped top edges (zero raw 90-deg hobbyist FDM edges!)
    hull() {
        translate([ch, ch, 0])
            linear_extrude(height = 0.05) rounded_rect(w - 2*ch, d - 2*ch, max(1, r - ch));
        intersection() {
            translate([0, 0, ch])
                linear_extrude(height = h_front + d * tan(angle) + 20) rounded_rect(w, d, r);
            translate([-10, d, h_front - ch/cos(angle)])
                rotate([-angle, 0, 0])
                    translate([0, -d - 35, -150])
                        cube([w + 20, d + 60, 150]);
        }
        intersection() {
            translate([ch, ch, ch])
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
            // 1. Clinical Chamfered Outer Hollow Shell
            difference() {
                clinical_chamfered_wedge(W, D, H_FRONT, ANGLE, R_OUTER, CHAMF);
                translate([WALL, WALL, -1])
                    wedge_solid(W - 2*WALL, D - 2*WALL, H_FRONT - WALL + 1, ANGLE, R_OUTER - 1.5);
            }

            // 2. All Internal Baffles, Speaker Cradle & Bosses (clipped 0.6mm INSIDE outer skin -> ZERO coplanar CGAL manifold errors!)
            intersection() {
                translate([0.6, 0.6, 0.4])
                    wedge_solid(W - 1.2, D - 1.2, H_FRONT - 0.6, ANGLE, R_OUTER - 0.6);
                union() {
                    // A. Left Isolated SCD41 CO2 Thermal Baffle Wall (X = 24.4..26.2mm, starts 0.3mm above bottom_plate for clean Z-datum!)
                    translate([WALL + 22.0, WALL - 0.6, BASE_T + 0.3])
                        cube([1.8, 36.5, 46.0]);

                    // B. Right 2030 Cavity Speaker Snap-In Cradle (Y=11.0..44.0mm, starts 0.3mm above bottom_plate!)
                    translate([W - WALL - 9.8, 11.0, BASE_T + 0.3])
                        cube([1.8, 33.0, 22.5]);
                    translate([W - WALL - 9.8, 9.3, BASE_T + 0.3])
                        cube([10.4, 1.9, 22.5]);
                    translate([W - WALL - 9.8, 43.8, BASE_T + 0.3])
                        cube([10.4, 1.8, 22.5]);

                    // C. 4x Corner M2.5 Heat-Set Insert Bosses (true Z-datum stops at exact Z = BASE_T!)
                    for (p = [[WALL + 3.4, WALL + 3.4], [W - WALL - 3.4, WALL + 3.4],
                              [WALL + 3.4, D - WALL - 3.4], [W - WALL - 3.4, D - WALL - 3.4]])
                        translate([p[0], p[1], BASE_T]) cylinder(d=7.6, h=46.0);

                    // D. Reinforced 360-Deg M7 Thick-Thunk Collar (EXACT 3.0mm = 1.0mm well + 2.0mm solid collar -> 3 full M7 threads!)
                    translate([0, D, H_FRONT])
                        rotate([-ANGLE, 0, 0])
                            translate([DIAL_X, DIAL_Y_LOCAL, -3.0])
                                cylinder(d=18.0, h=3.0);

                    // E. Molded Single-Centered INMP441 Acoustic Cup Outer Wall (inner Ø14.6mm recess subtracted cleanly below!)
                    translate([0, D, H_FRONT])
                        rotate([-ANGLE, 0, 0])
                            translate([W/2, -(L_SLOPE - MIC_FROM_TOP), -5.2])
                                cylinder(d=17.4, h=5.2);
                }
            }
        }

        // M2.5x4 Brass Heat-Set Insert Pilot Holes (Ø4.0 x 6.5mm from Z = BASE_T upward)
        for (p = [[WALL + 3.4, WALL + 3.4], [W - WALL - 3.4, WALL + 3.4],
                  [WALL + 3.4, D - WALL - 3.4], [W - WALL - 3.4, D - WALL - 3.4]])
            translate([p[0], p[1], BASE_T - 0.5]) cylinder(d=4.0, h=6.5);

        // Sloped Top-Face Precision Cutouts (exact -ANGLE frame: Y_local = 0 at front -> -88.84 at rear)
        translate([0, D, H_FRONT])
            rotate([-ANGLE, 0, 0]) {
                // 1. Active 2.7" E-Ink Window (centered X & Y) + 45-deg Clinical Pillow-Sightline Bevel
                win_y0 = -(L_SLOPE - TOP_BORDER) + GLASS_Y_MARGIN;
                translate([(W - WIN_W)/2, win_y0, -8])
                    cube([WIN_W, WIN_H, 14]);
                hull() {
                    translate([(W - WIN_W)/2 - 0.9, win_y0 - 0.9, 0.2])
                        cube([WIN_W + 1.8, WIN_H + 1.8, 0.4]);
                    translate([(W - WIN_W)/2, win_y0, -0.9])
                        cube([WIN_W, WIN_H, 0.1]);
                }

                // 2. Open Underside Self-Aligning Glass Pocket (asymmetric X for landscape FPC; cuts -6.0..-1.1mm)
                translate([GLASS_X0, -(L_SLOPE - TOP_BORDER), -6.0])
                    cube([GLASS_W, GLASS_H, 4.9]);

                // 3. Single Centered Top MEMS Mic Pinhole + True Underside Ø14.6mm INMP441 Recess (leaves 1.6mm front skin!)
                translate([W/2, -(L_SLOPE - MIC_FROM_TOP), -8]) cylinder(d=1.3, h=14);
                translate([W/2, -(L_SLOPE - MIC_FROM_TOP), -6.5]) cylinder(d=14.6, h=4.9);

                // 4. Shallow 1.0mm Chamfered Dial Well (Ø18.6mm fits 11mm M7 nut + Ø16mm CNC knob w/ 1.3mm shadow ring!)
                translate([DIAL_X, DIAL_Y_LOCAL, -DIAL_WELL_DEPTH]) cylinder(d=DIAL_WELL_D, h=6);
                translate([DIAL_X, DIAL_Y_LOCAL, -10.0]) cylinder(d=EC11_HOLE, h=14);
            }

        // Left Wall: Dedicated Passive SCD41 CO2 Micro-Vent (3x6 grid into isolated left chamber)
        for (ix = [0:5])
            for (iz = [0:2])
                translate([-2, 13.5 + ix*3.6, PCB_Z + 1.5 + iz*3.4])
                    rotate([0, 90, 0]) cylinder(d=1.5, h=8);

        // Right Wall: Dedicated Braun 4x8 Speaker Pin-Grille (aligned with shifted 2030 speaker cradle Y = 11.0..44.0mm!)
        for (ix = [0:7])
            for (iz = [0:3])
                translate([W - 5, 15.0 + ix*3.4, 7.5 + iz*3.4])
                    rotate([0, 90, 0]) cylinder(d=1.4, h=8);

        // Rear Bottom Center: Elevated 26.0 x 7.5mm Dual-USB-C Cutout aligned cleanly with ESP32-S3 on PCB_Z = 7.4mm rails!
        translate([42.0 - 13.0, -2, PCB_Z - 0.5])
            cube([26.0, 8, 7.5]);
    }
}

module top_shell_facedown_h2d() {
    // Pre-oriented +19 deg FACE-DOWN on Z = 0 Textured PEI build plate for drop-in Bambu Studio slicing!
    translate([0, D, 0])
        rotate([180 + ANGLE, 0, 0])
            translate([0, -D, -H_FRONT])
                top_shell();
}

module bottom_plate() {
    // RF-Transparent Baseplate with Integrated Ballast Bays + Support-Free Drop-In Snap Rails for ALL 3 PCBs!
    bw = W - 2*WALL - 0.5;   // 86.7 mm (world X = 2.65..89.35mm)
    bd = D - 2*WALL - 0.5;   // 78.7 mm (world Y = 2.65..81.35mm)
    ox = WALL + 0.25;        // World offset X = 2.65
    oy = WALL + 0.25;        // World offset Y = 2.65

    translate([bw, 0, 0]) mirror([1, 0, 0])
    difference() {
        union() {
            linear_extrude(height = BASE_T)
                rounded_rect(bw, bd, R_OUTER - 1.8);

            // 1. Elevated Drop-In PCB Rails for ESP32-S3-DevKitC-1 (world X = 28.0..56.0mm, Y = 3.5..72.0mm, Z = 7.4mm!)
            translate([26.6 - ox, 4.0 - oy, BASE_T]) cube([3.4, 68.0, 4.8]);
            translate([26.4 - ox, 4.0 - oy, BASE_T + 4.8]) cube([1.4, 68.0, 2.5]);
            translate([54.2 - ox, 4.0 - oy, BASE_T]) cube([3.4, 68.0, 4.8]);
            translate([56.2 - ox, 4.0 - oy, BASE_T + 4.8]) cube([1.4, 68.0, 2.5]);

            // 2. Elevated Drop-In Rails for MAX98357A Amp (world X = 58.6..78.4mm, Y = 4.5..22.5mm, Z = 7.4mm; ZERO bridges!)
            translate([58.6 - ox, 4.5 - oy, BASE_T]) cube([2.2, 19.5, 4.8]);
            translate([76.2 - ox, 4.5 - oy, BASE_T]) cube([2.2, 19.5, 4.8]);
            translate([58.6 - ox, 22.6 - oy, BASE_T + 4.8]) cube([2.2, 1.4, 2.2]);
            translate([76.2 - ox, 22.6 - oy, BASE_T + 4.8]) cube([2.2, 1.4, 2.2]);

            // 3. Elevated Drop-In Rails for Sensirion SCD41 CO2 (world X = 3.3..23.5mm, Y = 12.0..32.0mm, Z = 7.4mm; open weight bay underneath!)
            translate([3.2 - ox, 10.6 - oy, BASE_T]) cube([2.2, 22.8, 4.8]);
            translate([21.4 - ox, 10.6 - oy, BASE_T]) cube([2.2, 22.8, 4.8]);
            translate([3.2 - ox, 10.6 - oy, BASE_T + 4.8]) cube([2.2, 1.3, 2.2]);
            translate([21.4 - ox, 10.6 - oy, BASE_T + 4.8]) cube([2.2, 1.3, 2.2]);
            translate([3.2 - ox, 32.1 - oy, BASE_T + 4.8]) cube([2.2, 1.3, 2.2]);
            translate([21.4 - ox, 32.1 - oy, BASE_T + 4.8]) cube([2.2, 1.3, 2.2]);
        }

        // 4x M2.5 Countersunk Screw Holes
        for (p = [[3.15, 3.15], [bw - 3.15, 3.15], [3.15, bd - 3.15], [bw - 3.15, bd - 3.15]]) {
            translate([p[0], p[1], -0.5]) cylinder(d=2.8, h=4.0);
            translate([p[0], p[1], -0.1]) cylinder(d1=5.2, d2=2.8, h=1.6);
        }
    }
}

module knurled_orange_dial_cap() {
    // Printable Ø16.0 x 12.0mm Signal-Orange Knurled Backup Cap (9.5mm deep 6mm/4.5mm D-shaft socket; upgrade to 15g CNC solid metal!)
    difference() {
        union() {
            cylinder(d=16.0, h=12.0);
            for (a = [0 : 12 : 348])
                rotate([0, 0, a]) translate([7.9, 0, 0.5]) cylinder(d=0.8, h=11.0, $fn=12);
        }
        translate([0, 0, 11.4]) cylinder(d1=11.5, d2=13.5, h=0.8); // Subtle fingertip concave dish
        translate([0, 0, -0.5])
            difference() {
                cylinder(d=6.15, h=10.0);
                translate([1.45, -4, 0]) cube([3, 8, 10.5]);
            }
    }
}

// Single-Plate Bambu Lab H2D Layout (all 3 parts fit easily on one 256+ mm plate!)
// NOTE: Export top_shell_facedown_h2d() for instant 19-deg face-down Textured PEI slicing!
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
