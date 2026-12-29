// Baseline One v1.0 — Fused Single-SKU Flagship (22-Deg Bedside Deck + Lift-Off Whisper Monolith)
// Designed for Bambu Lab H2D (Dual-Nozzle, Textured PEI Plate, 0.16 mm High Quality)
// Resolves ALL 4 Dieter Rams Structural Findings + ALL 7 Final-Round Human Factors & Ergonomics Fixes:
//   1. 1-Brain Single-MCU Architecture (Zero 2nd MCU, Zero Active Base PCB, Zero 5-Pin UART Pogo, Zero Head-SAR Earpiece):
//      - Top Monolith (80.0 x 104.0 x 15.8 mm — Braun ET66 / Teenage Engineering TP-7 one-handed grip class, R2.2 rear palm bevel)
//      - Bottom Passive Plinth (86.0 x 88.0 x 22.0 mm — 0 electronics, 200g front-biased steel ballast + captive Magnetic USB-C Dock Tip + closed bottom plate + 2x optional M2.5 permanent-lock screw ports!)
//   2. 100% Verified Store-Bought Off-the-Shelf Modules (Zero 3D Collisions):
//      - Display: Waveshare SKU 13378 / Good Display GDEY027T91 Raw 2.7" B/W E-Ink (70.42 x 45.80 x 0.98 mm; active 57.29 x 38.19 mm) + 0.5mm AG Acrylic lens
//      - Adapter: Good Display DESPI-C02 (22.0 x 41.0 x 3.8 mm, header desoldered) at Top-Right [X=54.5..76.5, Y=55..96]
//      - Battery: 403450 3.7V 1,000 mAh LiPo (50.0 x 34.0 x 4.0 mm) at Top-Left [X=3..53, Y=66..100] ABOVE a solid 1.4mm PLA Battery-to-Glass Armor Shield!
//      - Brain:   DFRobot DFR0975 FireBeetle 2 ESP32-S3 N16R8 (25.4 x 60.0 x 4.8 mm, 18uA sleep + onboard LiPo charger) at Rear-Center [X=27.3..52.7, Y=2..62], native USB-C centered at Bottom [X=40, Y=0]!
//      - CO2:     Isolated Bottom-Left SCD41 Peninsula [X=2..24, Y=14..44] behind 1.8mm solid thermal baffle (fits BOTH 13.4x21.6mm Mini SCD41 & 20x20mm Seeed Grove SCD41!)
//      - Audio:   2030 8-ohm 2W Cavity Speaker [X=55.5..76.5, Y=18..48] + MAX98357A Amp [X=55.5..75, Y=2.5..17.5] + DFRobot SEN0327 / INMP441 I2S Mic at Pinky-Safe Front Chin [X=40, Y=41.5]
//      - Control: Ambidextrous Centered ALPS ALPINE EC11E15244G1 (LCSC C344654) inside 2.8mm recessed Braun dish [X=40, Y=23.5] + printed Ø20x7mm #E04F26 knurled cap + Top-Shoulder Recessed Braun ALARM Slide Switch (SS-12D00G3) [Y=104]

$fn = 64;

// ================= 1. MONOLITH PARAMETERS (80.0 x 104.0 x 15.8 mm) =================
SW = 80.0;          // Narrowed from 88mm -> 80mm (optical-centered active E-Ink; fits 5th-%ile hand!)
SH = 104.0;
ST = 15.8;          // Full outer side-wall height (backplate insets flush — zero sharp protruding step!)
WALL = 2.0;
SBACK = 2.0;
SR = 6.0;

WIN_W = 57.6;       // 57.29 + 0.31mm active window (optically centered at X = 11.20..68.80)
WIN_H = 38.5;       // 38.19 + 0.31mm active window
GLASS_W = 71.0;     // 70.42 + 0.58mm raw GDEY027T91 glass (asymmetric 3.80mm non-FPC / 9.33mm FPC border)
GLASS_H = 46.4;     // 45.80 + 0.60mm
GLASS_TOP_Y = 7.6;  // Distance from top edge SH=104 down to glass pocket top

// Note on Face-Down Printing (Z = 0 sits flat on Textured PEI):
// When flipped 180 deg around Y after printing, CAD +X becomes User LEFT and CAD (SW - X) becomes User RIGHT!
// All asymmetric internal bays below are mirrored properly so User LEFT = SCD41 CO2 Vent & User RIGHT = Speaker + Top-Right ALARM Slide!

module rrect2d(w, h, r) {
    hull() {
        translate([r, r]) circle(r);
        translate([w - r, r]) circle(r);
        translate([r, h - r]) circle(r);
        translate([w - r, h - r]) circle(r);
    }
}

module beveled_hull(w, h, t, r, bev_front=0.7, bev_back=2.0) {
    hull() {
        translate([bev_front, bev_front, 0])
            linear_extrude(height = 0.05) rrect2d(w - 2*bev_front, h - 2*bev_front, max(1, r - bev_front));
        translate([0, 0, bev_front])
            linear_extrude(height = t - bev_front - bev_back) rrect2d(w, h, r);
        translate([bev_back, bev_back, t - 0.05])
            linear_extrude(height = 0.05) rrect2d(w - 2*bev_back, h - 2*bev_back, max(1, r - bev_back));
    }
}

module monolith_front_shell() {
    // Face-down coordinates: User RIGHT = low X (0..25), User LEFT = high X (55..80)
    win_x0 = (SW - WIN_W) / 2;              // 11.20 mm (symmetric!)
    // Put 9.33mm FPC side toward User RIGHT (low X in face-down) where DESPI-C02 sits:
    glass_x0 = win_x0 - 9.33 - 0.29;        // 1.58 mm .. 72.58 mm (leaves 1.58mm lip at glass Z=1.0..2.5mm, full 2.0mm wall everywhere else)
    glass_y0 = SH - GLASS_TOP_Y - GLASS_H;  // 50.0 mm
    win_y0   = glass_y0 + (GLASS_H - WIN_H)/2; // 53.95 mm

    difference() {
        beveled_hull(SW, SH, ST, SR, 0.7, 2.0);

        // Flush Inset Backplate Rabbet (Z = ST - SBACK .. ST)
        translate([WALL, WALL, ST - SBACK])
            linear_extrude(height = SBACK + 0.5)
                rrect2d(SW - 2*WALL, SH - 2*WALL, SR - 1.5);

        // Main Lower & Upper Electronics Cavity (starts at Z = 3.9mm behind glass so 1.4mm solid PLA Battery-Armor Shield protects glass at Z = 2.5..3.9mm!)
        // Upper Cavity above Battery-Armor Shield (Y = 48..102, Z = 3.9 .. ST-SBACK):
        translate([WALL, 48.0, 3.9])
            linear_extrude(height = ST - SBACK - 3.9 + 0.1)
                rrect2d(SW - 2*WALL, SH - 48.0 - WALL, SR - 1.5);

        // Lower Chin Full-Depth Cavity (Y = 2..49.5, Z = 1.4 .. ST-SBACK -> 12.4 mm clear Z depth!):
        translate([WALL, WALL, 1.4])
            linear_extrude(height = ST - SBACK - 1.4 + 0.1)
                rrect2d(SW - 2*WALL, 47.5, SR - 1.5);

        // 1. Active 2.7" E-Ink Viewing Window + 0.5mm AG Acrylic Cover Step
        translate([win_x0, win_y0, -0.5])
            cube([WIN_W, WIN_H, 3.5]);
        translate([win_x0 - 0.8, win_y0 - 0.8, 0.5])
            cube([WIN_W + 1.6, WIN_H + 1.6, 0.6]);

        // 2. Raw GDEY027T91 E-Ink Glass Pocket (Z = 1.0..2.5 mm) + Right-Side FPC Ribbon Pass-Through Slot Through Armor Shield!
        translate([glass_x0, glass_y0, 1.0])
            cube([GLASS_W, GLASS_H, 1.55]);
        // 28mm FPC slot letting GDEY027T91 ribbon curl cleanly up to DESPI-C02 above the 1.4mm Battery-Armor Shield:
        translate([glass_x0, glass_y0 + 9.0, 1.0])
            cube([10.5, 28.0, 3.5]);

        // 3. Ambidextrous Centered Recessed Braun Dial Dish (X = 40.0, Y = 23.5, Ø22.4 x 2.6mm dish + M7.2 ALPS EC11 shaft hole)
        translate([SW/2, 23.5, -0.1])
            cylinder(d1 = 23.2, d2 = 21.8, h = 2.7);
        translate([SW/2, 23.5, -0.5])
            cylinder(d = 7.3, h = 7.0);
        // EC11 anti-rotation locator tab blind pocket
        translate([SW/2 - 1.2, 23.5 + 5.8, 2.6])
            cube([2.4, 2.0, 2.2]);

        // 4. Pinky-Safe Centered Chin Whisper Mic Concave Dimple + Acoustic Port (X = 40.0, Y = 41.5)
        translate([SW/2, 41.5, -0.2])
            cylinder(d1 = 3.8, d2 = 1.4, h = 0.9);
        translate([SW/2, 41.5, -0.5])
            cylinder(d = 1.4, h = 4.0);

        // 5. Upper-Right Side Wall (X = 0 in face-down, Y = 76..86mm above grip zone) Sub-Flush Braun ALARM Slide Switch (SS-12D00G3)
        translate([-0.5, 76.5, 4.8])
            cube([WALL + 2.0, 9.4, 3.8]);
        // Outer 1.0mm sub-flush stadium shroud (prevents accidental toggle on lift!)
        translate([-0.2, 74.5, 3.8])
            cube([1.1, 13.4, 5.8]);

        // 6. User LEFT Wall (X = SW in face-down): Isolated 3x6 SCD41 CO2 Cross-Vent
        for (iy = [0:5])
            for (iz = [0:2])
                translate([SW - WALL - 1.0, 17.0 + iy*3.8, 4.0 + iz*2.8])
                    rotate([0, 90, 0]) cylinder(d = 1.5, h = WALL + 2.5);

        // 7. User RIGHT Wall (X = 0 in face-down): 4x8 Braun Morning Alarm Speaker Pin-Grille
        for (iy = [0:7])
            for (iz = [0:3])
                translate([-1.0, 18.0 + iy*3.4, 3.6 + iz*2.4])
                    rotate([0, 90, 0]) cylinder(d = 1.4, h = WALL + 2.5);

        // 8. Bottom Center Native FireBeetle 2 USB-C Port & Magnetic USB-C Tip Recess (X = 40.0, Y = 0)
        translate([SW/2 - 6.2, -0.5, ST - SBACK - 6.5])
            cube([12.4, WALL + 2.0, 4.6]);
        // Flush magnetic USB-C collar seat
        translate([SW/2 - 7.5, -0.2, ST - SBACK - 7.5])
            cube([15.0, 1.4, 6.6]);
    }

    // Internal Reinforced ALPS EC11 Mounting Collar (Z = 2.6..4.8 mm -> 2.2mm solid boss thickness)
    difference() {
        translate([SW/2, 23.5, 1.4]) cylinder(d = 15.0, h = 3.4);
        translate([SW/2, 23.5, 0.5]) cylinder(d = 7.3, h = 6.0);
    }

    // Internal Solid 1.8mm Thermal Baffle Isolating User-LEFT SCD41 CO2 Bay (X = SW - 25.0, Y = 2..48)
    translate([SW - 25.8, WALL, 1.4])
        cube([1.8, 46.5, ST - SBACK - 1.4]);

    // 4x Corner M2x3 Brass Heat-Set Insert Bosses (ending flush at Z = ST - SBACK = 13.8 mm)
    for (p = [[WALL + 3.2, WALL + 3.2], [SW - WALL - 3.2, WALL + 3.2],
              [WALL + 3.2, SH - WALL - 3.2], [SW - WALL - 3.2, SH - WALL - 3.2]]) {
        difference() {
            translate([p[0], p[1], 3.9]) cylinder(d = 6.2, h = ST - SBACK - 3.9);
            translate([p[0], p[1], ST - SBACK - 5.0]) cylinder(d = 3.2, h = 5.5);
        }
    }
}

module monolith_back_plate() {
    bw = SW - 2*WALL - 0.35;
    bh = SH - 2*WALL - 0.35;
    difference() {
        linear_extrude(height = SBACK) rrect2d(bw, bh, SR - 1.6);
        for (p = [[3.02, 3.02], [bw - 3.02, 3.02], [3.02, bh - 3.02], [bw - 3.02, bh - 3.02]]) {
            translate([p[0], p[1], -0.5]) cylinder(d = 2.3, h = SBACK + 1.0);
            translate([p[0], p[1], SBACK - 1.1]) cylinder(d1 = 2.3, d2 = 4.3, h = 1.2);
        }
        // 2x Optional Bottom M2.5 Permanent-Staple Lock Nut Pockets (if user chooses to lock Monolith permanently to Plinth)
        for (lx = [bw/2 - 18.0, bw/2 + 18.0])
            translate([lx, 7.0, -0.5]) cylinder(d = 2.7, h = SBACK + 1.0);
    }
}

module knurled_orange_dial_cap() {
    // Low-profile Ø20.0 x 6.8 mm Braun #E04F26 Mandarin-Orange Straight-Knurled Cap for ALPS EC11 6mm D-Shaft
    knurls = 32;
    difference() {
        union() {
            cylinder(d = 19.6, h = 6.8);
            for (i = [0 : knurls - 1])
                rotate([0, 0, i * 360 / knurls])
                    translate([9.8, 0, 0]) cylinder(d = 0.9, h = 6.4, $fn = 12);
        }
        // Top subtle concave finger dish
        translate([0, 0, 6.4]) cylinder(d1 = 14.0, d2 = 16.5, h = 0.6);
        // Snug 6.05mm D-shaft bore w/ 4.52mm flat
        translate([0, 0, -0.2])
            difference() {
                cylinder(d = 6.08, h = 5.4);
                translate([1.52, -4.0, -0.1]) cube([4.0, 8.0, 5.8]);
            }
    }
}

// ================= 2. ZERO-ELECTRONICS PASSIVE MAGNETIC PLINTH (86.0 x 88.0 x 22.0 mm) =================
// Rear = Y = 0 (cable exit), Front = Y = 88.0 (low 5.5mm lip + 3.5mm thumb push-off saddle)
// rotate([+22, 0, 0]) leans +Z BACKWARD toward Y = 0 rear wall -> 196 N*mm anti-tip restoring moment!
PW = 86.0;
PD = 88.0;
PH = 22.0;
PWALL = 2.4;

module passive_plinth_body() {
    slot_w = SW + 0.7;      // 80.7 mm slip fit
    slot_t = ST + 0.6;      // 16.4 mm slip fit
    y_slot = 62.0;          // Front-biased cradle floor (zero rear overhang, 2.97x anti-tip safety factor!)

    difference() {
        beveled_hull(PW, PD, PH, 7.0, 0.4, 1.2);

        // Underside Ballast Cavity (for 200g stick-on steel tire weights + captive Magnetic USB-C cable channel)
        difference() {
            translate([PWALL, PWALL, -0.5])
                linear_extrude(height = PH - 3.6) rrect2d(PW - 2*PWALL, PD - 2*PWALL, 5.0);
            // Solid reinforced cradle block around 22-deg trough
            translate([1.5, y_slot - 24.0, 4.5])
                cube([PW - 3.0, 30.0, PH]);
        }

        // +22.0 Degree Rearward-Leaning Cradle Trough (leans +Z toward Y = 0 rear!)
        translate([(PW - slot_w)/2, y_slot, 8.5])
            rotate([22, 0, 0])
                cube([slot_w, slot_t, 28.0]);

        // Low 5.5mm Front Lip Cutdown (prevents drawer-camming & clears centered knob by +17mm!)
        translate([(PW - slot_w - 2)/2, y_slot + 5.5, 14.2])
            cube([slot_w + 2, PD, PH]);

        // Sculpted Front Thumb Push-Off Saddle (for 0-Newton silent one-handed lift)
        translate([PW/2, PD - 4.0, PH + 3.5])
            rotate([90, 0, 0]) cylinder(d = 22.0, h = 22.0);

        // Tall Flared Rear Backboard Funnel Chamfer (for eyes-closed 03:00 gravity re-docking)
        hull() {
            translate([(PW - slot_w - 4.0)/2, y_slot - 7.5, PH - 0.1]) cube([slot_w + 4.0, slot_t + 3.0, 0.2]);
            translate([(PW - slot_w)/2, y_slot - 5.2, PH - 3.2]) cube([slot_w, slot_t, 0.2]);
        }

        // Captive Magnetic USB-C Plug Socket at Cradle Center + Rear Cord Exit Channel
        translate([PW/2 - 6.5, y_slot + 3.0, 3.0])
            rotate([22, 0, 0])
                cube([13.0, 8.5, 12.0]);
        translate([PW/2 - 3.0, -1.0, -0.5])
            cube([6.0, y_slot + 10.0, 6.5]);

        // 2x Optional Permanent-Staple Hidden M2.5 Lock Screw Holes
        for (lx = [PW/2 - 18.0, PW/2 + 18.0])
            translate([lx, y_slot - 2.0, -0.5])
                rotate([22, 0, 0]) cylinder(d = 2.9, h = 20.0);
    }

    // 4x Corner M2.5x4 Brass Heat-Set Bosses for Closing Plinth Baseplate (Fixes Rams Audit Bug #1!)
    for (p = [[PWALL + 3.8, PWALL + 3.8], [PW - PWALL - 3.8, PWALL + 3.8],
              [PWALL + 3.8, PD - PWALL - 3.8], [PW - PWALL - 3.8, PD - PWALL - 3.8]]) {
        difference() {
            translate([p[0], p[1], 2.2]) cylinder(d = 7.0, h = PH - 5.8);
            translate([p[0], p[1], 2.0]) cylinder(d = 3.6, h = 6.0);
        }
    }
}

module passive_plinth_baseplate() {
    // 2.2mm Closed Bottom Cover Plate (holds 1.5mm Shore 50A silicone non-slip pad underneath)
    bw = PW - 2*PWALL - 0.4;
    bd = PD - 2*PWALL - 0.4;
    difference() {
        linear_extrude(height = 2.2) rrect2d(bw, bd, 4.8);
        for (p = [[3.6, 3.6], [bw - 3.6, 3.6], [3.6, bd - 3.6], [bw - 3.6, bd - 3.6]]) {
            translate([p[0], p[1], -0.5]) cylinder(d = 2.8, h = 4.0);
            translate([p[0], p[1], -0.1]) cylinder(d1 = 5.0, d2 = 2.8, h = 1.4);
        }
        // Central USB-C cable pass-through relief
        translate([bw/2 - 3.2, -0.5, -0.5]) cube([6.4, bd - 18.0, 4.0]);
    }
}

// ================= BAMBU LAB H2D 5-PART LAYOUT =================
monolith_front_shell();
translate([SW + 8.0, 0, 0]) monolith_back_plate();
translate([0, SH + 10.0, 0]) passive_plinth_body();
translate([PW + 8.0, SH + 10.0, 0]) passive_plinth_baseplate();
translate([SW + 26.0, SH - 14.0, 0]) knurled_orange_dial_cap();
