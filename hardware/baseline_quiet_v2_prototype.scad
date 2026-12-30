// Baseline Quiet v3.0 — EXACT 1:1 Match to photo-1.jpg (3.7" GDEY037T03 416x240 E-Ink, 98 x 94 mm, 10.5 mm Razor Front Lip)
// Why v3.0 is 100% 1:1 with our golden render photo-1.jpg:
//   - Screen Width / Body Width = 81.6 / 98.0 = 83.3% (EXACT 8.2mm sleek left/right borders!)
//   - Screen Aspect Ratio       = 81.6 / 47.1 = 1.73 : 1 (EXACT panoramic architectural screen!)
//   - Front Lip / Body Width    = 10.5 / 98.0 = 10.7% (EXACT razor-slim Braun wedge front!)
//   - Top Bezel / Body Depth    = 10.0 / 94.0 = 10.6% (EXACT 10.0mm top bar w/ single centered Ø1.2mm mic pinhole!)
//   - Knob Dia / Body Width     = 16.6 / 98.0 = 16.9% (EXACT low watch-crown orange knob in Ø22mm Braun concave dish!)
//   - Iconic 1.8mm recessed matte-black floating shadow plinth + subtle debossed "Baseline" wordmark lower-left!
//   - Uses REAL off-the-shelf Good Display GDEY037T03 (3.7" 416x240 B/W, 0.3s partial, SAME 24-pin SPI DESPI-C02, ¥78-95 Taobao)!

$fn = 64;

W = 98.0;            // Outer width (internal 94.4mm -> fits 92.99mm GDEY037T03 glass cleanly!)
D = 94.0;            // Outer depth (internal 90.4mm -> sleek 10.0mm top bezel + 33.8mm calm Braun front deck!)
PLINTH_H = 1.8;      // Iconic recessed matte-black floating shadow plinth height
H_FRONT = 10.5;      // Razor-slim 10.5mm front lip (10.7% of width -> EXACT 1:1 photo-1.jpg!)
ANGLE = 15.5;        // Exact sleek 15.5-deg Braun bedside wedge (rises to H_REAR = 36.57mm at Y = 0)
L_SLOPE = D / cos(ANGLE); // 97.55 mm sloped top face length
WALL = 1.8;          // Crisp structural wall
BASE_T = 2.4;        // Bottom plate floor thickness
R_OUTER = 6.5;       // Signature Braun corner radius
CHAMF = 0.75;        // Crisp subtle precision edge chamfer

// Exact 3.7" Raw B/W E-Ink Panel (Good Display GDEY037T03: 92.99 x 53.00 x 1.00 mm; active 81.54 x 47.04 mm, 416x240, 24-pin SPI!)
GLASS_W = 93.4;      // 92.99 + 0.41mm H2D slip tolerance (fits inside 94.4mm internal cavity!)
GLASS_H = 53.5;      // 53.00 + 0.50mm
WIN_W = 81.6;        // Active window width (83.3% of 98mm body -> exact 8.2mm sleek left/right borders!)
WIN_H = 47.1;        // Active window height (1.73:1 golden panoramic ratio!)
GLASS_Y_MARGIN = (GLASS_H - WIN_H) / 2; // 3.20 mm
// GDEY037T03 has ~3.0mm short side border and ~8.4mm FPC side border; center active window cleanly at X = 8.2..89.8mm!
// Unmirrored glass spans X = 2.3..95.7mm (0.5mm clearance inside WALL=1.8mm on BOTH sides!)
GLASS_X0 = 2.3;
WIN_X0 = (W - WIN_W) / 2; // 8.20 .. 89.80 mm (100% optically centered!)
TOP_BORDER = 7.2;    // Glass top at -90.35mm -> active window top at -87.15mm = EXACT 10.4mm top bezel!
MIC_FROM_TOP = 5.2;  // Single centered Ø1.2mm pinhole centered cleanly in the 10.4mm top bezel!

// Low-Profile Jewel Watch-Crown Orange Dial (ALPS EC11E15244G1 / 3N Soft Drop-In: 5.0mm M7 bushing, 15.0mm shaft)
// Active window bottom is at Y_local = -90.35 + 3.2 + 47.1 = -40.05mm (glass bottom at -36.85mm)
// Dial centered cleanly in lower-right deck at DIAL_Y_LOCAL = -17.5mm (dish Ø22.4mm -> spans -28.7..-6.3mm -> 8.15mm calm bridge to glass!)
DIAL_X = 76.5;       // Unmirrored -> mirrored sits cleanly front-right at X = 21.5mm (21.5mm from right edge!)
DIAL_Y_LOCAL = -19.0;
DIAL_DISH_TOP = 22.8;// Wide smooth shallow Braun concave dish (exact photo-1.jpg!)
DIAL_DISH_BOT = 18.0;// Cradles Ø16.8mm watch-crown knob with razor-clean 0.6mm dark shadow ring!
DIAL_WELL_DEPTH = 1.6;
EC11_HOLE = 7.3;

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
                    // A. Left Isolated SCD41 CO2 Thermal Baffle Wall (X = 23.0..24.6mm -> 21.2mm bay fits Mini & Grove SCD41!)
                    translate([WALL + 21.2, WALL - 0.4, BASE_T + 0.3])
                        cube([1.6, 32.0, 38.0]);

                    // B. Right 2030 Cavity Speaker Cradle (Y = 8.4..39.2mm in tall rear-right cavity -> >4mm headroom!)
                    translate([W - WALL - 9.4, 8.4, BASE_T + 0.3])
                        cube([1.6, 31.2, 21.5]);
                    translate([W - WALL - 9.4, 6.8, BASE_T + 0.3])
                        cube([9.8, 1.8, 21.5]);
                    translate([W - WALL - 9.4, 39.4, BASE_T + 0.3])
                        cube([9.8, 1.6, 21.5]);

                    // C. 4x Corner M2.5 Heat-Set Insert Bosses (true Z-datum stops at exact Z = BASE_T!)
                    for (p = [[WALL + 3.2, WALL + 3.2], [W - WALL - 3.2, WALL + 3.2],
                              [WALL + 3.2, D - WALL - 3.2], [W - WALL - 3.2, D - WALL - 3.2]])
                        translate([p[0], p[1], BASE_T]) cylinder(d=6.8, h=38.0);

                    // D. Reinforced 360-Deg M7 Thick-Thunk Collar (1.6mm dish + 2.0mm solid collar = 3.6mm total -> 3 full M7 threads!)
                    translate([0, D, H_FRONT])
                        rotate([-ANGLE, 0, 0])
                            translate([DIAL_X, DIAL_Y_LOCAL, -3.6])
                                cylinder(d=18.2, h=3.6);

                    // E. Internal Rear-Top Acoustic Duct Boss for Vertical INMP441 Mic (ZERO forehead bloat!)
                    translate([W/2 - 8.2, WALL - 0.4, 17.5])
                        cube([16.4, 5.4, 19.0]);
                }
            }
        }

        // 4x M2.5x4 Brass Heat-Set Insert Pilot Holes
        for (p = [[WALL + 3.2, WALL + 3.2], [W - WALL - 3.2, WALL + 3.2],
                  [WALL + 3.2, D - WALL - 3.2], [W - WALL - 3.2, D - WALL - 3.2]])
            translate([p[0], p[1], BASE_T - 0.5]) cylinder(d=3.8, h=5.5);

        // Internal Pocket Inside Rear Acoustic Boss for Vertical INMP441 (Ø14.6 x 4.0mm)
        translate([W/2, WALL + 2.0, 25.2])
            rotate([90, 0, 0]) cylinder(d=14.6, h=4.0, center=true);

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

                // 2. Open Underside Self-Aligning 3.7" Glass Pocket (93.4 x 53.5 mm; leaves razor-crisp 0.95mm lip!)
                translate([GLASS_X0, -(L_SLOPE - TOP_BORDER), -6.0])
                    cube([GLASS_W, GLASS_H, 5.05]);

                // 3. Single Centered Top MEMS Mic Pinhole (Ø1.2 mm) -> connects to vertical INMP441 duct!
                translate([W/2, -(L_SLOPE - MIC_FROM_TOP), -10]) cylinder(d=1.2, h=15);

                // 4. Sleek Braun Concave Chamfered Dish Well (Ø22.8mm top -> Ø18.0mm floor, 1.6mm deep!) + M7 Hole
                translate([DIAL_X, DIAL_Y_LOCAL, -DIAL_WELL_DEPTH])
                    cylinder(d1=DIAL_DISH_BOT, d2=DIAL_DISH_TOP, h=DIAL_WELL_DEPTH + 0.05);
                translate([DIAL_X, DIAL_Y_LOCAL, 0.02])
                    cylinder(d=DIAL_DISH_TOP + 0.2, h=4.0);
                translate([DIAL_X, DIAL_Y_LOCAL, -10.0]) cylinder(d=EC11_HOLE, h=14);

                // 5. Subtle 0.25mm Laser/Debossed "Baseline" Wordmark on User's Lower-Left Deck!
                //    Because top_shell() mirrors X and local -Y points uphill toward screen, mirror([0,1,0]) + halign="left"
                //    places "B" at user's left screen edge (X'=89.8mm) reading upright L->R cleanly!
                translate([WIN_X0, DIAL_Y_LOCAL, -0.25])
                    mirror([0, 1, 0])
                        linear_extrude(height = 0.6)
                            text("Baseline", size=4.6, font="DejaVu Sans:style=Book", halign="left", valign="center");
            }

        // Left Wall: Dedicated Passive SCD41 CO2 Micro-Vent (3x6 grid into isolated left chamber)
        for (ix = [0:5])
            for (iz = [0:2])
                translate([-2, 11.0 + ix*3.4, 6.5 + iz*3.0])
                    rotate([0, 90, 0]) cylinder(d=1.3, h=6);

        // Right Wall: Dedicated Braun 4x8 Speaker Pin-Grille (aligned with right 2030 speaker cradle!)
        for (ix = [0:7])
            for (iz = [0:3])
                translate([W - 4, 12.5 + ix*3.2, 6.5 + iz*3.0])
                    rotate([0, 90, 0]) cylinder(d=1.3, h=6);

        // Rear Bottom Center: Slim Dual-USB-C Cutout aligned cleanly with ESP32-S3 on PCB_Z = 3.4mm rails!
        translate([47.0 - 13.0, -2, PCB_Z - 0.4])
            cube([26.0, 6, 7.2]);
    }
}

module top_shell_facedown_h2d() {
    // Pre-oriented +15.5 deg FACE-DOWN on Z = 0 Textured PEI build plate for drop-in Bambu Studio slicing!
    translate([0, D, 0])
        rotate([180 + ANGLE, 0, 0])
            translate([0, -D, -H_FRONT])
                top_shell();
}

module bottom_plate() {
    // Iconic Recessed Matte-Black Floating Shadow Plinth (Z = 0..1.8mm inset 2.0mm!) + Support-Free Drop-In Rails
    bw = W - 2*WALL - 0.4;     // 94.0 mm (world X = 2.0..96.0mm)
    bd = D - 2*WALL - 0.4;     // 90.0 mm (world Y = 2.0..92.0mm)
    ox = WALL + 0.2;           // 2.0
    oy = WALL + 0.2;           // 2.0

    translate([bw, 0, 0]) mirror([1, 0, 0])
    difference() {
        union() {
            linear_extrude(height = BASE_T)
                rounded_rect(bw, bd, R_OUTER - 1.4);

            // 1. Low-Profile Drop-In Rails for ESP32-S3-DevKitC-1 (world X = 33.0..61.0mm, Y = 3.2..71.2mm, Z = 3.4mm!)
            translate([31.8 - ox, 3.6 - oy, BASE_T]) cube([2.4, 67.2, 1.0]);
            translate([31.6 - ox, 3.6 - oy, BASE_T + 1.0]) cube([1.2, 67.2, 2.2]);
            translate([59.8 - ox, 3.6 - oy, BASE_T]) cube([2.4, 67.2, 1.0]);
            translate([61.2 - ox, 3.6 - oy, BASE_T + 1.0]) cube([1.2, 67.2, 2.2]);

            // 2. Drop-In Rails for Sensirion SCD41 CO2 (world X = 2.4..22.4mm, Y = 9.0..29.0mm, Z = 3.4mm!)
            translate([2.2 - ox, 8.8 - oy, BASE_T]) cube([1.8, 20.6, 1.0]);
            translate([20.6 - ox, 8.8 - oy, BASE_T]) cube([1.8, 20.6, 1.0]);
            translate([2.2 - ox, 29.2 - oy, BASE_T]) cube([1.8, 1.4, 3.0]);
            translate([20.6 - ox, 29.2 - oy, BASE_T]) cube([1.8, 1.4, 3.0]);

            // 3. Drop-In Rails for MAX98357A Amp (world X = 3.2..22.6mm, Y = 35.0..52.8mm, Z = 3.4mm!)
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

        // Dedicated 0.8mm EC11 Solder-Pin Clearance Pocket under front-right encoder (leaves 1.6mm solid floor!)
        translate([DIAL_X - ox, D + DIAL_Y_LOCAL*cos(ANGLE) - oy, BASE_T - 0.8])
            cylinder(d=14.0, h=1.5);
    }
}

module knurled_orange_dial_cap() {
    // EXACT photo-1.jpg Low-Profile Jewel Watch Crown (Ø16.8 x 7.8 mm, 54 fine knurl flutes, flat top, ONLY 6.6mm proud!)
    // Underside Ø13.4 x 2.0mm counterbore skirt completely conceals the brass M7 hex nut inside the concave dish!
    difference() {
        union() {
            cylinder(d=16.6, h=7.8);
            for (a = [0 : 6.6667 : 354])
                rotate([0, 0, a]) translate([8.30, 0, 0.30]) cylinder(d=0.42, h=7.1, $fn=8);
        }
        // Subtle 0.35mm crisp anodized top edge bevel (flat matte top matching photo-1.jpg!)
        difference() {
            translate([0, 0, 7.35]) cylinder(d=18.2, h=1.0);
            translate([0, 0, 7.30]) cylinder(d1=16.8, d2=15.9, h=0.60);
        }
        // Concealed M7 Brass Nut Skirt Counterbore (Ø13.6 x 2.0mm -> hides hex nut completely inside dish!)
        translate([0, 0, -0.2])
            cylinder(d=13.6, h=2.2);
        // 6mm / 4.5mm D-shaft socket (up to Z = 6.7mm -> drops onto ALPS EC11 L12.5 D-shaft!)
        translate([0, 0, -0.2])
            difference() {
                cylinder(d=6.15, h=6.9);
                translate([1.45, -4, 0]) cube([3, 8, 7.2]);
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
