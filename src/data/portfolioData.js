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
  { id: 'all', label: 'All', count: '04' },
  { id: 'mobile-apps', label: 'Mobile Apps', count: '01' },
  { id: 'web-apps', label: 'Web Apps', count: '03' },
  { id: 'infra-tools', label: 'Infrastructure & P2P', count: '02' },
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
  },
  {
    id: 'campus-beam',
    index: '02',
    title: 'CampusBeam - Unlimited P2P & Offline File Sharing',
    categoryLabel: 'Web App · P2P & Edge Relay',
    categories: ['all', 'web-apps', 'infra-tools'],
    description:
      'Fast, ephemeral PC-to-phone and multi-device file transfer with zero file size limit (~40 KB payload). Uses WebRTC P2P, Cloudflare D1 signaling, 6-digit OTP pairing, QR scanner, and an offline Node.js Wi-Fi drop mode.',
    tags: ['WebRTC', 'Cloudflare Pages', 'D1 SQL', 'Node.js'],
    image: '/images/campus-beam-ss.webp',
    imageAlt: 'Preview of CampusBeam P2P and offline file sharing platform',
    liveUrl: 'https://campus-beam.pages.dev/',
    githubUrl: 'https://github.com/user-9967/campus-beam',
    metrics: ['Zero Size Limit', '6-Digit & QR Pairing', 'Ephemeral Auto-Wipe'],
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
  },
  {
    id: 'unifix',
    index: '04',
    title: 'UniFix - Electronics Repair Service Web Platform',
    categoryLabel: 'Web Platform · Service Operations',
    categories: ['all', 'web-apps', 'infra-tools'],
    description:
      'A professional service landing page and management platform for electronics repair and component-level installations with integrated scheduling.',
    tags: ['HTML5/CSS3', 'JavaScript', 'Netlify'],
    image: '/images/unifix-ss.webp',
    imageAlt: 'Screenshot preview of UniFix electronics repair service web platform',
    liveUrl: 'https://unifixx.netlify.app',
    githubUrl: 'https://github.com/user-9967/unifix',
    metrics: ['Integrated Scheduling', 'Component Diagnostics', 'Responsive Service UI'],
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
    label: 'NIKAR Mobile App',
    subtitle: 'How NIKAR tracks runs, food, and creates Instagram stories for athletes',
    stages: [
      {
        id: 'gps',
        step: '01',
        label: 'START & GPS LOCK',
        shortLabel: 'Open & Allow GPS',
        subtitle: 'Finds your exact outdoor spot',
        badge: 'Location',
        summary:
          'When you tap Run or Walk, NIKAR locks onto precise GPS satellites and filters out indoor signal jumps so your distance stays accurate.',
        highlights: ['GPS Permission Check', 'Live Map Pin', 'Filters Bad Jumps'],
      },
      {
        id: 'engine',
        step: '02',
        label: 'DAILY TRACKING',
        shortLabel: 'Run, Gym & Diet',
        subtitle: 'Pace, timer & food calories',
        badge: 'Tracking',
        summary:
          'Tracks real-time M:SS pace, gym workout time & calories burned, water intake, and automatically calculates protein/calories from food names.',
        highlights: ['M:SS Running Pace', 'Auto Food Calories', 'Gym Rest & Session Timer'],
      },
      {
        id: 'canvas',
        step: '03',
        label: 'STORY STUDIO',
        shortLabel: 'Photo & Video Story',
        subtitle: 'Strava-style route overlay',
        badge: 'Instagram',
        summary:
          'Drop your own photo or video behind your exact GPS route trail and share straight to Instagram Stories, WhatsApp, or save to Documents.',
        highlights: ['Unblurred Photo Overlay', 'Animated Route Trail', '1-Tap Android Share'],
      },
      {
        id: 'ci',
        step: '04',
        label: 'BACKUP & UPDATES',
        shortLabel: 'Auto-Save & Updates',
        subtitle: 'Safe history & new versions',
        badge: 'Updates',
        summary:
          'Saves your entire run, gym, and meal history automatically on your phone (with optional Google backup) and notifies you when a new version is ready.',
        highlights: ['Saved Run History', 'Daily Reminders', 'In-App Update Alert'],
      },
    ],
  },
  {
    id: 'campus-beam',
    label: 'CampusBeam P2P',
    subtitle: 'How CampusBeam beams any file size between PC and phone without cables',
    stages: [
      {
        id: 'chunk',
        step: '01',
        label: 'DROP FILES',
        shortLabel: 'Pick Any Files',
        subtitle: 'Photos, videos or folders',
        badge: 'No Limit',
        summary:
          'Drop one or multiple files of any size into CampusBeam. The page loads in ~40 KB so it opens fast even on weak campus Wi-Fi or 2G.',
        highlights: ['No File Size Limit', 'Fast 40 KB Load', 'Multi-File Ready'],
      },
      {
        id: 'signal',
        step: '02',
        label: 'PAIR DEVICES',
        shortLabel: '6-Digit Code or QR',
        subtitle: 'Instant phone-to-PC link',
        badge: 'Pairing',
        summary:
          'CampusBeam creates a clean 6-digit code and a scannable QR code so you can connect a phone camera or desktop browser in seconds.',
        highlights: ['6-Digit OTP Code', 'Google Lens QR', 'Offline Wi-Fi Drop'],
      },
      {
        id: 'pair',
        step: '03',
        label: 'DIRECT BEAM',
        shortLabel: 'Device-to-Device',
        subtitle: 'Direct encrypted transfer',
        badge: 'Transfer',
        summary:
          'Files stream directly from sender to receiver at full speed — skipping Bluetooth pairing issues and USB cables completely.',
        highlights: ['PC ↔ Phone Transfer', 'Encrypted Channel', 'Automatic Edge Relay'],
      },
      {
        id: 'wipe',
        step: '04',
        label: 'AUTO CLEANUP',
        shortLabel: 'Share & Forget',
        subtitle: 'Zero files left online',
        badge: 'Privacy',
        summary:
          'Seconds after your download finishes, temporary transfer chunks are automatically wiped so nothing stays stored on any server.',
        highlights: ['Zero Server Storage', 'Auto-Wiped After Use', '100% Private'],
      },
    ],
  },
  {
    id: 'system',
    label: 'Portfolio & Web',
    subtitle: 'How every web and mobile tool in this portfolio is crafted and shipped',
    stages: [
      {
        id: 'design',
        step: '01',
        label: 'DESIGN & STRUCTURE',
        shortLabel: 'Human-First UI',
        subtitle: 'Clean, accessible layout',
        badge: 'Design',
        summary:
          'Every project starts with clean contrast, responsive mobile-first layouts, and zero clutter so anyone can use it without instructions.',
        highlights: ['Paper-Cut & Swiss UI', 'Mobile-First Layout', 'Accessible Controls'],
      },
      {
        id: 'storage',
        step: '02',
        label: 'PRIVACY FIRST',
        shortLabel: 'Local Data & Safety',
        subtitle: 'Your data stays yours',
        badge: 'Security',
        summary:
          'Built with offline-ready device storage, input safety checks, and optional encrypted backups so tools work instantly without forced signups.',
        highlights: ['Works Offline', 'No Forced Logins', 'Safe Backups'],
      },
      {
        id: 'qa',
        step: '03',
        label: 'REAL DEVICE TESTING',
        shortLabel: 'Speed & Phone QA',
        subtitle: 'Tested on real hardware',
        badge: 'Quality',
        summary:
          'Images are compressed to lightweight WebP (~20 KB), and sensors (GPS, notifications, sharing) are tested on real Android phones.',
        highlights: ['Lightweight WebP', 'Real Android Testing', 'Fast 2G Loading'],
      },
      {
        id: 'deploy',
        step: '04',
        label: 'LIVE WORLDWIDE',
        shortLabel: 'Free & Instant Access',
        subtitle: 'Live on Edge & Releases',
        badge: 'Live',
        summary:
          'Shipped globally on Cloudflare Pages, Vercel, Netlify, and GitHub Releases so anyone can open or download for free.',
        highlights: ['Free Global Hosting', 'HTTPS Secure', 'One-Click Releases'],
      },
    ],
  },
];
