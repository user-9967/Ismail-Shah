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
  { id: 'all', label: 'All', count: '02' },
  { id: 'web-apps', label: 'Web Apps', count: '02' },
  { id: 'infra-tools', label: 'Infrastructure Tools', count: '01' },
];

export const PROJECTS = [
  {
    id: 'linkflow',
    index: '01',
    title: 'LinkFlow - Personal Link Organizer',
    categoryLabel: 'Web App · Local Security Utility',
    categories: ['all', 'web-apps'],
    description:
      'A high-performance, e-ink-inspired personal link manager featuring secure master-password authentication, persistent local storage, section categorization, and JSON backup/restore.',
    tags: ['JavaScript', 'LocalStorage', 'Vercel'],
    image: '/images/linkflow-ss.png',
    imageAlt: 'Screenshot preview of LinkFlow personal link organizer interface',
    liveUrl: 'https://linkkflow.vercel.app',
    githubUrl: 'https://github.com/user-9967/LINKKFLOW ',
    metrics: ['Zero-Backend Persistence', 'Master-Password Lock', 'JSON Snapshot Export'],
  },
  {
    id: 'unifix',
    index: '02',
    title: 'UniFix - Electronics Repair Service Web Platform',
    categoryLabel: 'Web Platform · Service Operations',
    categories: ['all', 'web-apps', 'infra-tools'],
    description:
      'A professional service landing page and management platform for electronics repair and component-level installations with integrated scheduling.',
    tags: ['HTML5/CSS3', 'JavaScript', 'Netlify'],
    image: '/images/unifix-ss.png',
    imageAlt: 'Screenshot preview of UniFix electronics repair service web platform',
    liveUrl: 'https://unifixx.netlify.app',
    githubUrl: 'https://github.com/user-9967',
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
    label: 'VERCEL / NETLIFY EDGE',
    shortLabel: 'Edge Deploy',
    command: 'deploy --prod --target vercel,netlify --spa-fallback',
    output: 'Edge CDN propagated · linkkflow.vercel.app & unifixx.netlify.app LIVE',
    metrics: { latency: '38ms TTFB', integrity: 'HTTP/3 TLS', layer: 'Production' },
    description: 'Shipping immutable static builds globally with instant rollbacks and zero-config SSL.',
  },
];
