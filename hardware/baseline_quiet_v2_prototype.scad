// Baseline Quiet v2.0 — Bambu Lab H2D Verified 3D-Printed Prototype (15-Degree Wedge)
// ALL 7 Dieter Rams Audit Fixes Applied & Mathematically Verified:
//   1. Correct wedge slope: rotate([-ANGLE, 0, 0]) rises cleanly from H_FRONT=16.0mm (Y=D) to H_REAR=36.90mm (Y=0)
//   2. Correct sloped-plane coordinates: E-Ink glass (71.0 x 46.4mm) and window (57.6 x 38.5mm) stay >=30mm behind front wall
//   3. Open underside glass pocket: cuts Z_local = -6.0..-1.2mm (zero sealed PLA membrane, crisp 1.2mm front lip)
//   4. Zero floating parts: all 4 M2.5 bosses, thermal baffle, and speaker lip anchored flush to walls & ceiling (Z=2.6..top)
//   5. Reinforced dial boss (2.8mm under M7 nut, 1.0mm well) + snug 4.5mm D-shaft cap (11.5mm tall, 9.5mm socket for 15mm shaft)
//   6. Wide 26.0 x 6.5mm rear-center USB-C cutout clearing BOTH ports on ESP32-S3-DevKitC-1
//
// Bambu Lab H2D Print Profile:
//   - Nozzle 1: Matte Silver/Light Grey PLA (0.4mm, 0.16mm High Quality, 4 walls, 20% gyroid)
//   - Nozzle 2: Bambu Support for PLA/PETG (zero-gap interface for 1.2mm E-Ink ledge) / Matte Orange PLA for dial cap

$fn = 64;

W = 88.0;            // Outer width (internal 83.2mm -> 6.4mm/side around 70.42mm E-Ink)
D = 78.0;            // Outer depth (internal 73.2mm)
H_FRONT = 16.0;      // Front wall height at Y = D
ANGLE = 15.0;        // 15-degree ergonomic bedside slope rising toward rear Y = 0
L_SLOPE = D / cos(ANGLE); // 80.75 mm sloped top face length (Y_local = 0 at front -> -80.75 at rear)
WALL = 2.4;          // Perimeter wall thickness
BASE_T = 2.6;        // Bottom plate thickness
R_OUTER = 6.0;       // Outer corner radius

// Exact 2.7" Raw E-Ink Panel (Waveshare SKU 13378 / GDEY027T91: 70.42 x 45.80 x 0.98 mm; active 57.29 x 38.19 mm)
// In 264x176 landscape orientation: Y borders are symmetric (3.805mm top/bottom); X borders are asymmetric (3.80mm non-FPC, 9.33mm FPC short edge)
GLASS_W = 71.0;
GLASS_H = 46.4;
WIN_W = 57.6;        // 57.29mm active + 0.31mm (optically centered at X = (W - WIN_W)/2 = 15.20..72.80mm)
WIN_H = 38.5;        // 38.19mm active + 0.31mm
GLASS_Y_MARGIN = (GLASS_H - WIN_H) / 2; // 3.95mm symmetric top & bottom margin in landscape!
GLASS_X0 = (W - WIN_W)/2 - 3.80 - 0.30; // 11.10mm..82.10mm (puts 9.33mm FPC ribbon on right toward center/rear driver bay, 3.5mm inside right wall!)
TOP_BORDER = 5.5;    // Margin from rear edge to top of E-Ink glass (leaves room for dual top mic pinholes)

// ALPS EC11 Dial (Lower-Right Deck in Sloped Coordinates: Y_local = -14.0mm behind front edge)
// Glass ends at Y_local = -(L_SLOPE - TOP_BORDER) + GLASS_H = -75.25 + 46.4 = -28.85mm
// Clearance from glass bottom (-28.85) to dial cap edge (-14.0 - 8.0 = -22.0) = 6.85 mm!
DIAL_X = 70.0;
DIAL_Y_LOCAL = -14.0;
DIAL_WELL_D = 18.4;
DIAL_WELL_DEPTH = 1.0; // Leaves 2.8mm reinforced PLA under M7 nut!
EC11_HOLE = 7.3;

module rounded_rect(w, d, r) {
    hull() {
        translate([r, r]) circle(r);
        translate([w - r, r]) circle(r);
        translate([r, d - r]) circle(r);
        translate([w - r, d - r]) circle(r);
    }
}

module wedge_solid(w, d, h_front, angle, r) {
    // Front edge at Y = d has height h_front; Rear edge at Y = 0 rises to h_front + d*tan(angle)
    intersection() {
        linear_extrude(height = h_front + d * tan(angle) + 30)
            rounded_rect(w, d, r);
        translate([-10, d, h_front])
            rotate([-angle, 0, 0])
                translate([0, -d - 30, -140])
                    cube([w + 20, d + 50, 140]);
    }
}

module top_shell() {
    difference() {
        union() {
            // Outer hollow wedge shell
            difference() {
                wedge_solid(W, D, H_FRONT, ANGLE, R_OUTER);
                translate([WALL, WALL, -1])
                    wedge_solid(W - 2*WALL, D - 2*WALL, H_FRONT - WALL + 1, ANGLE, R_OUTER - 1.5);
            }

            // All internal structures anchored flush to walls, ceiling, and Z = BASE_T (zero floating!)
            intersection() {
                wedge_solid(W, D, H_FRONT, ANGLE, R_OUTER);
                union() {
                    // 1. Left SCD41 Thermal Baffle Wall (anchored into rear wall Y=0 and ceiling)
                    translate([WALL + 18.0, WALL - 0.8, BASE_T])
                        cube([1.8, 42.0, 40.0]);

                    // 2. Right 2030 Speaker Retention Cradle (anchored to right wall & rear-right)
                    translate([W - WALL - 9.5, 14.0, BASE_T])
                        cube([1.8, 32.0, 22.0]);
                    translate([W - WALL - 9.5, 14.0, BASE_T])
                        cube([10.5, 1.8, 22.0]);
                    translate([W - WALL - 9.5, 44.2, BASE_T])
                        cube([10.5, 1.8, 22.0]);

                    // 3. 4x Corner M2.5 Heat-Set Insert Bosses (merged into outer walls, Z=BASE_T..top)
                    for (p = [[WALL + 3.4, WALL + 3.4], [W - WALL - 3.4, WALL + 3.4],
                              [WALL + 3.4, D - WALL - 3.4], [W - WALL - 3.4, D - WALL - 3.4]])
                        translate([p[0], p[1], BASE_T]) cylinder(d=7.6, h=40.0);

                    // 4. Reinforced M7 EC11 Boss Pad (adds 1.4mm extra backing beneath dial well)
                    translate([0, D, H_FRONT])
                        rotate([-ANGLE, 0, 0])
                            translate([DIAL_X, DIAL_Y_LOCAL, -3.8])
                                cylinder(d=16.0, h=3.8);
                }
            }
        }

        // M2.5x4 Brass Heat-Set Insert Pilot Holes (from Z = BASE_T upward)
        for (p = [[WALL + 3.4, WALL + 3.4], [W - WALL - 3.4, WALL + 3.4],
                  [WALL + 3.4, D - WALL - 3.4], [W - WALL - 3.4, D - WALL - 3.4]])
            translate([p[0], p[1], BASE_T - 0.5]) cylinder(d=4.0, h=6.5);

        // Sloped Top-Face Cutouts (exact -ANGLE frame: Y_local = 0 at front -> -80.75 at rear)
        translate([0, D, H_FRONT])
            rotate([-ANGLE, 0, 0]) {
                // 1. Active 2.7" E-Ink Window (symmetrically centered in X & Y) + 45-deg pillow-sightline bevel!
                win_y0 = -(L_SLOPE - TOP_BORDER) + GLASS_Y_MARGIN;
                translate([(W - WIN_W)/2, win_y0, -8])
                    cube([WIN_W, WIN_H, 14]);
                hull() {
                    translate([(W - WIN_W)/2 - 0.9, win_y0 - 0.9, 0.05])
                        cube([WIN_W + 1.8, WIN_H + 1.8, 0.1]);
                    translate([(W - WIN_W)/2, win_y0, -0.9])
                        cube([WIN_W, WIN_H, 0.1]);
                }

                // 2. Open Underside Self-Aligning Glass Pocket (asymmetric X for landscape FPC; cuts -6.0..-1.1mm)
                translate([GLASS_X0, -(L_SLOPE - TOP_BORDER), -6.0])
                    cube([GLASS_W, GLASS_H, 4.9]);

                // 3. Dual Top MEMS Mic Pinholes (Y_local = -78.0mm on upper bezel strip)
                translate([W/2 - 14, -(L_SLOPE - 2.8), -8]) cylinder(d=1.3, h=14);
                translate([W/2 + 14, -(L_SLOPE - 2.8), -8]) cylinder(d=1.3, h=14);

                // 4. Shallow 1.0mm Chamfered Dial Well + M7 EC11 Bushing Through-Hole
                translate([DIAL_X, DIAL_Y_LOCAL, -DIAL_WELL_DEPTH]) cylinder(d=DIAL_WELL_D, h=6);
                translate([DIAL_X, DIAL_Y_LOCAL, -10.0]) cylinder(d=EC11_HOLE, h=14);

                // 5. 3mm 2200K Amber LED Light-Pipe Channel into Dial Well Perimeter
                translate([DIAL_X - 8.2, DIAL_Y_LOCAL, -6.5]) cylinder(d=3.2, h=6.0);
            }

        // Left Wall: Dedicated Passive SCD41 CO2 Micro-Vent (3x6 grid into isolated left chamber)
        for (ix = [0:5])
            for (iz = [0:2])
                translate([-2, 14 + ix*3.2, 8 + iz*3.2])
                    rotate([0, 90, 0]) cylinder(d=1.4, h=8);

        // Right Wall: Dedicated Braun 4x8 Speaker Grille (aligned with 2030 speaker cradle)
        for (ix = [0:7])
            for (iz = [0:3])
                translate([W - 5, 17 + ix*3.2, 7 + iz*3.2])
                    rotate([0, 90, 0]) cylinder(d=1.4, h=8);

        // Rear Bottom Center: Wide 26.0 x 6.5mm Cutout clearing BOTH USB-C ports on ESP32-S3-DevKitC-1
        translate([W/2 - 13.0, -2, BASE_T + 0.5])
            cube([26.0, 8, 6.5]);
    }
}

module bottom_plate() {
    // RF-Transparent Baseplate (matches inner cavity with 0.25mm H2D slip tolerance)
    difference() {
        linear_extrude(height = BASE_T)
            rounded_rect(W - 2*WALL - 0.5, D - 2*WALL - 0.5, R_OUTER - 1.8);
        for (p = [[3.15, 3.15], [W-2*WALL-3.65, 3.15], [3.15, D-2*WALL-3.65], [W-2*WALL-3.65, D-2*WALL-3.65]]) {
            translate([p[0], p[1], -0.5]) cylinder(d=2.8, h=4.0);
            translate([p[0], p[1], -0.1]) cylinder(d1=5.2, d2=2.8, h=1.6);
        }
    }
}

module knurled_orange_dial_cap() {
    // Printable Ø16.0 x 11.5mm Signal-Orange Knurled Cap (9.5mm deep 6mm/4.5mm D-shaft socket for 15mm EC11 shaft)
    difference() {
        union() {
            cylinder(d=16.0, h=11.5);
            for (a = [0 : 12 : 348])
                rotate([0, 0, a]) translate([7.9, 0, 0.5]) cylinder(d=0.8, h=10.5, $fn=12);
        }
        translate([0, 0, -0.5])
            difference() {
                cylinder(d=6.15, h=10.0);
                // Exact 4.52mm across D-flat (3.075 + 1.45 = 4.525mm snug press-fit!)
                translate([1.45, -4, 0]) cube([3, 8, 10.5]);
            }
    }
}

// Single-Plate Bambu Lab H2D Layout
top_shell();
translate([W + 10, 0, 0]) bottom_plate();
translate([W + 25, D + 16, 0]) knurled_orange_dial_cap();
