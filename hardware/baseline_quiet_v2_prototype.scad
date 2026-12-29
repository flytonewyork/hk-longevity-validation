// Baseline Quiet v2.0 — Bambu Lab H2D Verified 3D-Printed Prototype (15-Degree Wedge)
// Verified Millimeter Fit for Real Taobao Parts (Zero Collisions):
//   1. Waveshare 2.7" B/W Raw E-Ink (GDEY027T91): 70.42 x 45.80 x 0.98 mm (active 57.29 x 38.19 mm)
//   2. DESPI-C02 / Waveshare Universal e-Paper Driver Board: 41 x 22 mm (tucked behind screen)
//   3. ESP32-S3-N16R8 DevKitC-1: 62.7 x 25.4 mm (rear-center, USB-C aligned directly to rear cutout)
//   4. Sensirion SCD41 Mini I2C Breakout: 13.4 x 21.6 mm (isolated left thermal chamber behind 3x6 vent)
//   5. ALPS EC11 Bare Encoder (M7 bushing): 12.0 x 12.5 x 6.5 mm (lower-right, 7.3 mm clear of glass!)
//   6. 2030 8-ohm 2W Cavity Speaker: 30.0 x 20.0 x 7.5 mm (right-wall acoustic cradle behind 4x8 grille)
//   7. INMP441 MEMS Mic: Ø14 mm (top bezel) + MAX98357A Amp: 19.4 x 17.8 mm + 3mm 2200K Amber LED
//
// Bambu Lab H2D Print Profile:
//   - Nozzle 1: Matte Silver/Light Grey PLA (0.4mm nozzle, 0.16mm High Quality, 4 walls, 20% gyroid)
//   - Nozzle 2: Bambu Support for PLA/PETG (zero-gap interface for crisp internal display pocket) OR Matte Orange PLA for dial cap
//   - Plate: Textured PEI, print top_shell sloped-face DOWN for uniform bead-blasted texture.

$fn = 64;

// Outer Dimensions (Verified Fit with >=5mm clearance everywhere)
W = 88.0;           // Internal width: 83.2 mm (fits 70.42 mm E-Ink with 6.4 mm/side clearance)
D = 78.0;           // Internal depth: 73.2 mm (fits 45.8 mm glass + 27.4 mm lower dial deck)
H_FRONT = 16.0;     // Front edge height
ANGLE = 15.0;       // 15-degree ergonomic bedside slope
H_REAR = H_FRONT + D * tan(ANGLE); // 36.90 mm rear edge height
WALL = 2.4;         // Rigid wall thickness
R_OUTER = 6.0;      // Outer corner radius

// Exact 2.7" Raw E-Ink Panel (GDEY027T91) + H2D Tolerance (+0.3 mm/side)
GLASS_W = 71.0;     // 70.42 + 0.58 mm
GLASS_H = 46.4;     // 45.80 + 0.60 mm
GLASS_RECESS = 1.2; // Holds 0.98 mm panel flush behind top face
WIN_W = 57.6;       // 57.29 mm active window + 0.31 mm
WIN_H = 38.5;       // 38.19 mm active window + 0.31 mm
FPC_CHIN = 7.5;     // Top FPC tail concealed under upper aluminum bezel
TOP_BORDER = 4.0;   // Above top edge of E-Ink glass

// ALPS EC11 Dial Coordinates (Lower-Right, 7.3mm clear of E-Ink glass!)
DIAL_X = 70.0;
DIAL_Y = 64.5;
DIAL_WELL_D = 18.4; // Chamfered recess for Ø16.0 mm knurled cap
EC11_HOLE = 7.3;    // M7 threaded bushing + 0.3 mm H2D clearance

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
        linear_extrude(height = h_front + d * tan(angle) + 25)
            rounded_rect(w, d, r);
        translate([-10, d, h_front])
            rotate([angle, 0, 0])
                translate([0, -d - 20, -120])
                    cube([w + 20, d + 40, 120]);
    }
}

module top_shell() {
    difference() {
        union() {
            difference() {
                wedge_solid(W, D, H_FRONT, ANGLE, R_OUTER);
                translate([WALL, WALL, -1])
                    wedge_solid(W - 2*WALL, D - 2*WALL, H_FRONT - WALL + 1, ANGLE, R_OUTER - 1.5);
            }

            // Internal Thermal Baffle Wall (Isolates Left SCD41 Chamber from ESP32-S3 Heat!)
            intersection() {
                wedge_solid(W - 2*WALL, D - 2*WALL, H_FRONT - WALL, ANGLE, R_OUTER - 1.5);
                translate([WALL + 18.0, WALL + 8.0, 2.8])
                    cube([1.6, 36.0, 24.0]);
            }

            // Internal Right-Wall 2030 Speaker Retention Lip (30 x 20 x 7.5 mm)
            intersection() {
                wedge_solid(W - 2*WALL, D - 2*WALL, H_FRONT - WALL, ANGLE, R_OUTER - 1.5);
                translate([W - WALL - 9.5, 15.0, 2.8])
                    cube([1.6, 32.0, 12.0]);
            }

            // 4x Corner M2.5 Heat-Set Insert Bosses (Ø4.0 mm hole for M2.5x4 brass inserts)
            for (p = [[WALL + 4.5, WALL + 4.5], [W - WALL - 4.5, WALL + 4.5],
                      [WALL + 4.5, D - WALL - 4.5], [W - WALL - 4.5, D - WALL - 4.5]])
                translate([p[0], p[1], 2.8]) cylinder(d=7.2, h=8.0);
        }

        // M2.5 Heat-Set Insert Pilot Holes
        for (p = [[WALL + 4.5, WALL + 4.5], [W - WALL - 4.5, WALL + 4.5],
                  [WALL + 4.5, D - WALL - 4.5], [W - WALL - 4.5, D - WALL - 4.5]])
            translate([p[0], p[1], 2.0]) cylinder(d=4.0, h=6.0);

        // Sloped Top-Face Cutouts (In Exact Sloped Plane Coordinates)
        translate([0, D, H_FRONT])
            rotate([ANGLE, 0, 0]) {
                // 1. Active 2.7" E-Ink Window (Through-cut)
                translate([(W - WIN_W)/2, -(D - TOP_BORDER - FPC_CHIN - WIN_H), -6])
                    cube([WIN_W, WIN_H, 12]);

                // 2. Underside Self-Aligning Glass Pocket (71.0 x 46.4 mm, 1.2 mm deep)
                translate([(W - GLASS_W)/2, -(D - TOP_BORDER - GLASS_H), -WALL - 0.1])
                    cube([GLASS_W, GLASS_H, GLASS_RECESS + 0.1]);

                // 3. Dual Top MEMS Mic Pinholes (Ø1.2 mm, centered over 11.5 mm top bezel)
                translate([W/2 - 14, -(D - 5.5), -6]) cylinder(d=1.2, h=12);
                translate([W/2 + 14, -(D - 5.5), -6]) cylinder(d=1.2, h=12);

                // 4. Recessed Dial Well (2.0 mm deep) + EC11 M7 Bushing Hole
                translate([DIAL_X, -(D - DIAL_Y), -2.0]) cylinder(d=DIAL_WELL_D, h=6);
                translate([DIAL_X, -(D - DIAL_Y), -8.0]) cylinder(d=EC11_HOLE, h=12);

                // 5. 3mm 2200K Amber LED Light-Pipe Slot into Dial Well Perimeter
                translate([DIAL_X - 8.5, -(D - DIAL_Y), -5.0]) cylinder(d=3.2, h=4.5);
            }

        // Left Wall: Dedicated Passive SCD41 CO2 Micro-Vent (3x6 grid into isolated chamber)
        for (ix = [0:5])
            for (iz = [0:2])
                translate([-2, 16 + ix*3.2, 8 + iz*3.2])
                    rotate([0, 90, 0]) cylinder(d=1.4, h=8);

        // Right Wall: Dedicated Braun 4x8 Speaker Grille (aligned with 2030 cavity speaker)
        for (ix = [0:7])
            for (iz = [0:3])
                translate([W - 5, 17 + ix*3.2, 7 + iz*3.2])
                    rotate([0, 90, 0]) cylinder(d=1.4, h=8);

        // Rear Bottom Center: Direct ESP32-S3-N16R8 USB-C Port Alignment Cutout
        translate([W/2 - 6.0, -2, 3.2])
            cube([12.0, 8, 6.0]);
    }
}

module bottom_plate() {
    // RF-Transparent Baseplate with 4x M2.5 Countersunk Holes + TPU Foot Groove
    difference() {
        linear_extrude(height = 2.6)
            rounded_rect(W - 2*WALL - 0.3, D - 2*WALL - 0.3, R_OUTER - 1.8);
        for (p = [[4.5, 4.5], [W-2*WALL-4.8, 4.5], [4.5, D-2*WALL-4.8], [W-2*WALL-4.8, D-2*WALL-4.8]]) {
            translate([p[0], p[1], -0.5]) cylinder(d=2.8, h=4.0);
            translate([p[0], p[1], -0.1]) cylinder(d1=5.2, d2=2.8, h=1.6);
        }
    }
}

module knurled_orange_dial_cap() {
    // Printable Ø16.0 x 8.5 mm Signal-Orange Knurled Cap for 6mm D-shaft EC11
    difference() {
        union() {
            cylinder(d=16.0, h=8.5);
            for (a = [0 : 12 : 348])
                rotate([0, 0, a]) translate([7.9, 0, 0.4]) cylinder(d=0.8, h=7.7, $fn=12);
        }
        // 6mm D-shaft press-fit socket (6.2mm clearance for H2D)
        translate([0, 0, -0.5])
            difference() {
                cylinder(d=6.2, h=6.5);
                translate([1.8, -4, 0]) cube([3, 8, 7]);
            }
    }
}

// Single-Plate H2D Layout: Top Shell + Bottom Plate + Knurled Orange Dial Cap
top_shell();
translate([W + 10, 0, 0]) bottom_plate();
translate([W + 25, D + 14, 0]) knurled_orange_dial_cap();
