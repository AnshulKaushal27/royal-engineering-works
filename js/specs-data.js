/**
 * Verified Technical Specifications, Machine Photos & Company Data
 * Source: https://www.royalpresses.com/ & e:\Royal Engineering Works\data\
 */

window.ROYAL_DATA = {
  company: {
    name: "Royal Engg. Works (Regd.)",
    brand: "ROYAL",
    founded: 2005,
    certification: "ISO 9001:2015",
    accuracyStandard: "JIS-B-6402 GRADE-1",
    address: "2658, St. No. 1, Vishwakarma Town, Dhuri Line, Ludhiana-141003, Punjab (INDIA)",
    coordinates: "30.881849981585376, 75.92489361454595",
    mapUrl: "https://maps.google.com/?q=30.881849981585376,75.92489361454595",
    contacts: [
      { name: "Mr. Ajay Shori", role: "Proprietor", phone: "+91 8146100090", tel: "+918146100090" },
      { name: "Mr. Vikas Shori", role: "Sales Manager", phone: "+91 9888302623", tel: "+919888302623" }
    ],
    emails: ["royalenggworks85@yahoo.com", "vikasshori85@yahoo.com"],
    sisterConcerns: [
      { name: "Glory Engineering & Foundry Works", founded: 1963, focus: "Precision Casting Unit" },
      { name: "Rimple Machine Tools", founded: 1976, focus: "Manufacturer of Milling Machines" }
    ]
  },

  hotspots: [
    {
      id: "motor",
      title: "Top-Mounted Drive Motor",
      badge: "2 - 40 HP | 1440 RPM",
      x: 48.2,
      y: 7.4,
      metric: "1440 RPM",
      summary: "Industrial electric motor mounted on the upper frame cradle driving the flywheel via belt transmission.",
      bullets: [
        "Motor ratings span 2 HP (10T C-Frame) up to 30 HP (300T H-Frame) and 40 HP (Double Crank variable)",
        "Standard 1440 RPM electric motor speed across mechanical and pneumatic series",
        "Designed for steady production across blanking, piercing, and drawing shifts"
      ]
    },
    {
      id: "flywheel",
      title: "Flywheel & Perimeter Guard",
      badge: "525 - 1478 mm Dia",
      x: 38.6,
      y: 26.5,
      metric: "Up to 1478 mm Dia",
      summary: "Heavy cast flywheel enclosed in protective sheet-metal guards stores kinetic energy for consistent stroke delivery.",
      bullets: [
        "Flywheel diameters scale from 525 mm (10T C-Frame) to 1478 mm (300T H-Frame)",
        "Available in ungeared (NG), high-speed geared (HG), and standard geared (SG) builds",
        "Full safety guards isolate rotating belts and flywheel inertia from the operator"
      ]
    },
    {
      id: "crankshaft",
      title: "Special Alloy Steel Crankshaft",
      badge: "85 - 255 mm Dia",
      x: 58.3,
      y: 24.5,
      metric: "85 - 255 mm Dia",
      summary: "Crankshaft machined from special alloy steel and fitted in gunmetal bushes for smooth working and longer service life.",
      bullets: [
        "C-Frame crankshaft diameters from 85 mm to 178 mm; H-Frame from 102 mm to 255 mm",
        "Fixed and adjustable stroke options from 40 mm up to 280 mm across published lines",
        "Supported inside solid steel cross-ribbed frame walls to hold alignment under load"
      ]
    },
    {
      id: "ram",
      title: "Aligned Slide / Ram & Knock-Out",
      badge: "20 - 200 SPM",
      x: 58.3,
      y: 47.0,
      metric: "Table & Ram Aligned",
      summary: "Table and ram are aligned to each other for accurate forming, paired with a knock-out mechanism to eject finished steel parts.",
      bullets: [
        "Guide plates hold vertical slide accuracy across repetitive production strokes",
        "Knock-out mechanism ejects formed workpieces cleanly after bottom dead center",
        "Rated 30 to 55 SPM on C/H presses and up to 200 SPM on Cross Shaft NG presses"
      ]
    },
    {
      id: "bed",
      title: "Bolster Plate & Bed Table",
      badge: "Up to 1200 x 1200 mm",
      x: 58.3,
      y: 69.2,
      metric: "Up to 1200 x 1200 mm",
      summary: "Machined bed and bolster plate supporting dies for blanking, forming, cutting, piercing, bending, punching, and coining.",
      bullets: [
        "H-Frame beds scale from 450 x 450 mm (30T) up to 1200 x 1200 mm (300T)",
        "Optional pneumatic die cushion on C-Type, H-Type Pneumatic, and Cross Shaft series",
        "Cross-ribbed solid steel base supports heavy die setups across steel fabrication"
      ]
    },
    {
      id: "console",
      title: "Pneumatic Clutch & Safety Controls",
      badge: "5.5 kg/cm2 Clutch Air",
      x: 35.4,
      y: 79.0,
      metric: "5.0 - 5.5 kg/cm2",
      summary: "Operator control station with air gauges, emergency stop, clutch control, and safeguarding to protect hands and arms during operation.",
      bullets: [
        "Required clutch air pressure of 5.5 kg/cm2 and die cushion air pressure of 5 kg/cm2",
        "Available with two-hand operator controls, shrouded foot switch, and safety guards",
        "Supports single-stroke and continuous production runs with regular inspection checks"
      ]
    }
  ],

  series: [
    {
      id: "h-frame",
      name: "H-Frame / Pillar Press",
      badge: "30T - 300T",
      image: "./images/products/p2.jpg",
      rfqOption: "H-Frame / Pillar Power Press (30T-300T)",
      subtitle: "Closed H-shaped frame designed for high-load punching, blanking, bending, heavy stamping, and deep drawing.",
      columns: ["30 T", "50 T", "80 T", "100 T", "150 T", "200 T", "250 T", "300 T"],
      highlightKeys: [
        { label: "Crank Shaft Dia", row: "Crank Shaft Dia (mm)", unit: "mm" },
        { label: "Stroke Length", row: "Stroke (mm)", unit: "mm" },
        { label: "Bed to Ram", row: "Bed to Ram Distance (mm)", unit: "mm" },
        { label: "Bed Size", row: "Bed Size (W x L mm)", unit: "mm" },
        { label: "Motor Drive", row: "Motor H.P. / RPM", unit: "" },
        { label: "Speed", row: "Strokes per Minute", unit: "SPM" }
      ],
      rows: [
        { param: "Crank Shaft Dia (mm)", values: ["102", "110", "140", "153", "178", "204", "228", "255"] },
        { param: "Stroke (mm)", values: ["76", "102", "115", "125", "152", "175", "200", "225"] },
        { param: "Bed to Ram Distance (mm)", values: ["355", "380", "405", "450", "510", "600", "700", "750"] },
        { param: "Bed Size (W x L mm)", values: ["450 x 450", "500 x 500", "600 x 600", "700 x 700", "750 x 750", "850 x 850", "1000 x 1000", "1200 x 1200"] },
        { param: "Fly Wheel Dia (mm)", values: ["710", "830", "910", "1020", "1210", "1270", "1390", "1478"] },
        { param: "Gear Dia (mm)", values: ["610", "663", "785", "867", "1010", "1066", "125", "1326"] },
        { param: "Motor H.P. / RPM", values: ["3 / 1440", "5 / 1440", "7.5 / 1440", "10 / 1440", "15 / 1440", "20 / 1440", "25 / 1440", "30 / 1440"] },
        { param: "Strokes per Minute", values: ["50", "50", "40", "40", "35", "35", "30", "30"] }
      ]
    },
    {
      id: "h-pneumatic",
      name: "H-Frame Pneumatic Press",
      badge: "30T - 300T | Air Clutch",
      image: "./images/products/p4.jpg",
      rfqOption: "H-Frame Pneumatic Power Press (30T-300T)",
      subtitle: "Rigid H-shaped pillar frame combined with compressed-air clutch control at 5.5 kg/cm2 and die cushion support.",
      columns: ["30 T", "50 T", "80 T", "100 T", "150 T", "200 T", "250 T", "300 T"],
      highlightKeys: [
        { label: "Crank Shaft Dia", row: "Crank Shaft Dia (mm)", unit: "mm" },
        { label: "Stroke Length", row: "Stroke (mm)", unit: "mm" },
        { label: "Clutch Air", row: "Clutch Air Pressure (Kg/Cm2)", unit: "kg/cm2" },
        { label: "Cushion Cap.", row: "Die Cushion Capacity (T)", unit: "T" },
        { label: "Motor Drive", row: "Motor H.P. / RPM", unit: "" },
        { label: "Speed", row: "Strokes per Minute", unit: "SPM" }
      ],
      rows: [
        { param: "Crank Shaft Dia (mm)", values: ["102", "110", "140", "153", "178", "204", "228", "255"] },
        { param: "Stroke (mm)", values: ["76", "102", "115", "125", "152", "175", "200", "225"] },
        { param: "Bed to Ram Distance (mm)", values: ["355", "380", "405", "450", "510", "600", "700", "750"] },
        { param: "Bed Size (W x L mm)", values: ["450 x 450", "500 x 500", "600 x 600", "700 x 700", "750 x 750", "850 x 850", "1000 x 1000", "1200 x 1200"] },
        { param: "Fly Wheel Dia (mm)", values: ["710", "830", "910", "1020", "1210", "1270", "1390", "1478"] },
        { param: "Gear Dia (mm)", values: ["610", "663", "785", "867", "1010", "1066", "125", "1326"] },
        { param: "Clutch Air Pressure (Kg/Cm2)", values: ["5.5", "5.5", "5.5", "5.5", "5.5", "5.5", "5.5", "5.5"] },
        { param: "Die Cushion Capacity (T)", values: ["3.0", "5.0", "5.0", "10.0", "15.0", "20.0", "25.0", "30.0"] },
        { param: "Cushion Stroke Length (mm)", values: ["45", "65", "65", "85", "100", "110", "110", "120"] },
        { param: "Cushion Air Pressure (Kg/Cm2)", values: ["5", "5", "5", "5", "5", "5", "5", "5"] },
        { param: "Motor H.P. / RPM", values: ["3 / 1440", "5 / 1440", "7.5 / 1440", "10 / 1440", "15 / 1440", "20 / 1440", "25 / 1440", "30 / 1440"] },
        { param: "Strokes per Minute", values: ["50", "50", "40", "40", "35", "35", "30", "30"] }
      ]
    },
    {
      id: "c-frame",
      name: "C-Frame / Inclinable",
      badge: "10T - 150T",
      image: "./images/products/p1.jpg",
      rfqOption: "C-Frame / Inclinable Power Press (10T-150T)",
      subtitle: "C-shaped gap-frame structure with easy working-area access for punching, blanking, bending, embossing, and sheet metal.",
      columns: ["10 T", "20 T", "30 T", "50 T", "75 T", "100 T", "150 T"],
      highlightKeys: [
        { label: "Crank Shaft Dia", row: "Crank Shaft Dia (mm)", unit: "mm" },
        { label: "Stroke Length", row: "Stroke (mm)", unit: "mm" },
        { label: "Bed to Ram", row: "Bed to Ram Distance (mm)", unit: "mm" },
        { label: "Bed Size", row: "Bed Size (W x L mm)", unit: "mm" },
        { label: "Motor Drive", row: "Motor H.P. / RPM", unit: "" },
        { label: "Speed", row: "Strokes per Minute", unit: "SPM" }
      ],
      rows: [
        { param: "Crank Shaft Dia (mm)", values: ["85", "95", "102", "110", "140", "153", "178"] },
        { param: "Stroke (mm)", values: ["50", "76", "76", "100", "112", "125", "150"] },
        { param: "Bed to Ram Distance (mm)", values: ["280", "325", "355", "432", "482", "600", "650"] },
        { param: "Bed Size (W x L mm)", values: ["325 x 500", "382 x 560", "445 x 660", "530 x 752", "610 x 782", "675 x 1020", "760 x 1100"] },
        { param: "Fly Wheel Dia (mm)", values: ["525", "660", "710", "830", "910", "890", "1210"] },
        { param: "Gear Dia (mm)", values: ["535", "561", "610", "660", "780", "865", "1010"] },
        { param: "Motor H.P. / RPM", values: ["2 / 1440", "2 / 1440", "3 / 1440", "5 / 1440", "7.5 / 1440", "10 / 1440", "15 / 1440"] },
        { param: "Strokes per Minute", values: ["55", "50", "50", "40", "40", "40", "30"] }
      ]
    },
    {
      id: "c-pneumatic",
      name: "C-Frame Pneumatic",
      badge: "10T - 150T | Air Clutch",
      image: "./images/products/p3.jpg",
      rfqOption: "C-Frame Pneumatic Power Press (10T-150T)",
      subtitle: "Compact gap-frame pneumatic press providing three-side access for high-speed electrical, hardware, and automotive stamping.",
      columns: ["10 T", "20 T", "30 T", "50 T", "75 T", "100 T", "150 T"],
      highlightKeys: [
        { label: "Crank Shaft Dia", row: "Crank Shaft Dia (mm)", unit: "mm" },
        { label: "Stroke Length", row: "Stroke (mm)", unit: "mm" },
        { label: "Clutch Air", row: "Clutch Air Pressure (Kg/Cm2)", unit: "kg/cm2" },
        { label: "Cushion Cap.", row: "Die Cushion Capacity (T)", unit: "T" },
        { label: "Motor Drive", row: "Motor H.P. / RPM", unit: "" },
        { label: "Speed", row: "Strokes per Minute", unit: "SPM" }
      ],
      rows: [
        { param: "Crank Shaft Dia (mm)", values: ["85", "95", "102", "110", "140", "153", "178"] },
        { param: "Stroke (mm)", values: ["50", "76", "76", "100", "112", "125", "150"] },
        { param: "Bed to Ram Distance (mm)", values: ["280", "325", "355", "432", "482", "600", "650"] },
        { param: "Bed Size (W x L mm)", values: ["325 x 500", "382 x 560", "445 x 660", "530 x 752", "610 x 782", "675 x 1020", "760 x 1100"] },
        { param: "Fly Wheel Dia (mm)", values: ["525", "660", "710", "830", "910", "890", "1210"] },
        { param: "Gear Dia (mm)", values: ["535", "561", "610", "660", "780", "865", "1010"] },
        { param: "Clutch Air Pressure (Kg/Cm2)", values: ["5.5", "5.5", "5.5", "5.5", "5.5", "5.5", "5.5"] },
        { param: "Die Cushion Capacity (T)", values: ["1.6", "1.6", "3.0", "5.0", "5.0", "10.0", "15.0"] },
        { param: "Cushion Stroke Length (mm)", values: ["25", "25", "45", "65", "65", "85", "100"] },
        { param: "Cushion Air Pressure (Kg/Cm2)", values: ["5", "5", "5", "5", "5", "5", "5"] },
        { param: "Motor H.P. / RPM", values: ["2 / 1440", "2 / 1440", "3 / 1440", "5 / 1440", "7.5 / 1440", "10 / 1440", "15 / 1440"] },
        { param: "Strokes per Minute", values: ["55", "50", "50", "40", "40", "40", "30"] }
      ]
    },
    {
      id: "cross-shaft",
      name: "Cross Shaft Series (REW)",
      badge: "35T - 250T | Up to 200 SPM",
      image: "./images/products/p10.jpg",
      chartImage: "./images/products/cross-shaft-power-press-2.jpg",
      rfqOption: "Cross Shaft Power Press (35T-250T)",
      subtitle: "Crank and cross-shaft drive mechanism for balanced force distribution across Ungeared (NG), High-Speed Geared (HG), and Standard Geared (SG) models.",
      columns: [
        "REW-35 NG", "REW-35 HG", "REW-35 SG",
        "REW-45 NG", "REW-45 HG", "REW-45 SG",
        "REW-63 NG", "REW-63 HG", "REW-63 SG",
        "REW-80 HG", "REW-80 SG",
        "REW-110 HG", "REW-110 SG",
        "REW-160 HG", "REW-160 SG",
        "REW-200 HG", "REW-200 SG",
        "REW-250 HG", "REW-250 SG"
      ],
      highlightKeys: [
        { label: "Tonnage", row: "Capacity (Tonne)", unit: "T" },
        { label: "Fix Stroke", row: "Fix Stroke (mm)", unit: "mm" },
        { label: "Die Height", row: "Die Height (mm)", unit: "mm" },
        { label: "Bolster Area", row: "Bolster Area (mm)", unit: "mm" },
        { label: "Main Motor", row: "Main Motor Fix (HP x P)", unit: "" },
        { label: "Fix SPM", row: "SPM (Fix)", unit: "SPM" }
      ],
      rows: [
        { param: "Capacity (Tonne)", values: ["35", "35", "35", "45", "45", "45", "63", "63", "63", "80", "80", "110", "110", "160", "160", "200", "200", "250", "250"] },
        { param: "Fix Stroke (mm)", values: ["40", "40", "90", "50", "50", "110", "50", "50", "130", "60", "150", "70", "160", "80", "200", "90", "220", "100", "250"] },
        { param: "Adjustable Stroke (mm)", values: ["8-40", "8-40", "8-88", "8-50", "8-50", "8-88", "8-50", "8-50", "8-100", "8-60", "8-100", "8-70", "8-125", "-", "8-160", "-", "-", "-", "20-160"] },
        { param: "SPM (Fix)", values: ["150", "130", "80", "140", "120", "70", "130", "100", "60", "100", "60", "80", "50", "80", "40", "65", "35", "55", "30"] },
        { param: "SPM (Variable)", values: ["100-200", "80-170", "60-90", "100-180", "80-160", "50-80", "100-160", "70-150", "40-70", "60-130", "40-70", "60-120", "35-60", "50-100", "30-50", "40-80", "25-45", "30-70", "25-40"] },
        { param: "Die Height (mm)", values: ["250", "250", "250", "270", "270", "270", "300", "300", "300", "330", "330", "360", "360", "400", "400", "450", "450", "450", "450"] },
        { param: "Slide Area (mm)", values: ["380x300", "380x300", "380x300", "430x350", "430x350", "430x350", "500x400", "500x400", "500x400", "560x460", "560x460", "650x520", "650x520", "720x580", "720x580", "860x650", "860x650", "960x720", "960x720"] },
        { param: "Bolster Area (mm)", values: ["780x400", "780x400", "780x400", "840x440", "840x440", "840x440", "900x520", "900x520", "900x520", "1050x600", "1050x600", "1150x680", "1150x680", "1250x760", "1250x760", "1400x840", "1400x840", "1500x900", "1500x900"] },
        { param: "Bolster Thickness (mm)", values: ["85", "85", "85", "110", "110", "110", "120", "120", "120", "140", "140", "140", "140", "160", "160", "180", "180", "180", "180"] },
        { param: "Main Motor Fix (HP x P)", values: ["3x4", "3x4", "3x4", "5x4", "5x4", "5x4", "7.5x4", "7.5x4", "7.5x4", "7.5x4", "7.5x4", "10x4", "10x4", "15x4", "15x4", "20x4", "20x4", "25x4", "25x4"] },
        { param: "Die Cushion Capacity (T)", values: ["3.5", "3.5", "3.5", "3.5", "3.5", "3.5", "6", "6", "6", "6", "6", "8", "8", "10", "10", "14", "14", "14", "14"] }
      ]
    },
    {
      id: "double-crank",
      name: "Double Crank Cross Shaft",
      badge: "110T - 300T | JIS-B-6402 Grade-1",
      image: "./images/products/p11.jpg",
      chartImage: "./images/products/double-crank-cross-shaft-power-press-2.jpg",
      rfqOption: "Double Crank Cross Shaft Press (110T-300T)",
      subtitle: "Double crank mechanism with cross-shaft drive built to JIS-B-6402 Grade-1 accuracy for progressive dies and large panels.",
      columns: [
        "REW-2-110 (S)", "REW-2-110 (H)",
        "REW-2-160 (S)", "REW-2-160 (H)",
        "REW-2-200 (S)", "REW-2-200 (H)",
        "REW-2-250 (S)", "REW-2-250 (H)",
        "REW-2-300 (S)", "REW-2-300 (H)"
      ],
      highlightKeys: [
        { label: "Capacity", row: "Capacity (tf)", unit: "tf" },
        { label: "Stroke Length", row: "Length of Stroke (mm)", unit: "mm" },
        { label: "Die Height", row: "Die Height (mm)", unit: "mm" },
        { label: "Bolster Area", row: "Area of Bolster (mm)", unit: "mm" },
        { label: "Accuracy", row: "Accuracy Standard", unit: "" },
        { label: "Speed", row: "SPM (Fixed)", unit: "SPM" }
      ],
      rows: [
        { param: "Capacity (tf)", values: ["110", "110", "160", "160", "200", "200", "250", "250", "300", "300"] },
        { param: "Length of Stroke (mm)", values: ["180", "110", "200", "130", "230", "150", "250", "180", "280", "180"] },
        { param: "SPM (Fixed)", values: ["50", "70", "40", "60", "35", "50", "30", "45", "30", "45"] },
        { param: "SPM (Variable)", values: ["35-65", "45-90", "30-50", "35-70", "25-45", "30-60", "22-40", "30-50", "20-35", "30-50"] },
        { param: "Die Height (mm)", values: ["400", "350", "450", "400", "500", "450", "550", "450", "550", "450"] },
        { param: "Area of Slide (mm)", values: ["1430x520", "1430x520", "1560x580", "1560x580", "1850x650", "1850x650", "2100x700", "2100x700", "2100x800", "2100x800"] },
        { param: "Area of Bolster (mm)", values: ["1880x680", "1880x680", "2040x760", "2040x760", "2420x840", "2420x840", "2700x920", "2700x920", "2700x940", "2700x940"] },
        { param: "Bolster Thickness (mm)", values: ["150", "150", "160", "160", "170", "170", "180", "180", "200", "200"] },
        { param: "Main Motor (Fixed / Var)", values: ["10HP / 15HP", "10HP / 15HP", "15HP / 20HP", "15HP / 20HP", "20HP / 25HP", "20HP / 25HP", "25HP / 30HP", "25HP / 30HP", "30HP / 40HP", "30HP / 40HP"] },
        { param: "Overall Height (mm)", values: ["3098", "3013", "3378", "3293", "3730", "3730", "4138", "4138", "4368", "4218"] },
        { param: "Accuracy Standard", values: ["JIS-B-6402 GR-1", "JIS-B-6402 GR-1", "JIS-B-6402 GR-1", "JIS-B-6402 GR-1", "JIS-B-6402 GR-1", "JIS-B-6402 GR-1", "JIS-B-6402 GR-1", "JIS-B-6402 GR-1", "JIS-B-6402 GR-1", "JIS-B-6402 GR-1"] }
      ]
    },
    {
      id: "shearing",
      name: "Over Crank Shearing",
      badge: "1270 - 3100 mm MS",
      image: "./images/products/p13.jpg",
      chartImage: "./images/products/over-crank-shearing-machine-2.jpg",
      rfqOption: "Over Crank Shearing Machine",
      subtitle: "Mechanical over-crank guillotine shear for cutting mild steel plates, sheets, aluminum, and strips up to 12 mm MS.",
      columns: ["REW O1250", "REW O2000", "REW O2500", "REW H2000", "REW H2500", "REW H3000"],
      highlightKeys: [
        { label: "Shearing Length", row: "Shearing Length MS (mm)", unit: "mm" },
        { label: "MS Thickness", row: "Shearing Thickness MS (mm)", unit: "mm" },
        { label: "Blade Size", row: "Size of Blades (mm)", unit: "mm" },
        { label: "Back Gauge", row: "Max. Back Gauge Gap (mm)", unit: "mm" },
        { label: "Motor Power", row: "Required HP / 1440 RPM", unit: "HP" },
        { label: "Speed", row: "Strokes / Min", unit: "SPM" }
      ],
      rows: [
        { param: "Shearing Length MS (mm)", values: ["1270 / 1525", "2050", "2540", "2050", "2540", "3100"] },
        { param: "Shearing Thickness MS (mm)", values: ["6 / 8", "6 / 8", "6 / 8", "10 / 12", "10 / 12", "10 / 12"] },
        { param: "Size of Blades (mm)", values: ["1270x75x23", "2050x75x23", "2540x75x23", "2050x100x23", "2540x100x23", "3100x100x23"] },
        { param: "Blade Segments", values: ["2", "4", "4", "4", "4", "6"] },
        { param: "Max. Back Gauge Gap (mm)", values: ["20-500", "20-600", "20-600", "20-600", "20-600", "20-600"] },
        { param: "Max. Front Gauge Gap (mm)", values: ["600", "750", "750", "750", "750", "750"] },
        { param: "Strokes / Min", values: ["40 / 35", "40 / 35", "40 / 35", "35 / 30", "35 / 30", "35 / 30"] },
        { param: "Required HP / 1440 RPM", values: ["10", "15", "20", "25", "25", "30"] }
      ]
    },
    {
      id: "press-brake",
      name: "Mechanical Press Brake",
      badge: "20T - 200T | Up to 3125 mm",
      image: "./images/products/p14.jpg",
      chartImage: "./images/products/mechanical-press-brake-machine-2.jpg",
      rfqOption: "Mechanical Press Brake Machine",
      subtitle: "Flywheel-and-crank mechanical press brake designed for repetitive sheet metal and plate bending across 11 models.",
      columns: [
        "MP8 215 (20T)", "MP8 229 (25T)", "MP8 620 (65T)", "MP8 825 (80T)",
        "MP8 1025 (100T)", "MP8 1031 (100T)", "MP8 1225 (120T)", "MP8 1231 (125T)",
        "MP8 1420 (140T)", "MP8 1531 (150T)", "MP8 2031 (200T)"
      ],
      highlightKeys: [
        { label: "Capacity", row: "Capacity (Tons)", unit: "T" },
        { label: "Bending Cap.", row: "Bending Cap. (L x Thk mm)", unit: "mm" },
        { label: "Stroke", row: "Stroke Length (mm)", unit: "mm" },
        { label: "Die Space", row: "Die Space (mm)", unit: "mm" },
        { label: "Main Motor", row: "Main Motor (H.P.)", unit: "HP" },
        { label: "Speed", row: "Strokes / Min", unit: "SPM" }
      ],
      rows: [
        { param: "Capacity (Tons)", values: ["20", "25", "65", "80", "100", "100", "120", "125", "140", "150", "200"] },
        { param: "Bending Cap. (L x Thk mm)", values: ["1525x1.6", "2030x1.6", "2030x4", "2540x4", "2540x5", "3125x4", "2540x5", "3125x5", "2030x8", "3125x6", "3125x8"] },
        { param: "Dist. Between Housing (mm)", values: ["990", "1220", "1220", "1700", "1700", "1700", "1700", "1700", "1420", "1900", "1900"] },
        { param: "Stroke Length (mm)", values: ["50", "50", "75", "75", "75", "75", "75", "75", "75", "75", "75"] },
        { param: "Strokes / Min", values: ["30", "30", "30", "30", "25", "25", "25", "25", "25", "25", "20"] },
        { param: "Shut Height (mm)", values: ["200", "200", "220", "220", "275", "275", "275", "275", "275", "275", "275"] },
        { param: "Die Space (mm)", values: ["1525x125", "2030x150", "2030x200", "2540x200", "2540x254", "3125x200", "2540x254", "3125x254", "2030x254", "3125x254", "3125x254"] },
        { param: "Main Motor (H.P.)", values: ["3", "5", "7.5", "10", "15", "15", "20", "20", "25", "25", "30"] },
        { param: "Approx. Weight (Kgs)", values: ["2150", "2450", "3300", "5500", "6900", "7800", "8300", "8900", "6500", "9400", "12500"] }
      ]
    }
  ],

  machineCatalog: [
    {
      name: "H-Type / Pillar Type Power Press",
      category: "mechanical",
      categoryLabel: "Mechanical",
      range: "30T - 300T",
      tag: "Core Line",
      image: "./images/products/p2.jpg",
      featured: true,
      seriesId: "h-frame",
      rfqOption: "H-Frame / Pillar Power Press (30T-300T)",
      specsSummary: "Stroke 76-225 mm | Bed 450x450 to 1200x1200 mm | 3-30 HP",
      desc: "Closed H-shaped frame designed for high-load operations including heavy stamping, automobile body parts, deep drawing, and large sheet fabrication."
    },
    {
      name: "Double Crank Cross Shaft Power Press",
      category: "mechanical",
      categoryLabel: "Mechanical",
      range: "110T - 300T",
      tag: "JIS-B-6402 GR-1",
      image: "./images/products/p11.jpg",
      featured: true,
      seriesId: "double-crank",
      rfqOption: "Double Crank Cross Shaft Press (110T-300T)",
      specsSummary: "Bolster up to 2700x940 mm | Twin Crank | 10-40 HP",
      desc: "Combines a double crank mechanism with cross-shaft drive for progressive die work, automobile components, and large fabrication."
    },
    {
      name: "C-Type / Inclinable Power Press",
      category: "mechanical",
      categoryLabel: "Mechanical",
      range: "10T - 150T",
      tag: "Gap Frame",
      image: "./images/products/p1.jpg",
      featured: false,
      seriesId: "c-frame",
      rfqOption: "C-Frame / Inclinable Power Press (10T-150T)",
      specsSummary: "Stroke 50-150 mm | Bed 325x500 to 760x1100 mm | 30-55 SPM",
      desc: "C-shaped gap-frame mechanical press providing easy access to the working area for sheet metal, hardware, and utensil production."
    },
    {
      name: "Cross Shaft Power Press",
      category: "mechanical",
      categoryLabel: "Mechanical",
      range: "35T - 250T",
      tag: "NG / HG / SG",
      image: "./images/products/p10.jpg",
      featured: false,
      seriesId: "cross-shaft",
      rfqOption: "Cross Shaft Power Press (35T-250T)",
      specsSummary: "Up to 200 SPM (NG) | Bolster up to 1500x900 mm",
      desc: "Crank and cross-shaft drive mechanism providing smooth power transmission across punching, blanking, embossing, and bending."
    },
    {
      name: "H-Type Pneumatic Power Press",
      category: "pneumatic",
      categoryLabel: "Pneumatic",
      range: "30T - 300T",
      tag: "Air Clutch",
      image: "./images/products/p4.jpg",
      featured: false,
      seriesId: "h-pneumatic",
      rfqOption: "H-Frame Pneumatic Power Press (30T-300T)",
      specsSummary: "5.5 kg/cm2 clutch | 3-30T die cushion | 30-50 SPM",
      desc: "Uses compressed air clutch control combined with a rigid H-shaped frame for controlled force application and steady production cycles."
    },
    {
      name: "C-Type Pneumatic Power Press",
      category: "pneumatic",
      categoryLabel: "Pneumatic",
      range: "10T - 150T",
      tag: "Air Clutch",
      image: "./images/products/p3.jpg",
      featured: false,
      seriesId: "c-pneumatic",
      rfqOption: "C-Frame Pneumatic Power Press (10T-150T)",
      specsSummary: "5.5 kg/cm2 clutch | 1.6-15T cushion | 30-55 SPM",
      desc: "Compact C-shaped gap frame with three-side access and pneumatic clutch control for small to medium-sized stamped parts."
    },
    {
      name: "Over Crank Shearing Machine",
      category: "shearing",
      categoryLabel: "Shears & Brakes",
      range: "1270 - 3100 mm",
      tag: "Up to 12 mm MS",
      image: "./images/products/p13.jpg",
      featured: false,
      seriesId: "shearing",
      rfqOption: "Over Crank Shearing Machine",
      specsSummary: "6/8 mm & 10/12 mm MS | 2-6 blade segments | 10-30 HP",
      desc: "Heavy-duty mechanical over-crank machine for straight-line cutting of mild steel plates, sheets, aluminum, and strips."
    },
    {
      name: "Mechanical Press Brake Machine",
      category: "shearing",
      categoryLabel: "Shears & Brakes",
      range: "20T - 200T",
      tag: "Up to 3125 mm",
      image: "./images/products/p14.jpg",
      featured: false,
      seriesId: "press-brake",
      rfqOption: "Mechanical Press Brake Machine",
      specsSummary: "1.6 to 8 mm plate bending | 11 published MP8 models",
      desc: "Operates using a flywheel-and-crank mechanical drive for high-speed repetitive sheet and plate bending into cabinets and panels."
    },
    {
      name: "Straight Side Single Crank Power Press",
      category: "custom",
      categoryLabel: "Custom & Hydraulic",
      range: "Custom Specification",
      tag: "Call / Email",
      image: "./images/products/p9.jpg",
      featured: false,
      seriesId: null,
      rfqOption: "Straight Side Single Crank / Hydraulic Press",
      specsSummary: "Closed straight-side frame | Call +91 8146100090 for specs",
      desc: "Closed straight-side frame with a single crank mechanism for automobile components, electrical hardware, and progressive die production."
    },
    {
      name: "Hydraulic Power Press",
      category: "custom",
      categoryLabel: "Custom & Hydraulic",
      range: "C, H, 4-Column & Pillar",
      tag: "Call / Email",
      image: "./images/products/p12.jpg",
      featured: false,
      seriesId: null,
      rfqOption: "Straight Side Single Crank / Hydraulic Press",
      specsSummary: "Automatic & semi-automatic | Call +91 8146100090 for specs",
      desc: "Hydraulic cylinder-and-piston press available in C-Frame, H-Frame, Four-Column, and Pillar configurations for heavy forming."
    },
    {
      name: "Hydraulic Shearing Machine",
      category: "custom",
      categoryLabel: "Custom & Hydraulic",
      range: "MS, SS & Aluminum",
      tag: "Call / Email",
      image: "./images/products/p15.jpg",
      featured: false,
      seriesId: null,
      rfqOption: "Over Crank Shearing Machine",
      specsSummary: "Controlled hydraulic blade force | Call +91 8146100090 for specs",
      desc: "Hydraulic cutting machine delivering controlled blade force across mild steel, stainless steel, and aluminum sheet service centers."
    }
  ],

  plantPhotos: [
    { src: "./images/infrastructure/infra1-enhanced.jpg", caption: "Royal Engg. Works (Regd.) manufacturing plant exterior in Vishwakarma Town, Ludhiana" },
    { src: "./images/infrastructure/infra11.jpg", caption: "Heavy-duty steel H-frame press bodies fabricated in the workshop bay" },
    { src: "./images/infrastructure/infra5.jpg", caption: "In-house lathe turning of press shaft and cylindrical assemblies" },
    { src: "./images/infrastructure/infra8.jpg", caption: "Precision boring setup on heavy press frame components" },
    { src: "./images/infrastructure/infra18.jpg", caption: "Radial drilling operations on machined press steel parts" },
    { src: "./images/infrastructure/infra28.jpg", caption: "Machined cast bull gear with center bore ready for drive assembly" },
    { src: "./images/infrastructure/infra16.jpg", caption: "Cast-iron press flywheels staged prior to balancing and guarding" },
    { src: "./images/site/repair.jpg", caption: "Precision-cut helical gears and forged eccentric hubs on the assembly floor" }
  ]
};
