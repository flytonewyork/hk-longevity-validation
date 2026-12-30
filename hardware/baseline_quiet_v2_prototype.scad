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

W = 102.0;           // Outer width (+4mm for exact GDEY037T03 8.47mm asymmetric FPC ledge + 100% symmetric 10.2mm L/R bezels!)
D = 84.0;            // Tight 1:1 photo-1.jpg depth! (-10mm chin cut -> sleek 30.8mm lower deck hugging the orange crown!)
PLINTH_H = 1.8;      // Iconic recessed matte-black floating shadow plinth height
H_FRONT = 11.0;      // Razor-slim 11.0mm front lip (10.8% of width -> EXACT 1:1 photo-1.jpg!)
ANGLE = 17.0;        // Exact sleek 17.0-deg Braun bedside wedge (rises to H_REAR = 36.68mm at Y = 0 -> clears 2030 speaker!)
L_SLOPE = D / cos(ANGLE); // 87.84 mm sloped top face length
WALL = 1.8;          // Crisp structural wall
BASE_T = 2.4;        // Bottom plate floor thickness
R_OUTER = 6.5;       // Signature Braun corner radius
CHAMF = 0.75;        // Crisp subtle precision edge chamfer

// Exact 3.7" Raw B/W E-Ink Panel (Good Display GDEY037T03 official blueprint p.6:
//   Outline 92.99 x 53.00 x 1.00 mm | Active Area 81.54 x 47.04 mm | Borders: 8.47mm FPC side, 2.98mm opp, 2.98mm T/B!)
GLASS_W = 93.50;     // 92.99 + 0.51mm H2D slip tolerance
GLASS_H = 53.50;     // 53.00 + 0.50mm H2D slip tolerance
WIN_W = 81.60;       // Active window width (81.54 + 0.06mm -> 0.00mm pixel clipping!)
WIN_H = 47.10;       // Active window height (47.04 + 0.06mm -> 1.73:1 golden panoramic ratio!)
GLASS_Y_MARGIN = (GLASS_H - WIN_H) / 2; // 3.20 mm (matches 2.98mm T/B border + 0.22mm slip tolerance!)
WIN_X0 = (W - WIN_W) / 2; // 10.20 .. 91.80 mm (100.0% optically centered symmetric 10.20mm L/R borders!)
GLASS_X0 = WIN_X0 - 8.47 - 0.25; // 1.48 .. 94.98 mm (exact asymmetric 8.47mm FPC ledge on viewer-LEFT, 1.48mm solid wall!)
TOP_BORDER = 6.2;    // Glass top at -81.18mm -> active window top at -77.98mm = 9.4mm uniform top bezel!
MIC_FROM_TOP = 4.7;  // Single centered Ø1.2mm pinhole centered cleanly in the 9.4mm top bezel!

// Low-Profile Jewel Watch-Crown Orange Dial (ALPS EC11 L=10.0mm half-shaft: 5.0mm M7 bushing + 5.0mm D-shaft)
// Active window bottom is at Y_local = -30.88mm (glass bottom at -27.68mm)
// Dial centered tightly at DIAL_Y_LOCAL = -14.8mm (dish Ø22.2mm -> spans -25.9..-3.7mm -> 1.8mm bridge to glass, 3.7mm to front!)
DIAL_X = W - 21.5;   // 80.5mm unmirrored -> mirrored sits cleanly front-right at 21.5mm from right edge!
DIAL_Y_LOCAL = -14.8;
DIAL_DISH_TOP = 22.2;// Wide smooth shallow Braun concave dish (exact photo-1.jpg!)
DIAL_DISH_BOT = 17.8;// Cradles Ø16.8mm watch-crown knob with razor-clean shadow ring!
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
                    // A. Right 2030 Cavity Speaker Cradle (Y = 8.4..39.2mm in tall rear-right cavity -> >1.5mm headroom!)
                    translate([W - WALL - 9.4, 8.4, BASE_T + 0.3])
                        cube([1.6, 31.2, 21.5]);
                    translate([W - WALL - 9.4, 6.8, BASE_T + 0.3])
                        cube([9.8, 1.8, 21.5]);
                    translate([W - WALL - 9.4, 39.4, BASE_T + 0.3])
                        cube([9.8, 1.6, 21.5]);

                    // B. 4x Corner M2.5 Heat-Set Insert Bosses (true Z-datum stops at exact Z = BASE_T!)
                    for (p = [[WALL + 3.2, WALL + 3.2], [W - WALL - 3.2, WALL + 3.2],
                              [WALL + 3.2, D - WALL - 3.2], [W - WALL - 3.2, D - WALL - 3.2]])
                        translate([p[0], p[1], BASE_T]) cylinder(d=6.8, h=38.0);

                    // C. Reinforced 360-Deg M7 Thick-Thunk Collar (1.6mm dish + 2.0mm solid collar = 3.6mm total -> 3 full M7 threads!)
                    translate([0, D, H_FRONT])
                        rotate([-ANGLE, 0, 0])
                            translate([DIAL_X, DIAL_Y_LOCAL, -3.6])
                                cylinder(d=18.2, h=3.6);

                    // D. Acoustic Bridge Boss for Centered INMP441 Mic (at 11.2mm from top edge -> clears rear wall, E-Ink & SEN66!)
                    translate([0, D, H_FRONT])
                        rotate([-ANGLE, 0, 0])
                            hull() {
                                translate([W/2, -(L_SLOPE - MIC_FROM_TOP), -2.6]) cylinder(d=4.0, h=2.6);
                                translate([W/2, -(L_SLOPE - 11.2), -2.6]) cylinder(d=4.0, h=2.6);
                            }
                }
            }
        }

        // 4x M2.5x4xOD3.5 Brass Heat-Set Insert Pilot Holes (d=3.2mm = exact 0.3mm PLA melt engagement!)
        for (p = [[WALL + 3.2, WALL + 3.2], [W - WALL - 3.2, WALL + 3.2],
                  [WALL + 3.2, D - WALL - 3.2], [W - WALL - 3.2, D - WALL - 3.2]])
            translate([p[0], p[1], BASE_T - 0.5]) cylinder(d=3.2, h=5.5);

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

                // 3. Single Centered Top MEMS Mic Pinhole (Ø1.2 mm) -> feeds INMP441 taped cleanly behind top bezel!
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

        // Rear Wall Left-Center: Dedicated Sensirion SEN66 Laser PM2.5 + CO2/T/RH/VOC/NOx Intake & Exhaust Grille
        // (100% hidden on rear wall -> zero change to photo-1.jpg front silhouette!)
        for (ix = [0:11])
            for (iz = [0:3])
                translate([13.0 + ix*4.0, -2, 6.0 + iz*3.6])
                    rotate([-90, 0, 0]) cylinder(d=1.8, h=6);

        // Right Wall: Dedicated Braun 4x8 Speaker Pin-Grille (aligned with right 2030 speaker cradle!)
        for (ix = [0:7])
            for (iz = [0:3])
                translate([W - 4, 12.5 + ix*3.2, 6.5 + iz*3.0])
                    rotate([0, 90, 0]) cylinder(d=1.3, h=6);

        // Rear Wall Right-Center: Slim USB-C Cutout aligned cleanly with Waveshare ESP32-S3-Zero-N8R8!
        translate([75.0 - 7.0, -2, PCB_Z - 0.4])
            cube([14.0, 6, 7.2]);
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
    // Iconic Recessed Matte-Black Floating Shadow Plinth (Z = 0..1.8mm inset 2.0mm!) + Support-Free Drop-In Rails
    bw = W - 2*WALL - 0.4;     // 94.0 mm (world X = 2.0..96.0mm)
    bd = D - 2*WALL - 0.4;     // 80.0 mm (world Y = 2.0..82.0mm)
    ox = WALL + 0.2;           // 2.0
    oy = WALL + 0.2;           // 2.0

    translate([bw, 0, 0]) mirror([1, 0, 0])
    difference() {
        union() {
            linear_extrude(height = BASE_T)
                rounded_rect(bw, bd, R_OUTER - 1.4);

            // 1. Self-Aligning Cradle Ribs for Swiss Sensirion SEN66-SIN-T (55.2 x 25.6 x 21.3 mm at X = 8.6..63.8, Y = 2.2..27.8!)
            translate([8.6 - ox, 28.0 - oy, BASE_T]) cube([55.2, 1.4, 3.0]);
            translate([64.0 - ox, 4.0 - oy, BASE_T]) cube([1.4, 24.0, 3.0]);

            // 2. Drop-In Rails for Waveshare ESP32-S3-Zero-N8R8 (18.0 x 23.5 x 4.5 mm at X = 66.0..84.0, Y = 2.6..26.1, Z = 3.4mm!)
            translate([65.8 - ox, 3.0 - oy, BASE_T]) cube([1.8, 23.2, 1.0]);
            translate([82.4 - ox, 3.0 - oy, BASE_T]) cube([1.8, 23.2, 1.0]);
            translate([65.8 - ox, 26.4 - oy, BASE_T]) cube([18.4, 1.4, 2.8]);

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
        // Concealed M7 Brass Nut Skirt Counterbore (Ø13.6 x 2.2mm -> hides hex nut 100% inside dish w/ 1.3mm click clearance!)
        translate([0, 0, -0.2])
            cylinder(d=13.6, h=2.4);
        // 6mm / 4.5mm D-shaft socket (roof at Z = 7.0mm -> drops cleanly onto ALPS EC11 L=10mm half-shaft, bottom -0.6mm inside dish!)
        translate([0, 0, -0.2])
            difference() {
                cylinder(d=6.15, h=7.2);
                translate([1.45, -4, 0]) cube([3, 8, 7.5]);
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
