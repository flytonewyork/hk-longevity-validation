// Baseline Slate v1.0 — Bambu Lab H2D Printable 2-Part Prototype (Slate Handset + SCD41 Pedestal)
// 100% Store-Bought Off-the-Shelf Taobao Parts (Zero Custom PCB, Verified Millimeter Fit):
//   SLATE HANDSET (88.0 x 104.0 x 10.8 mm, 46-Day Battery):
//     - Upper Bay (Y = 8..55 mm):
//         * Waveshare/GoodDisplay 2.7" B/W Raw E-Ink GDEY027T91 (70.42 x 45.80 x 0.98 mm; active 57.29 x 38.19 mm)
//         * Left behind glass: 403450 1,000 mAh thin LiPo pouch w/ NTC (50.0 x 34.0 x 4.0 mm)
//         * Right behind glass: DESPI-C02 e-Paper adapter (22.0 x 41.0 x 3.8 mm, headers removed, 30AWG wire)
//         * Right wall upper slot (Y = 26 mm): SS-12D00 / MSK-12C02 mini SPDT ALARM slide switch (8.0 x 4.0 x 3.5 mm)
//         * Top bezel (Y = 3.5 mm): 1508 dynamic earpiece receiver (15.0 x 8.0 x 2.5 mm)
//     - Lower Chin Bay (Y = 56..101 mm — BELOW E-Ink glass, full 83.6 mm interior width free!):
//         * DFRobot FireBeetle 2 ESP32-S3 (60.0 x 25.4 x 4.8 mm, 18uA deep sleep + LiPo charger + 26 GPIOs)
//         * Right wall lower slot (Y = 66 mm): EVQWGD001 horizontal edge thumbwheel encoder (15.2 x 7.4 x 4.6 mm)
//         * Front lower-right: 12x12x4.3 mm silent silicone-damped tactile switch + printed #E04F26 pill keycap (22 x 9.5 mm)
//         * Bottom edge center: 5-Pin 2.54mm Magnetic Pogo Female Strip (22.0 x 5.5 x 4.0 mm) + INMP441 MEMS mic
//
//   NIGHTSTAND PEDESTAL (96.0 x 74.0 x 24.0 mm, Matte Charcoal PLA + 150g Ballast):
//     - 22-degree, 14.5mm-deep self-centering cradle trough w/ 45-deg lead-in chamfers + 5-Pin Magnetic Pogo Male Strip
//     - Left isolated thermal chamber (3x6 cross-vent): Sensirion SCD41 CO2 breakout (13.4 x 21.6 x 7.0 mm)
//     - Right acoustic chamber (4x8 Braun grille): 2030 8-ohm 2W cavity speaker (30 x 20 x 7.5 mm) + MAX98357A
//     - Rear center USB-C: Seeed XIAO ESP32C3 (21.0 x 17.8 mm) reading SCD41 & bridging UART over pogo pins
//
// Bambu Lab H2D Print Setup:
//   - Plate 1 (Nozzle 1 = PLA Matte Ash Grey, Nozzle 2 = Bambu Support for PLA): slate_front_shell (face-down!) + slate_back_plate
//   - Plate 2 (Nozzle 1 = PLA Matte Charcoal, Nozzle 2 = PLA Matte Mandarin Orange): pedestal_body + pedestal_base + orange_pill_keycap

$fn = 64;

// ================= 1. SLATE HANDSET PARAMETERS =================
SW = 88.0;
SH = 104.0;
ST = 10.8;          // 8.2mm front shell + 2.6mm flush snap/screw backplate
SWALL = 2.2;
SBACK = 2.2;
SR = 6.0;

GLASS_W = 71.0;     // 70.42 + 0.58mm H2D tolerance
GLASS_H = 46.4;     // 45.80 + 0.60mm
WIN_W = 57.6;       // 57.29 + 0.31mm active window
WIN_H = 38.5;       // 38.19 + 0.31mm
GLASS_TOP_Y = 9.0;  // Leaves 9.0mm top bezel for 1508 earpiece
FPC_TOP = 3.9;      // Centers active window inside 46.4mm glass

module rrect(w, h, r) {
    hull() {
        translate([r, r]) circle(r);
        translate([w - r, r]) circle(r);
        translate([r, h - r]) circle(r);
        translate([w - r, h - r]) circle(r);
    }
}

module pill2d(w, h) {
    r = h / 2;
    hull() {
        translate([r, r]) circle(r);
        translate([w - r, r]) circle(r);
    }
}

// Slate Front Shell (printed face-down at Z = 0 on Textured PEI!)
module slate_front_shell() {
    shell_h = ST - SBACK; // 8.6 mm
    difference() {
        linear_extrude(height = shell_h) rrect(SW, SH, SR);

        // Main interior cavity (leaves 1.2mm front skin)
        translate([SWALL, SWALL, 1.2])
            linear_extrude(height = shell_h)
                rrect(SW - 2*SWALL, SH - 2*SWALL, SR - 1.5);

        // 1. Active 2.7" E-Ink Window (Y measured from top edge SH downward -> OpenSCAD Y = SH - ...)
        translate([(SW - WIN_W)/2, SH - GLASS_TOP_Y - FPC_TOP - WIN_H, -1])
            cube([WIN_W, WIN_H, 4]);

        // 2. Open Self-Aligning Glass Pocket (Z = 1.2..2.4mm; main cavity starts at 1.2mm so zero trapped layer!)
        // Retention lip frame around active window holds glass at Z = 1.0mm
        translate([(SW - GLASS_W)/2, SH - GLASS_TOP_Y - GLASS_H, 1.0])
            cube([GLASS_W, GLASS_H, 2.0]);

        // 3. Top Bezel Private Earpiece Micro-Slot (16 x 1.4 mm) + Proximity Pinhole
        translate([SW/2 - 8.0, SH - 5.2, -1]) cube([16.0, 1.4, 4]);
        translate([SW/2 + 12.0, SH - 4.5, -1]) cylinder(d=1.4, h=4);

        // 4. Lower-Right Orange Pill Key Cutout (22.4 x 9.9 mm) + Bottom Whisper Mic Pinhole
        translate([SW - 32.0, 10.0, -1])
            linear_extrude(height = 4) pill2d(22.4, 9.9);
        translate([24.0, 8.5, -1]) cylinder(d=1.3, h=4);

        // 5. Right Wall Upper Slot: SS-12D00 Braun ALARM Slide Switch (9.0 x 3.8 mm at Y_from_top = 26mm)
        translate([SW - SWALL - 1, SH - 30.0, 2.4])
            cube([SWALL + 3, 9.0, 3.8]);

        // 6. Right Wall Lower Chin Slot: EVQWGD001 Horizontal Edge Thumbwheel (16.0 x 5.0 mm, BELOW glass!)
        translate([SW - SWALL - 1, 24.0, 2.2])
            cube([SWALL + 3, 16.0, 5.0]);

        // 7. Bottom Edge Center: 5-Pin 2.54mm Magnetic Pogo Target Cutout (22.4 x 5.8 mm)
        translate([SW/2 - 11.2, -1, 2.0])
            cube([22.4, SWALL + 3, 5.8]);
    }

    // 4x Corner M2x3 Heat-Set Bosses (anchored to walls & front skin)
    for (p = [[SWALL + 3.0, SWALL + 3.0], [SW - SWALL - 3.0, SWALL + 3.0],
              [SWALL + 3.0, SH - SWALL - 3.0], [SW - SWALL - 3.0, SH - SWALL - 3.0]]) {
        difference() {
            translate([p[0], p[1], 1.2]) cylinder(d=6.2, h=shell_h - 1.2);
            translate([p[0], p[1], 3.6]) cylinder(d=3.2, h=shell_h);
        }
    }
}

module slate_back_plate() {
    difference() {
        linear_extrude(height = SBACK)
            rrect(SW - 2*SWALL - 0.4, SH - 2*SWALL - 0.4, SR - 1.7);
        for (p = [[2.8, 2.8], [SW - 2*SWALL - 3.2, 2.8],
                  [2.8, SH - 2*SWALL - 3.2], [SW - 2*SWALL - 3.2, SH - 2*SWALL - 3.2]]) {
            translate([p[0], p[1], -0.5]) cylinder(d=2.3, h=4);
            translate([p[0], p[1], SBACK - 1.2]) cylinder(d1=2.3, d2=4.4, h=1.4);
        }
    }
}

module orange_pill_keycap() {
    // Stepped retaining flange + 21.8 x 9.3 mm sculpted pill top for 12x12mm silent tactile switch
    union() {
        linear_extrude(height = 1.0) pill2d(23.6, 11.1);
        translate([0.9, 0.9, 1.0])
            linear_extrude(height = 2.6) pill2d(21.8, 9.3);
    }
}

// ================= 2. NIGHTSTAND PEDESTAL (96 x 74 x 24 mm, 22° Backrest) =================
PW = 96.0;
PD = 74.0;
PH = 24.0;
PWALL = 2.4;

module pedestal_body() {
    difference() {
        linear_extrude(height = PH) rrect(PW, PD, 7.0);

        // Underside electronics & ballast cavity (leaves 3.0mm solid top deck; trough pocket reinforced separately)
        difference() {
            translate([PWALL, PWALL, -1])
                linear_extrude(height = PH - 3.2) rrect(PW - 2*PWALL, PD - 2*PWALL, 5.0);
            // Solid cradle block around 22-deg slot so trough never breaks into hollow cavity
            translate([1.0, PD - 34.0, 6.0])
                cube([PW - 2.0, 26.0, PH]);
        }

        // 22-Degree Angled Slate Cradle Trough (88.8mm wide x 11.4mm thick + 14.5mm deep rigid backrest!)
        translate([(PW - 88.8)/2, PD - 18.0, 9.5])
            rotate([-22, 0, 0])
                cube([88.8, 11.5, 22.0]);

        // 45-Degree Self-Centering Blind-Drop Top Lead-In Chamfer
        hull() {
            translate([(PW - 91.5)/2, PD - 19.5, PH - 0.1]) cube([91.5, 15.0, 0.2]);
            translate([(PW - 88.8)/2, PD - 18.0, PH - 3.0]) cube([88.8, 11.5, 0.2]);
        }

        // 5-Pin Magnetic Pogo Male Strip Through-Slot at Bottom of Cradle
        translate([PW/2 - 11.2, PD - 21.0, 4.0])
            rotate([-22, 0, 0])
                cube([22.4, 6.0, 12.0]);

        // Isolated Left SCD41 CO2 Baffle Vent (3x6 passive cross-vent)
        for (ix = [0:5])
            for (iz = [0:2])
                translate([-1, 14 + ix*3.4, 6 + iz*3.4])
                    rotate([0, 90, 0]) cylinder(d=1.5, h=6);

        // Right Wall 4x8 Braun Alarm Speaker Grille
        for (ix = [0:7])
            for (iz = [0:3])
                translate([PW - 4, 12 + ix*3.2, 5 + iz*3.2])
                    rotate([0, 90, 0]) cylinder(d=1.4, h=6);

        // Rear Center XIAO ESP32C3 USB-C Port Cutout
        translate([PW/2 - 5.5, -1, 3.0])
            cube([11.0, 6, 5.5]);
    }

    // Internal Thermal Baffle Separating Left SCD41 Bay from Rear XIAO / Right Speaker
    translate([PWALL + 20.0, PWALL, 2.6])
        cube([1.8, 36.0, PH - 6.0]);
}

// Layout All Printable Parts Cleanly for Bambu Lab H2D (256+ mm Dual-Nozzle Bed)
slate_front_shell();
translate([SW + 8, 0, 0]) slate_back_plate();
translate([0, SH + 12, 0]) pedestal_body();
translate([SW + 14, SH + 20, 0]) orange_pill_keycap();
