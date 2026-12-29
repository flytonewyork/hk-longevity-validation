// Baseline Quiet v2.0 — Weekend 3D-Printed Prototype Enclosure (15-Degree Wedge)
// Designed for off-the-shelf Shenzhen modules:
//   - Waveshare 2.7" B/W e-Paper (264x176, active 57.29 x 38.19 mm, outline 70.42 x 45.80 mm)
//   - ESP32-S3-N16R8 dev board + Sensirion SCD41 breakout (left vent) + MAX98357A + 2030 speaker (right grille)
//   - ALPS EC11 rotary encoder (lower-right, cleanly outside E-Ink glass)
// Print settings: 0.16mm layer height, matte silver/grey PLA or PETG, 4 perimeters, 20% gyroid infill, no supports needed if printed face-down.

$fn = 48;

W = 86.0;         // +2mm over CNC spec for easy hand-wired Dupont clearance
D = 76.0;         // +4mm depth for off-the-shelf breakout headers
H_FRONT = 15.0;   // Front wall height
ANGLE = 15.0;     // 15-degree ergonomic bedside slope
H_REAR = H_FRONT + D * tan(ANGLE); // ~35.36 mm
WALL = 2.4;       // Rigid 3D-print wall thickness
R_OUTER = 6.0;    // Outer corner radius

// Active 2.7" E-Ink Window (centered horizontally on sloped top plane)
WIN_W = 58.0;     // 57.29mm active + 0.7mm print tolerance
WIN_H = 38.8;     // 38.19mm active + 0.6mm print tolerance
TOP_MARGIN = 10.5;

// ALPS EC11 Encoder Hole (lower-right deck, >=5mm clear of glass & wall)
DIAL_X = 68.5;
DIAL_Y = 63.0;
DIAL_WELL_D = 18.0;
EC11_SHAFT_HOLE = 7.4; // M7 threaded bushing + 0.4mm print clearance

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
        linear_extrude(height = h_front + d * tan(angle) + 20)
            rounded_rect(w, d, r);
        // Clip top at exact 15-degree slope (front at Y=d, rear at Y=0)
        translate([-10, d, h_front])
            rotate([angle, 0, 0])
                translate([0, -d - 20, -100])
                    cube([w + 20, d + 40, 100]);
    }
}

module top_shell() {
    difference() {
        wedge_solid(W, D, H_FRONT, ANGLE, R_OUTER);

        // Hollow interior cavity
        translate([WALL, WALL, -1])
            wedge_solid(W - 2*WALL, D - 2*WALL, H_FRONT - WALL + 1, ANGLE, R_OUTER - 1.5);

        // Sloped top-face cutouts (in top-plane coordinates)
        translate([0, D, H_FRONT])
            rotate([ANGLE, 0, 0]) {
                // 1. Flush 2.7" E-Ink Active Window (Y measured from rear toward front)
                translate([(W - WIN_W)/2, -(D - TOP_MARGIN - WIN_H), -6])
                    cube([WIN_W, WIN_H, 12]);

                // 2. Dual Top MEMS Mic Pinholes (Ø1.2mm for 3D print clarity)
                translate([W/2 - 14, -(D - 5.2), -6]) cylinder(d=1.2, h=12);
                translate([W/2 + 14, -(D - 5.2), -6]) cylinder(d=1.2, h=12);

                // 3. Recessed Dial Well (2mm deep) + EC11 M7 Bushing Hole
                translate([DIAL_X, -(D - DIAL_Y), -2.0]) cylinder(d=DIAL_WELL_D, h=6);
                translate([DIAL_X, -(D - DIAL_Y), -8.0]) cylinder(d=EC11_SHAFT_HOLE, h=12);
            }

        // Left Wall: Dedicated Passive SCD41 CO2 Micro-Vent (3x6 grid)
        for (ix = [0:5])
            for (iz = [0:2])
                translate([-2, 18 + ix*3.2, 8 + iz*3.2])
                    rotate([0, 90, 0]) cylinder(d=1.4, h=8);

        // Right Wall: Dedicated Braun 4x8 Speaker Grille (Opposite SCD41!)
        for (ix = [0:7])
            for (iz = [0:3])
                translate([W - 5, 16 + ix*3.2, 7 + iz*3.2])
                    rotate([0, 90, 0]) cylinder(d=1.4, h=8);

        // Rear Bottom Center: Recessed USB-C Cutout (11.5 x 5.5 mm)
        translate([W/2 - 5.75, -2, 3.0])
            cube([11.5, 8, 5.5]);
    }
}

module bottom_plate() {
    // Snap-fit / M2.5 screw-on RF-transparent baseplate (print separately at Y = -90)
    difference() {
        linear_extrude(height = 2.6)
            rounded_rect(W - 2*WALL - 0.5, D - 2*WALL - 0.5, R_OUTER - 1.8);
        // 4x M2.5 countersunk corner screw holes
        for (pos = [[6,6], [W-2*WALL-6.5,6], [6,D-2*WALL-6.5], [W-2*WALL-6.5,D-2*WALL-6.5]])
            translate([pos[0], pos[1], -1]) cylinder(d=2.8, h=5);
    }
}

// Render Top Wedge Shell + Separate Bottom Plate side-by-side for single-bed print
top_shell();
translate([W + 12, 0, 0]) bottom_plate();
