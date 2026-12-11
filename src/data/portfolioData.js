export const PROFILE = {
  firstName: 'ISMAIL',
  lastName: 'SHAH',
  role: 'Software & Web Developer | CS Undergraduate',
  bio: 'Building fast, clean web applications, secure user tools, and resilient IT infrastructure.',
  status: 'Available for Internships & Projects',
  email: 'shahismail192004@gmail.com',
  location: 'Mumbai, India',
  brand: 'IB products',
  links: {
    github: 'https://github.com/user-9967',
    linkedin: 'https://www.linkedin.com/in/ismail-shah-b179b5420?utm_source=share_via&utm_content=profile&utm_medium=member_android',
    resume: '/Ismail-Shah-Resume.pdf',
  },
};

export const PROJECT_TABS = [
  { id: 'all', label: 'All', count: '06' },
  { id: 'mobile-apps', label: 'Mobile Apps', count: '01' },
  { id: 'web-apps', label: 'Web Apps', count: '03' },
  { id: 'jp-staffing', label: 'JP Staffing', count: '03' },
];

export const PROJECTS = [
  {
    id: 'nikar',
    index: '01',
    title: 'NIKAR - Minimalist Fitness & GPS Running App',
    categoryLabel: 'Android App · Capacitor & React',
    categories: ['all', 'mobile-apps'],
    description:
      'A Greek-inspired minimalist fitness, running, walking, gym, and diet app for Android featuring high-accuracy GPS route tracking, M:SS pace telemetry, auto food nutrition math, daily notifications, and Strava-style Photo/Video Story export.',
    tags: ['React', 'Capacitor 9', 'Leaflet', 'Android CI'],
    image: '/images/nikar-ss.webp',
    imageAlt: 'Preview of NIKAR Android fitness and GPS tracking app',
    liveUrl: 'https://github.com/user-9967/Nikar/releases',
    githubUrl: 'https://github.com/user-9967/Nikar',
    ctaLabel: 'Download APK',
    metrics: ['Live GPS & M:SS Pace', 'Photo/Video Story Export', 'In-App Auto-Updater'],
    specs: [
      { label: 'Target', value: 'Android 10+ APK' },
      { label: 'Telemetry', value: 'GPS Filter · M:SS Pace' },
      { label: 'Exports', value: '9:16 Photo & Video' },
    ],
  },
  {
    id: 'campus-beam',
    index: '02',
    title: 'CampusBeam - Unlimited P2P & Offline File Sharing',
    categoryLabel: 'Web App · P2P & Edge Relay',
    categories: ['all', 'web-apps'],
    description:
      'Fast, ephemeral PC-to-phone and multi-device file transfer with zero file size limit (~40 KB payload). Uses WebRTC P2P, Cloudflare D1 signaling, 6-digit OTP pairing, QR scanner, and an offline Node.js Wi-Fi drop mode.',
    tags: ['WebRTC', 'Cloudflare Pages', 'D1 SQL', 'Node.js'],
    image: '/images/campus-beam-ss.webp',
    imageAlt: 'Preview of CampusBeam P2P and offline file sharing platform',
    liveUrl: 'https://campus-beam.pages.dev/',
    githubUrl: 'https://github.com/user-9967/campus-beam',
    metrics: ['Zero Size Limit', '6-Digit & QR Pairing', 'Ephemeral Auto-Wipe'],
    specs: [
      { label: 'Transport', value: 'WebRTC + Edge Fallback' },
      { label: 'Bundle', value: '~40 KB Ultra-Light' },
      { label: 'Pairing', value: '6-Digit OTP · Lens QR' },
    ],
  },
  {
    id: 'linkflow',
    index: '03',
    title: 'LinkFlow - Personal Link Organizer',
    categoryLabel: 'Web App · Local Security Utility',
    categories: ['all', 'web-apps'],
    description:
      'A high-performance, e-ink-inspired personal link manager featuring secure master-password authentication, persistent local storage, section categorization, and JSON backup/restore.',
    tags: ['JavaScript', 'LocalStorage', 'Vercel'],
    image: '/images/linkflow-ss.webp',
    imageAlt: 'Screenshot preview of LinkFlow personal link organizer interface',
    liveUrl: 'https://linkkflow.vercel.app',
    githubUrl: 'https://github.com/user-9967/LINKKFLOW',
    metrics: ['Zero-Backend Persistence', 'Master-Password Lock', 'JSON Snapshot Export'],
    specs: [
      { label: 'Storage', value: 'LocalStorage Vault' },
      { label: 'Security', value: 'Master-Password Gate' },
      { label: 'Backup', value: 'JSON Import / Export' },
    ],
  },
  {
    id: 'export-dashboard',
    index: '04',
    title: 'Global Buyer Discovery & Outreach Dashboard',
    categoryLabel: 'JP Staffing Assignment · Python Web App',
    categories: ['all', 'web-apps', 'jp-staffing'],
    description:
      'Full-stack buyer prospecting dashboard built for the JP Staffing selection assignment. Scrapes US wholesale buyers from Google Maps via Playwright, extracts contact emails, classifies B2B vs. personal accounts with Gemini 2.0 Flash, and runs duplicate-safe SMTP campaigns.',
    tags: ['Python', 'Playwright', 'Gemini 2.0', 'SMTP & CSV'],
    image: '/images/export-dashboard-ss.webp',
    imageAlt: 'Preview banner of Global Buyer Discovery and Outreach Dashboard showing KPIs, 3-line trend chart, and buyer table',
    liveUrl: '', // Paste deployed live demo URL here when hosted
    githubUrl: '', // Paste GitHub repository URL here when published
    addressLabel: 'demo-sandbox · deploy slot open',
    metrics: ['Real-Time Maps Scraper', 'B2B AI Classification', 'Sent-Log Deduplication'],
    specs: [
      { label: 'Backend', value: 'Python HTTPServer · ThreadPool' },
      { label: 'AI / Scrape', value: 'Playwright · Gemini 2.0 Flash' },
      { label: 'Campaigns', value: 'SMTP SSL · sent_log.csv Guard' },
    ],
    previewType: 'export-dashboard',
  },
  {
    id: 'autoapply-c2c',
    index: '05',
    title: 'AutoApply - Java Developer (C2C) AI Pipeline',
    categoryLabel: 'JP Staffing Assignment · Automation & LLM',
    categories: ['all', 'jp-staffing'],
    description:
      'Automated 24-hour LinkedIn C2C recruiter outreach pipeline built for the JP Staffing API task. Uses a persistent Playwright browser profile, extracts structured recruiter JSON via Groq Llama-3.1-8B (with regex fallback), deduplicates in SQLite, and emails HTML candidate submissions.',
    tags: ['Python', 'Playwright', 'Groq LLM', 'SQLite'],
    image: '/images/autoapply-c2c-ss.webp',
    imageAlt: 'Preview banner of AutoApply Java Developer C2C automation pipeline showing CLI trace and module specs',
    liveUrl: '', // Paste deployed worker/video URL here when hosted
    githubUrl: '', // Paste GitHub repository URL here when published
    addressLabel: 'cli-sandbox · deploy slot open',
    metrics: ['24h LinkedIn Search', 'Groq LLM + Regex', 'SQLite Recruiter Dedup'],
    specs: [
      { label: 'Query Scope', value: 'Last 24h (-bench -sales -W2)' },
      { label: 'Extractor', value: 'Groq llama-3.1-8b + Regex' },
      { label: 'Persistence', value: 'SQLite (autoapply.db) + SSL' },
    ],
    previewType: 'autoapply-c2c',
  },
  {
    id: 'ecole-ux',
    index: '06',
    title: 'Ecole Globale - Homepage UI/UX Audit & Wireframe',
    categoryLabel: 'JP Staffing Assignment · UI/UX Design',
    categories: ['all', 'jp-staffing'],
    description:
      'Three-page UX evaluation and above-the-fold wireframe redesign for Ecole Globale International Girls’ School. Diagnoses conversion blockers (immediate full-screen modal, low hero contrast, missing Grade selector) and prototypes a high-clarity parent admission flow.',
    tags: ['UI/UX Audit', 'Wireframing', 'Conversion UX', 'Accessibility'],
    image: '/images/ecole-ux-ss.webp',
    imageAlt: 'Preview banner of Ecole Globale UI/UX Audit and Above-the-Fold Wireframe Redesign',
    liveUrl: '', // Paste Figma / hosted case study URL here when live
    githubUrl: '', // Paste GitHub repository URL here when published
    addressLabel: 'ux-wireframe · deploy slot open',
    metrics: ['3-Page UX Audit', 'Above-the-Fold Wireframe', 'Zero-Popup Arrival'],
    specs: [
      { label: 'Audit Target', value: 'ecoleglobale.com Parent Flow' },
      { label: 'Core Fixes', value: 'Remove Blocker · Add Contact & Grade' },
      { label: 'Deliverable', value: '3-Page Audit + Wireframe Spec' },
    ],
    previewType: 'ecole-ux',
  },
];

export const CAPABILITIES = [
  {
    id: 'cap-web',
    index: '01',
    discipline: 'SOFTWARE',
    title: 'Full-Stack Web Development',
    summary: 'Reactive interfaces, client-side state, and modern web utilities',
    description:
      'Building reactive interfaces, client-side state management, and modern web utilities using semantic web standards and clean component architecture.',
    highlights: [
      'Component-driven UI engineering with React, Next.js, and modern JavaScript (ES6+)',
      'Persistent client-side state management, LocalStorage architecture, and JSON data portability',
      'Performance-first responsive layouts with high-contrast accessibility and clean semantic HTML',
    ],
    stack: ['JavaScript', 'Python', 'React', 'Next.js'],
  },
  {
    id: 'cap-infra',
    index: '02',
    discipline: 'NETWORKING',
    title: 'IT Infrastructure & LAN Configuration',
    summary: 'Workstation deployment, structured cabling, and 99%+ lab uptime',
    description:
      'Workstation deployment, network setup, and maintenance ensuring 99%+ uptime across multi-node computer lab environments.',
    highlights: [
      'Structured LAN provisioning, IP allocation, switch configuration, and connectivity diagnostics',
      'End-to-end fleet maintenance across 30+ workstations with minimal operational downtime',
      'Preventive maintenance schedules and systematic fault isolation for lab equipment',
    ],
    stack: ['LAN Setup', 'TCP/IP', 'Workstations', '99%+ Uptime'],
  },
  {
    id: 'cap-hardware',
    index: '03',
    discipline: 'HARDWARE',
    title: 'Hardware Diagnostics & CHN Certification',
    summary: 'Component-level troubleshooting, OS deployment, and certified repair',
    description:
      'Component-level troubleshooting, OS deployment, and hardware repair certified by KJ Somaiya Private ITI.',
    highlights: [
      'Board and peripheral fault isolation, PSU/RAM/storage testing, and clean assembly',
      'Multi-OS imaging, driver provisioning, BIOS/UEFI tuning, and recovery workflows',
      'Certified in Computer Hardware & Networking (CHN) — Best Academic Performer',
    ],
    stack: ['CHN Certified', 'OS Deployment', 'Hardware Repair', 'KJ Somaiya ITI'],
  },
  {
    id: 'cap-data',
    index: '04',
    discipline: 'DATA & AUTOMATION',
    title: 'Data Handling & Scripting',
    summary: 'Relational databases, Python automation, and analytical reporting',
    description:
      'Database management, automated Python workflows, and structured data processing for clean operational insights.',
    highlights: [
      'Schema design, structured querying, and data integrity checks with SQL/MySQL',
      'Python scripting for repetitive workflow automation, parsing, and chart generation',
      'Visual reporting and spreadsheet modeling with Matplotlib and Excel',
    ],
    stack: ['SQL / MySQL', 'Python', 'Matplotlib', 'Excel'],
  },
];

export const EXPERIENCE_EDUCATION = [
  {
    id: 'exp-iti-trainee',
    type: 'EXPERIENCE',
    organization: 'KJ Somaiya Private ITI',
    role: 'Trainee Engineer (Computer Dept.)',
    period: 'Apr 2024 – Jul 2024',
    details:
      'Maintained 30+ workstations, configured LAN networks, and handled hardware/software troubleshooting.',
    badge: '30+ Workstations',
  },
  {
    id: 'edu-siws',
    type: 'EDUCATION',
    organization: 'S.I.W.S. College, Mumbai',
    role: 'B.Sc. in Computer Science (Semester 3 & ongoing)',
    period: 'Jun 2025 – Present',
    details:
      'Core undergraduate coursework spanning data structures, algorithms, relational databases, operating systems, and software engineering.',
    badge: 'Undergraduate CS',
  },
  {
    id: 'edu-iti-chn',
    type: 'CERTIFICATION',
    organization: 'KJ Somaiya Private ITI',
    role: 'Certificate in Computer Hardware & Networking (CHN)',
    period: 'Sep 2023 – Jul 2024',
    details: 'Awarded Best Academic Performer for excellence in computer hardware diagnostics, networking architecture, and practical lab systems.',
    badge: 'Best Academic Performer',
  },
];

export const LEADERSHIP_COMMUNITY = [
  {
    id: 'lead-siws-hackathon',
    type: 'LEADERSHIP',
    organization: 'S.I.W.S. College, Mumbai',
    role: 'Student In-Charge & Core Organizer (Intra-College Hackathon)',
    period: '2026',
    details:
      'Led logistics, participant workflows, and team scheduling; coordinated with faculty and student volunteers; designed promotional digital assets and event communication templates.',
    badge: 'Intra-College Hackathon',
  },
];

export const WORKFLOW_STAGES = [
  {
    id: 'code',
    step: '01',
    label: 'CODE & ARCHITECTURE',
    shortLabel: 'Code',
    command: 'git commit -m "feat: modular UI & state layer"',
    output: 'ESM bundle verified · React / JS / Python modules linted · 0 warnings',
    metrics: { latency: '14ms', integrity: '100%', layer: 'Client / Logic' },
    description: 'Authoring modular components, semantic markup, and predictable state logic.',
  },
  {
    id: 'storage',
    step: '02',
    label: 'LOCALSTORAGE & PROXY',
    shortLabel: 'LocalStorage / Proxy',
    command: 'linkflow.vault.serialize({ cipher: "local", backup: "json" })',
    output: 'Master-password gate active · LocalStorage synced · JSON snapshot checksum OK',
    metrics: { latency: '2ms', integrity: 'AES / Local', layer: 'Persistence' },
    description: 'Securing user tools with zero-latency client storage, schema validation, and portable backups.',
  },
  {
    id: 'infra',
    step: '03',
    label: 'INFRA & HARDWARE QA',
    shortLabel: 'Infra QA',
    command: 'net-diag --lan-check --workstations 30 --uptime-target 99',
    output: 'LAN packets 0% loss · Cross-device viewport & keyboard audit passed',
    metrics: { latency: '0.8ms', integrity: '99.4% Uptime', layer: 'System / Net' },
    description: 'Stress-testing performance across real hardware, networks, and constrained viewports.',
  },
  {
    id: 'deploy',
    step: '04',
    label: 'EDGE & MOBILE CI',
    shortLabel: 'Edge & Mobile',
    command: 'deploy --prod --target cloudflare,vercel,github-releases',
    output: 'campus-beam.pages.dev, linkkflow.vercel.app & NIKAR APK LIVE',
    metrics: { latency: '38ms TTFB', integrity: 'HTTP/3 TLS', layer: 'Production' },
    description: 'Shipping immutable web & Android builds globally with zero-config SSL.',
  },
];

export const WORKFLOW_PIPELINES = [
  {
    id: 'nikar',
    label: 'NIKAR App',
    subtitle: 'How NIKAR tracks runs, food, and creates Instagram stories for athletes',
    stages: [
      {
        id: 'gps',
        step: '01',
        label: 'START & GPS LOCK',
        shortLabel: 'Open & Allow GPS',
        layer: 'Location',
        summary:
          'When you tap Run or Walk, NIKAR locks onto your exact outdoor location and filters out bad indoor jumps so your distance stays accurate.',
        highlights: ['GPS Permission Prompt', 'Live Map Pin', 'Accurate Distance'],
      },
      {
        id: 'engine',
        step: '02',
        label: 'DAILY TRACKING',
        shortLabel: 'Run, Gym & Diet',
        layer: 'Daily Routine',
        summary:
          'Tracks real-time M:SS pace, gym workout duration & calories burned, water intake, and automatically calculates nutrition from food names.',
        highlights: ['M:SS Running Pace', 'Auto Food Calories', 'Gym Session Timer'],
      },
      {
        id: 'canvas',
        step: '03',
        label: 'STORY STUDIO',
        shortLabel: 'Photo & Video Story',
        layer: 'Instagram Share',
        summary:
          'Place your own photo or video behind your exact GPS route trail and share straight to Instagram Stories, WhatsApp, or save to your phone.',
        highlights: ['Crisp Photo Overlay', 'Animated Route Trail', '1-Tap Phone Share'],
      },
      {
        id: 'ci',
        step: '04',
        label: 'BACKUP & UPDATES',
        shortLabel: 'Auto-Save & Updates',
        layer: 'Phone & Releases',
        summary:
          'Saves your entire run, gym, and meal history automatically on your phone (with optional Google backup) and notifies you when a new update is ready.',
        highlights: ['Saved Run History', 'Daily Reminders', 'In-App Update Alert'],
      },
    ],
  },
  {
    id: 'campus-beam',
    label: 'CampusBeam P2P',
    subtitle: 'How CampusBeam transfers files between PC and phone without cables',
    stages: [
      {
        id: 'chunk',
        step: '01',
        label: 'DROP FILES',
        shortLabel: 'Pick Any Files',
        layer: 'Any Size',
        summary:
          'Drop one or multiple photos, videos, or folders into CampusBeam. The page is ultra-light (~40 KB) so it opens fast even on weak campus Wi-Fi.',
        highlights: ['No File Size Limit', 'Fast 40 KB Load', 'Multi-File Ready'],
      },
      {
        id: 'signal',
        step: '02',
        label: 'PAIR DEVICES',
        shortLabel: '6-Digit Code or QR',
        layer: 'Instant Link',
        summary:
          'CampusBeam creates an easy 6-digit code and a scannable QR code so you can link your phone camera or another laptop in seconds.',
        highlights: ['6-Digit Code', 'Google Lens QR', 'Offline Wi-Fi Drop'],
      },
      {
        id: 'pair',
        step: '03',
        label: 'DIRECT BEAM',
        shortLabel: 'Device-to-Device',
        layer: 'Direct Transfer',
        summary:
          'Files move straight from sender to receiver at full speed — skipping Bluetooth pairing headaches and USB cables completely.',
        highlights: ['PC ↔ Phone Transfer', 'Encrypted Transfer', 'Automatic Relay Fallback'],
      },
      {
        id: 'wipe',
        step: '04',
        label: 'AUTO CLEANUP',
        shortLabel: 'Share & Forget',
        layer: 'Privacy',
        summary:
          'Seconds after the download finishes, temporary transfer pieces are automatically cleared so nothing stays stored on any server.',
        highlights: ['Zero Server Storage', 'Auto-Wiped After Use', '100% Private'],
      },
    ],
  },
  {
    id: 'jp-staffing',
    label: 'JP Staffing Work',
    subtitle: 'How the buyer discovery, C2C outreach, and UX audit assignments work together',
    stages: [
      {
        id: 'find',
        step: '01',
        label: 'DISCOVER LEADS',
        shortLabel: 'Find Real Leads',
        layer: 'Search & Scrape',
        summary:
          'Automatically searches LinkedIn C2C job posts from the last 24 hours and US Google Maps business directories so teams start with fresh, real leads instead of outdated spreadsheets.',
        highlights: ['Past-24h Filter', 'Live Maps Discovery', 'Zero Manual Copy'],
      },
      {
        id: 'verify',
        step: '02',
        label: 'AI EXTRACTION',
        shortLabel: 'Verify & Classify',
        layer: 'AI Filtering',
        summary:
          'Reads unstructured posts and websites with Groq Llama-3.1 and Gemini AI to separate real B2B & US C2C contacts from invalid emails, personal Gmail accounts, and wrong locations.',
        highlights: ['Groq + Regex Fallback', 'B2B vs Personal Check', 'Email Validation'],
      },
      {
        id: 'dedup',
        step: '03',
        label: 'SAFE OUTREACH',
        shortLabel: 'Dedup & Send Mail',
        layer: 'Anti-Spam Guard',
        summary:
          'Checks SQLite and CSV campaign logs before sending any customized HTML submission or catalog brochure via SMTP, making sure the same recruiter or buyer is never emailed twice.',
        highlights: ['Zero Duplicate Sends', 'PDF Brochure / Resume', 'CSV Report Export'],
      },
      {
        id: 'ux',
        step: '04',
        label: 'UX CONVERSION',
        shortLabel: 'Clear Onboarding UX',
        layer: 'UI/UX Redesign',
        summary:
          'Audits user entry flows like Ecole Globale’s admission homepage to replace jarring popups and low-contrast menus with clean above-the-fold forms and direct action paths.',
        highlights: ['No Blocking Popups', 'Accessible Contrast', 'Interactive Sandboxes'],
      },
    ],
  },
  {
    id: 'system',
    label: 'Portfolio & Web',
    subtitle: 'How every app and website in this portfolio is planned and shipped',
    stages: [
      {
        id: 'design',
        step: '01',
        label: 'DESIGN & LAYOUT',
        shortLabel: 'Human-First UI',
        layer: 'Design',
        summary:
          'Every project starts with clean contrast, mobile-friendly layouts, and simple navigation so anyone can use it without a manual.',
        highlights: ['Clean Typography', 'Mobile-First Layout', 'Accessible Controls'],
      },
      {
        id: 'storage',
        step: '02',
        label: 'PRIVACY FIRST',
        shortLabel: 'Local Data & Safety',
        layer: 'Privacy',
        summary:
          'Built to work offline with instant on-device storage and safe backups so tools open immediately without forced signups.',
        highlights: ['Works Offline', 'No Forced Logins', 'Safe Backups'],
      },
      {
        id: 'qa',
        step: '03',
        label: 'REAL DEVICE CHECKS',
        shortLabel: 'Speed & Phone QA',
        layer: 'Quality',
        summary:
          'Images are compressed to lightweight WebP (~20 KB), and phone features (GPS, alerts, sharing) are tested on real Android devices.',
        highlights: ['Lightweight WebP', 'Real Android Testing', 'Fast 2G Loading'],
      },
      {
        id: 'deploy',
        step: '04',
        label: 'LIVE ACCESS',
        shortLabel: 'Free & Instant Access',
        layer: 'Live',
        summary:
          'Published globally on Cloudflare Pages, Vercel, Netlify, and GitHub Releases so anyone can open or download for free.',
        highlights: ['Free Global Hosting', 'HTTPS Secure', 'One-Click Releases'],
      },
    ],
  },
];
