// Scene four's measured geometry — mapped cleanly to Barath Kishor S C's
// real resume projects, GitHub repositories, certifications, and workshops.
//
// Coordinates are reference-frame pixels (1600x900). fitCover() maps the frame
// onto the viewport the way the amphitheatre plate shader does, so DOM cards
// and the WebGL room never drift apart.

export const FRAME = [1600, 900];

export const CARDS = [
  // ---- 3 Featured Resume Projects -----------------------------------------
  {
    id: 'wearable',
    ext: 'svg',
    kind: 'image',
    badge: '01 · IoT Project',
    title: 'Integrated Wearable Device',
    subtitle: 'ESP32 · Safety Monitoring · Sensors',
    box: [566, 48, 468, 264],
    depth: 0.55,
    tint: [0.85, 0.22, 0.16],
    year: '2025–26',
    summary:
      'Engineered an IoT-based wearable safety device integrating heart rate, SpO₂, body temperature, motion, and gas sensors with an ESP32 for real-time monitoring, fatigue detection, wireless alerts, and enhanced industrial worker safety.',
    tags: ['ESP32', 'Heart Rate & SpO₂', 'Temp & Gas Sensors', 'Motion Detection', 'Wireless Alerts'],
  },
  {
    id: 'energy_meter',
    kind: 'image',
    badge: '02 · IoT Project',
    title: 'Smart Energy Meter',
    subtitle: 'ESP32 · Blynk IoT · Power Sensing',
    box: [110, 128, 405, 228],
    depth: 0.35,
    tint: [0.95, 0.55, 0.18],
    year: '2025–26',
    summary:
      'Designed and developed an ESP32-based Smart Energy Meter integrating voltage, current, and power sensing with Blynk IoT dashboard for real-time energy monitoring, data logging, threshold-based alerts, and improved energy efficiency.',
    tags: ['ESP32', 'Voltage & Current', 'Blynk IoT', 'Data Logging', 'Threshold Alerts'],
  },
  {
    id: 'portfolio_web',
    kind: 'image',
    badge: '03 · Web Project',
    title: 'Portfolio Platform',
    subtitle: 'HTML5 · CSS3 · JavaScript · Netlify',
    box: [1084, 128, 405, 228],
    depth: 0.35,
    tint: [0.88, 0.28, 0.22],
    year: '2026',
    summary:
      'Developed a responsive portfolio website using HTML5, CSS3, and JavaScript showcasing development projects. Implemented modern design principles with mobile-first layout and deployed on Netlify.',
    tags: ['HTML5', 'CSS3', 'JavaScript', 'Mobile-First', 'Netlify'],
    link: 'https://barathkishorsc.netlify.app',
    linkLabel: 'Visit Live Portfolio ↗',
    repoLink: 'https://github.com/barathkishorsc/barathkishorsc.github.io',
    repoLabel: 'GitHub Repo ↗',
  },

  // ---- Middle Flanks: Certifications --------------------------------------
  {
    id: 'cert_kec',
    kind: 'glass',
    badge: 'Certification · 2025',
    title: 'PCB Design & Fabrication',
    subtitle: 'Kongu Engineering College',
    box: [110, 396, 355, 134],
    depth: 0.22,
    tint: [0.92, 0.42, 0.18],
    year: '2025',
    summary:
      'Certified in PCB Design & Fabrication at Kongu Engineering College (2025), covering schematic capture, layout rules, trace routing, and fabrication workflow.',
    tags: ['PCB Layout', 'Fabrication', 'KEC · 2025'],
  },
  {
    id: 'cert_unistring',
    kind: 'glass',
    badge: 'Certification · 2026',
    title: 'Electronic PCB & Hardware Product Dev',
    subtitle: 'Unistring Tech Solutions',
    box: [1135, 396, 355, 134],
    depth: 0.22,
    tint: [0.90, 0.22, 0.18],
    year: '2026',
    summary:
      'Certified in Electronic PCB and Hardware Product Development with Unistring Tech Solutions (2026), bridging schematic design into real product-ready hardware.',
    tags: ['Hardware Product Dev', 'PCB Design', 'Unistring · 2026'],
  },

  // ---- Lower Arc: Workshops + Verified GitHub Repositories ----------------
  {
    id: 'ws_auto',
    kind: 'glass',
    badge: 'Workshop · 2026',
    title: 'Automotive Protocols',
    subtitle: 'Forge, KCT Tech Park',
    box: [120, 566, 265, 120],
    depth: 0.72,
    tint: [0.95, 0.56, 0.20],
    year: '2026',
    summary:
      'Hands-on workshop on Automotive Protocols conducted at Forge, KCT Tech Park (2026), exploring modern embedded communication systems in automotive electronics.',
    tags: ['Automotive', 'Embedded Comms', 'Forge · KCT'],
  },
  {
    id: 'gh_ecommerce',
    kind: 'glass',
    badge: 'GitHub · JavaScript',
    title: 'Ecommerce Project',
    subtitle: 'Frontend + Backend Repos',
    box: [415, 566, 265, 120],
    depth: 0.76,
    tint: [0.92, 0.30, 0.22],
    year: 'GitHub',
    summary:
      'Public JavaScript e-commerce project split across dedicated frontend and backend repositories on GitHub, alongside the Full-Stack web course repository.',
    tags: ['JavaScript', 'Frontend', 'Backend', 'Full-Stack'],
    link: 'https://github.com/barathkishorsc/Ecommerce-Project',
    linkLabel: 'Frontend Repo ↗',
    repoLink: 'https://github.com/barathkishorsc/Ecommerce-Project-Backend',
    repoLabel: 'Backend Repo ↗',
  },
  {
    id: 'gh_campus',
    kind: 'glass',
    badge: 'GitHub · Web',
    title: 'Campus360 ERP',
    subtitle: 'campus360erp.github.io',
    box: [920, 566, 265, 120],
    depth: 0.76,
    tint: [0.95, 0.48, 0.22],
    year: 'GitHub',
    summary:
      'Public Campus360 ERP web project hosted on GitHub under @barathkishorsc.',
    tags: ['Web App', 'GitHub Pages', 'Open Source'],
    link: 'https://github.com/barathkishorsc/campus360erp.github.io',
    linkLabel: 'View on GitHub ↗',
  },
  {
    id: 'ws_altium',
    kind: 'glass',
    badge: 'Workshop · 2025',
    title: 'Altium PCB Design',
    subtitle: 'Kongu Engineering College',
    box: [1215, 566, 265, 120],
    depth: 0.72,
    tint: [0.85, 0.34, 0.20],
    year: '2025',
    summary:
      'Practical Altium Designer PCB Design workshop at Kongu Engineering College (2025), building multi-layer layout fluency and production-ready board outputs.',
    tags: ['Altium Designer', 'PCB Routing', 'KEC · 2025'],
  },
];

// the central figure: crop box in frame px (his lighting is baked in)
export const PERSON = { x: 718, y: 483, w: 160, h: 335 };

// the floor's lit ellipses (centre x, centre y, rx, ry) and the overhead ring
export const FLOOR_OUT = [798, 735, 372, 80];
export const FLOOR_IN = [798, 741, 240, 57];
export const RING = [802, 34, 392, 148];

/** Cover-fit the reference frame onto a viewport. */
export function fitCover(w, h) {
  const s = Math.max(w / FRAME[0], h / FRAME[1]);
  return { s, ox: (w - FRAME[0] * s) / 2, oy: (h - FRAME[1] * s) / 2 };
}

// Portrait recomposition: keeps all 3 featured projects prominently stacked
// with the two public GitHub repos below.
export const PORTRAIT = new Map([
  [0, { cx: 0.50, cy: 0.21, w: 0.84 }],   // Wearable
  [1, { cx: 0.50, cy: 0.39, w: 0.78 }],   // Smart Energy Meter
  [2, { cx: 0.50, cy: 0.57, w: 0.78 }],   // Portfolio Platform
  [6, { cx: 0.26, cy: 0.77, w: 0.46 }],   // Ecommerce Project
  [7, { cx: 0.74, cy: 0.77, w: 0.46 }],   // Campus360 ERP
]);
