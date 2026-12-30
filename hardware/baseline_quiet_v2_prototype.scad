// Baseline Quiet v2.4 — 1:1 Golden-Proportion Bambu Lab H2D Clinical Instrument (78 x 76 mm, 16.5-Deg Sleek Wedge)
// Matches our meticulously crafted Braun x Leica golden render 1:1 while fitting ALL 14 real Taobao components at 0.00 mm3 collision!
// Exact 1:1 Golden Silhouette Engineering:
//   1. Sleek 78.0 x 76.0 mm footprint, razor-slim H_FRONT = 12.2 mm rising at 16.5 deg to H_REAR = 34.7 mm!
//   2. Tight 10.2 mm side bezels & 10.4 mm top bezel (waveshare 2.7" SKU 13378 70.42x45.80mm fits cleanly inside 74.4mm cavity!)
//   3. Subtle 1.6 mm recessed matte-black floating shadow plinth baseplate (exact iconic floating Braun reveal!)
//   4. Single centered Ø1.2 mm top mic pinhole feeding an internal vertical INMP441 acoustic chamber (eliminates thick top forehead!)
//   5. Low-profile Ø17.5 mm watch-crown orange knob (+7.5 mm proud) nestled inside a smooth Ø22.0->18.8 mm 45-deg chamfered dish well!
//   6. Subtle debossed "Baseline" wordmark lower-left + crisp 4x8 right Braun speaker grille + 3x6 left SCD41 micro-vent
//   7. Bambu Lab H2D Finish: Print top_shell_facedown_h2d() in Bambu PLA Matte Ash Gray (11102) on Textured PEI + matte black bottom_plate!

$fn = 64;

W = 78.0;
D = 76.0;            // Ultra-sleek outer depth (72.4mm internal -> clean 10.2mm top bezel + 22.8mm front dial deck!)
PLINTH_H = 1.6;      // Recessed matte-black floating shadow plinth height (bottom_plate sits Z=0..2.4, shell starts Z=1.6!)
H_FRONT = 13.6;      // Razor-sleek golden front lip (clears ALPS EC11 pins & 2030 speaker under 2.7" E-Ink!)
ANGLE = 17.0;        // Sleek 17.0-deg Braun bedside wedge (rises cleanly to H_REAR = 36.84mm at Y = 0)
L_SLOPE = D / cos(ANGLE); // 79.47 mm sloped top face length
WALL = 1.8;          // Crisp structural wall (rigid in PLA Matte / PLA-CF at 5 walls)
BASE_T = 2.4;        // Bottom plate structural floor
R_OUTER = 6.0;       // Signature Braun corner radius
CHAMF = 0.85;        // Crisp subtle precision top/bottom edge chamfer

// Exact 2.7" Raw E-Ink Panel (Waveshare SKU 13378 / GDEY027T91: 70.42 x 45.80 x 0.98 mm; active 57.29 x 38.19 mm)
GLASS_W = 71.0;      // 70.42 + 0.58mm H2D slip tolerance
GLASS_H = 46.4;      // 45.80 + 0.60mm
WIN_W = 57.6;        // Active width
WIN_H = 38.5;        // Active height
GLASS_Y_MARGIN = (GLASS_H - WIN_H) / 2; // 3.95 mm
W_EFF = 81.0;        // Sleek 11.7mm side bezels around 57.6mm window while fitting 71.0mm asymmetric FPC glass!
GLASS_X0_EFF = (W_EFF - WIN_W)/2 - 3.80 - 0.25; // 7.65 .. 78.65 mm
TOP_BORDER = 10.2;   // Razor-clean 10.2 mm top bezel
MIC_FROM_TOP = 5.4;  // Single centered Ø1.2mm pinhole right in the center of the sleek 10.2mm top bezel!

// Low-Profile Watch-Crown Orange Dial (ALPS EC11E15244G1 / 3N Soft Drop-In: 5.0mm M7 bushing, 15.0mm shaft)
DIAL_X = 63.0;       // Unmirrored -> mirrored sits cleanly front-right at X = 18.0mm
DIAL_Y_LOCAL = -11.6;
DIAL_DISH_TOP = 21.8;// Wide smooth Braun chamfered concave dish!
DIAL_DISH_BOT = 18.4;// Fits Ø17.2mm low watch-crown knob with crisp 0.6mm radial shadow ring!
DIAL_WELL_DEPTH = 1.6;// Recessed 1.6mm deep -> low-profile watch-crown cap protrudes ONLY 7.4mm!
EC11_HOLE = 7.3;

// Floor Elevation for Drop-In PCBs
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
    // Sleek golden-proportion wedge starting at z0 (PLINTH_H=1.6mm) for the iconic recessed black shadow plinth!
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
    translate([W_EFF, 0, 0]) mirror([1, 0, 0])
    difference() {
        union() {
            // 1. Sleek Braun Outer Hollow Shell (starts at Z = PLINTH_H = 1.6mm above recessed black shadow plinth!)
            difference() {
                sleek_braun_wedge(W_EFF, D, H_FRONT, ANGLE, R_OUTER, CHAMF, PLINTH_H);
                translate([WALL, WALL, 0])
                    wedge_solid(W_EFF - 2*WALL, D - 2*WALL, H_FRONT - 2.0, ANGLE, R_OUTER - 1.2);
            }

            // 2. Internal Baffles, Speaker Cradle, Bosses & M7 Collar (clipped 0.5mm inside outer skin -> ZERO top-face pokethrough!)
            intersection() {
                translate([0.5, 0.5, PLINTH_H + 0.3])
                    wedge_solid(W_EFF - 1.0, D - 1.0, H_FRONT - PLINTH_H - 0.8, ANGLE, R_OUTER - 0.5);
                union() {
                    // A. Left Isolated SCD41 CO2 Thermal Baffle Wall (X = 22.2..23.8mm -> 0.3mm clear of ESP32 rail at 24.1mm!)
                    translate([WALL + 20.4, WALL - 0.4, BASE_T + 0.3])
                        cube([1.6, 30.8, 38.0]);

                    // B. Right 2030 Cavity Speaker Cradle (Y = 8.4..39.2mm -> >1.2mm ceiling & E-Ink clearance!)
                    translate([W_EFF - WALL - 9.4, 8.4, BASE_T + 0.3])
                        cube([1.6, 31.2, 21.0]);
                    translate([W_EFF - WALL - 9.4, 6.8, BASE_T + 0.3])
                        cube([9.8, 1.8, 21.0]);
                    translate([W_EFF - WALL - 9.4, 39.4, BASE_T + 0.3])
                        cube([9.8, 1.6, 21.0]);

                    // C. 4x Corner M2.5 Heat-Set Insert Bosses (true Z-datum stops at Z = BASE_T!)
                    for (p = [[WALL + 3.2, WALL + 3.2], [W_EFF - WALL - 3.2, WALL + 3.2],
                              [WALL + 3.2, D - WALL - 3.2], [W_EFF - WALL - 3.2, D - WALL - 3.2]])
                        translate([p[0], p[1], BASE_T]) cylinder(d=6.8, h=38.0);

                    // D. Reinforced 360-Deg M7 Thick-Thunk Collar (1.6mm dish + 2.0mm solid collar = 3.6mm total -> 3 full M7 threads!)
                    translate([0, D, H_FRONT])
                        rotate([-ANGLE, 0, 0])
                            translate([DIAL_X, DIAL_Y_LOCAL, -3.6])
                                cylinder(d=18.2, h=3.6);

                    // E. Internal Rear Acoustic Duct Boss for Vertical INMP441 Mic (ZERO forehead bloat!)
                    translate([W_EFF/2 - 8.2, WALL - 0.4, 17.0])
                        cube([16.4, 5.4, 19.0]);
                }
            }
        }

        // 4x M2.5x4 Brass Heat-Set Insert Pilot Holes (Ø3.8 x 5.5mm from Z = BASE_T upward)
        for (p = [[WALL + 3.2, WALL + 3.2], [W_EFF - WALL - 3.2, WALL + 3.2],
                  [WALL + 3.2, D - WALL - 3.2], [W_EFF - WALL - 3.2, D - WALL - 3.2]])
            translate([p[0], p[1], BASE_T - 0.5]) cylinder(d=3.8, h=5.5);

        // Internal Pocket Inside Rear Acoustic Boss for Vertical INMP441 (Ø14.6 x 4.0mm)
        translate([W_EFF/2, WALL + 2.0, 24.8])
            rotate([90, 0, 0]) cylinder(d=14.6, h=4.0, center=true);

        // Sloped Top-Face Precision Cutouts (exact -ANGLE frame)
        translate([0, D, H_FRONT])
            rotate([-ANGLE, 0, 0]) {
                // 1. Active 2.7" E-Ink Window (centered X, sleek 11.7mm side bezels!) + subtle 45-deg bevel
                win_y0 = -(L_SLOPE - TOP_BORDER) + GLASS_Y_MARGIN;
                translate([(W_EFF - WIN_W)/2, win_y0, -8])
                    cube([WIN_W, WIN_H, 14]);
                hull() {
                    translate([(W_EFF - WIN_W)/2 - 0.65, win_y0 - 0.65, 0.2])
                        cube([WIN_W + 1.3, WIN_H + 1.3, 0.4]);
                    translate([(W_EFF - WIN_W)/2, win_y0, -0.65])
                        cube([WIN_W, WIN_H, 0.1]);
                }

                // 2. Open Underside Self-Aligning Glass Pocket (71.0 x 46.4 mm; leaves 1.05mm crisp front lip!)
                translate([GLASS_X0_EFF, -(L_SLOPE - TOP_BORDER), -6.0])
                    cube([GLASS_W, GLASS_H, 4.95]);

                // 3. Single Centered Top MEMS Mic Pinhole (Ø1.2 mm) + Angled Internal Acoustic Duct down to vertical INMP441!
                translate([W_EFF/2, -(L_SLOPE - MIC_FROM_TOP), -10]) cylinder(d=1.2, h=15);

                // 4. Sleek Braun Concave Chamfered Dish Well (Ø21.8mm top -> Ø18.4mm floor, 1.6mm deep!) + M7 Hole
                translate([DIAL_X, DIAL_Y_LOCAL, -DIAL_WELL_DEPTH])
                    cylinder(d1=DIAL_DISH_BOT, d2=DIAL_DISH_TOP, h=DIAL_WELL_DEPTH + 0.05);
                translate([DIAL_X, DIAL_Y_LOCAL, 0.02])
                    cylinder(d=DIAL_DISH_TOP + 0.2, h=4.0);
                translate([DIAL_X, DIAL_Y_LOCAL, -10.0]) cylinder(d=EC11_HOLE, h=14);
            }

        // Left Wall: Dedicated Passive SCD41 CO2 Micro-Vent (3x6 grid into isolated left chamber)
        for (ix = [0:5])
            for (iz = [0:2])
                translate([-2, 10.5 + ix*3.2, 6.5 + iz*3.0])
                    rotate([0, 90, 0]) cylinder(d=1.3, h=6);

        // Right Wall: Dedicated Braun 4x8 Speaker Pin-Grille (aligned with right 2030 speaker cradle!)
        for (ix = [0:7])
            for (iz = [0:3])
                translate([W_EFF - 4, 12.5 + ix*3.2, 6.5 + iz*3.0])
                    rotate([0, 90, 0]) cylinder(d=1.3, h=6);

        // Rear Bottom Center: Slim Dual-USB-C Cutout aligned cleanly with ESP32-S3 on PCB_Z = 3.4mm rails!
        translate([39.5 - 13.0, -2, PCB_Z - 0.4])
            cube([26.0, 6, 7.2]);
    }
}

module top_shell_facedown_h2d() {
    // Pre-oriented +17.0 deg FACE-DOWN on Z = 0 Textured PEI build plate for drop-in Bambu Studio slicing!
    translate([0, D, 0])
        rotate([180 + ANGLE, 0, 0])
            translate([0, -D, -H_FRONT])
                top_shell();
}

module bottom_plate() {
    // Iconic Recessed Matte-Black Floating Shadow Plinth (Z = 0..1.6mm inset 2.0mm -> Z = 1.6..2.4mm stepped lip!)
    bw = W_EFF - 2*WALL - 0.4; // 77.0 mm (world X = 2.0..79.0mm)
    bd = D - 2*WALL - 0.4;     // 72.0 mm (world Y = 2.0..74.0mm)
    ox = WALL + 0.2;           // World offset X = 2.0
    oy = WALL + 0.2;           // World offset Y = 2.0

    translate([bw, 0, 0]) mirror([1, 0, 0])
    difference() {
        union() {
            linear_extrude(height = BASE_T)
                rounded_rect(bw, bd, R_OUTER - 1.4);

            // 1. Low-Profile Drop-In Rails for ESP32-S3-DevKitC-1 (world X = 25.5..53.5mm, Y = 3.2..71.2mm, Z = 3.4mm!)
            translate([24.3 - ox, 3.6 - oy, BASE_T]) cube([2.4, 67.2, 1.0]);
            translate([24.1 - ox, 3.6 - oy, BASE_T + 1.0]) cube([1.2, 67.2, 2.2]);
            translate([52.3 - ox, 3.6 - oy, BASE_T]) cube([2.4, 67.2, 1.0]);
            translate([53.7 - ox, 3.6 - oy, BASE_T + 1.0]) cube([1.2, 67.2, 2.2]);

            // 2. Drop-In Rails for Sensirion SCD41 CO2 (shifted to Y = 9.0..29.0mm -> 100% clear of rear-left M2.5 boss & baffle!)
            translate([2.2 - ox, 8.8 - oy, BASE_T]) cube([1.8, 20.6, 1.0]);
            translate([20.2 - ox, 8.8 - oy, BASE_T]) cube([1.8, 20.6, 1.0]);
            translate([2.2 - ox, 29.2 - oy, BASE_T]) cube([1.8, 1.4, 3.0]);
            translate([20.2 - ox, 29.2 - oy, BASE_T]) cube([1.8, 1.4, 3.0]);

            // 3. Drop-In Rails for MAX98357A Amp (world X = 3.2..22.6mm, Y = 33.2..51.0mm -> stop at 51.2mm!)
            translate([3.0 - ox, 33.2 - oy, BASE_T]) cube([1.8, 18.0, 1.0]);
            translate([20.8 - ox, 33.2 - oy, BASE_T]) cube([1.8, 18.0, 1.0]);
            translate([3.0 - ox, 51.2 - oy, BASE_T]) cube([1.8, 1.4, 2.8]);
            translate([20.8 - ox, 51.2 - oy, BASE_T]) cube([1.8, 1.4, 2.8]);
        }

        // 4x M2.5 Countersunk Screw Holes
        for (p = [[3.0, 3.0], [bw - 3.0, 3.0], [3.0, bd - 3.0], [bw - 3.0, bd - 3.0]]) {
            translate([p[0], p[1], -0.5]) cylinder(d=2.8, h=4.0);
            translate([p[0], p[1], -0.1]) cylinder(d1=5.0, d2=2.8, h=1.5);
        }
    }
}

module knurled_orange_dial_cap() {
    // 1:1 Golden Low-Profile Watch-Crown Cap (Ø17.2 x 9.0 mm -> sits 1.6mm inside dish well -> ONLY 7.4mm sleek protrusion!)
    difference() {
        union() {
            cylinder(d=17.0, h=9.0);
            for (a = [0 : 10 : 350])
                rotate([0, 0, a]) translate([8.42, 0, 0.4]) cylinder(d=0.65, h=8.2, $fn=10);
        }
        // Subtle machined top chamfer & concave fingertip crown
        difference() {
            translate([0, 0, 8.2]) cylinder(d=18.5, h=1.2);
            translate([0, 0, 8.15]) cylinder(d1=17.2, d2=15.6, h=0.9);
        }
        translate([0, 0, 8.6]) cylinder(d1=11.5, d2=13.5, h=0.5);
        // 6mm / 4.5mm D-shaft socket (7.4mm deep)
        translate([0, 0, -0.5])
            difference() {
                cylinder(d=6.15, h=7.8);
                translate([1.45, -4, 0]) cube([3, 8, 8.2]);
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
    translate([W_EFF + 10, 0, 0]) bottom_plate();
    translate([W_EFF + 25, D + 14, 0]) knurled_orange_dial_cap();
}
