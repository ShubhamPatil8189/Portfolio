export interface ProjectItem {
  id: string;
  title: string;
  category: string;
  description: string;
  highlights: string[];
  stack: string[];
  githubUrl: string;
  liveUrl?: string;
  badge?: string;
  screenshots?: { label: string; src: string; caption: string }[];
  previewType: 'sage' | 'finsense' | 'log-agent' | 'pos-cafe' | 'inbox-iq';
}

export interface ExperienceItem {
  role: string;
  company: string;
  duration: string;
  stackTag: string;
  summary: string;
  contributions: string[];
  technologies: string[];
  recognition?: string;
}

export interface AchievementItem {
  title: string;
  metric: string;
  context: string;
  category: 'Hackathon' | 'Academic' | 'Engineering' | 'Leadership';
  highlight?: boolean;
}

export interface SkillCategory {
  id: string;
  title: string;
  subtitle: string;
  skills: string[];
}

export const PROFILE = {
  name: 'Shubham Patil',
  shortName: 'SP',
  roleHeadline: 'Building scalable backends, real-time systems, and resilient software.',
  subHeadline:
    'Information Technology undergraduate at PICT Pune (9.69 CGPA). I architect resilient APIs, distributed tooling, and full-stack software products from schema to production.',
  email: 'shubhampatil8189@gmail.com',
  phone: '+91 8799862585',
  githubUrl: 'https://github.com/ShubhamPatil8189',
  githubUsername: 'ShubhamPatil8189',
  linkedinUrl: 'https://www.linkedin.com/in/shubham-patil-bb2a072bb/',
  resumeUrl: '/Shubham_Patil_Resume.pdf',
  location: 'Pune, Maharashtra, India',
};

export const EDUCATION = [
  {
    institution: 'Pune Institute of Computer Technology (PICT)',
    degree: 'B.Tech in Information Technology',
    duration: 'Aug 2025 – June 2028',
    scoreLabel: 'CGPA',
    scoreValue: '9.69',
    note: 'Core focus on Data Structures & Algorithms, DBMS, Operating Systems, Computer Networks, and scalable software architecture.',
  },
  {
    institution: 'Government Polytechnic Nashik',
    degree: 'Diploma in Information Technology',
    duration: 'Sept 2022 – June 2025',
    scoreLabel: 'Percentage',
    scoreValue: '96.06%',
    note: 'Secured 129th State Merit Rank in Maharashtra Diploma Examinations across the state.',
  },
];

export const SKILL_CATEGORIES: SkillCategory[] = [
  {
    id: 'languages',
    title: 'Programming Languages',
    subtitle: 'Systems, backend services, and problem solving',
    skills: ['Java', 'C++', 'Python', 'JavaScript', 'SQL'],
  },
  {
    id: 'backend',
    title: 'Backend Development',
    subtitle: 'APIs, real-time event streams, ORM modeling, and auth',
    skills: [
      'Node.js',
      'Express.js',
      'REST APIs',
      'Socket.IO',
      'Server-Sent Events',
      'Prisma',
      'JWT Auth',
    ],
  },
  {
    id: 'frontend',
    title: 'Frontend Development',
    subtitle: 'Interactive interfaces, component systems, and dashboards',
    skills: ['React.js', 'Vite', 'Tailwind CSS', 'Recharts', 'HTML5 & CSS3'],
  },
  {
    id: 'databases',
    title: 'Databases & Vector Stores',
    subtitle: 'Relational, document, distributed SQL, and semantic retrieval',
    skills: ['PostgreSQL', 'MySQL', 'MongoDB', 'TiDB Cloud', 'ChromaDB', 'Firebase'],
  },
  {
    id: 'ml',
    title: 'Machine Learning & Data',
    subtitle: 'Automated pipelines, anomaly detection, and embeddings',
    skills: [
      'Google Gemini API',
      'LangGraph',
      'LangChain',
      'Scikit-learn',
      'Isolation Forest',
      'DBSCAN',
      'Sentence Transformers',
      'OpenAI / Ollama',
    ],
  },
  {
    id: 'devops',
    title: 'Developer Tools & DevOps',
    subtitle: 'Containerization, CI/CD pipelines, and cloud deployment',
    skills: [
      'Docker',
      'Kubernetes',
      'Jenkins',
      'GitHub Actions',
      'Git & GitHub',
      'Postman',
      'Vercel & Render',
    ],
  },
];

export const FEATURED_PROJECTS: ProjectItem[] = [
  {
    id: 'sage',
    title: 'SAGE — Software Supply Chain Risk Analyzer',
    category: 'Security Engineering · Full-Stack',
    badge: 'Flagship · MindSpark ’26',
    description:
      'Scans npm, PyPI, and Maven manifests up to 3 levels deep against a local PostgreSQL cache of 249k+ OSV vulnerabilities to surface CVE risks without slow live API lookups.',
    highlights: [
      'Local PostgreSQL CVE cache with 5-minute OSV delta sync & NVD CVSS enrichment',
      'EPSS exploitation probability scoring & CISA KEV prioritization',
      'Custom interactive SVG dependency graph + ReportLab PDF & CSV exports',
    ],
    stack: ['Python 3.12', 'PostgreSQL 17', 'React 19', 'ReportLab', 'OSV / NVD / EPSS'],
    githubUrl: 'https://github.com/ShubhamPatil8189/Software-Supply-Chain-Risk-Analyzer',
    previewType: 'sage',
    screenshots: [
      {
        label: 'Security Report',
        src: '/projects/sage-results.png',
        caption: 'Risk score breakdown, EPSS exploitation telemetry, and direct vs. transitive CVE attribution.',
      },
      {
        label: 'Dependency Graph',
        src: '/projects/sage-graph.png',
        caption: 'Custom SVG dependency graph highlighting vulnerable transitive paths and CVSS severity nodes.',
      },
      {
        label: 'Manifest Scanner',
        src: '/projects/sage-scanner.png',
        caption: 'Zero-storage manifest analyzer supporting npm, PyPI, and Maven.',
      },
      {
        label: 'Landing View',
        src: '/projects/sage-landing.png',
        caption: 'Open-source SCA entry flow backed by OSV, NVD, and CISA KEV.',
      },
    ],
  },
  {
    id: 'finsense',
    title: 'FinSense — Personal Financial Assistant',
    category: 'FinTech · Full-Stack · MERN',
    badge: 'Live Deployment',
    description:
      'Full-stack personal finance platform powered by Gemini 2.5 Flash that connects spending habits with mood context, projects future cashflow, and simplifies group splits.',
    highlights: [
      'Spend DNA profiling & mood-tagged impulse spending analysis',
      'Financial Twin simulator for 3–24 month cashflow projections',
      'Subscription waste scanner & minimum-transaction group settlement engine',
    ],
    stack: ['React 18', 'Tailwind CSS', 'Recharts', 'Node.js', 'Express 5', 'MongoDB', 'Gemini 2.5 Flash'],
    githubUrl: 'https://github.com/ShubhamPatil8189/FinSense',
    liveUrl: 'https://fin-sense-tau.vercel.app',
    previewType: 'finsense',
  },
  {
    id: 'log-agent',
    title: 'Production Log Investigation Agent',
    category: 'Observability · ML Pipelines',
    badge: 'LangGraph + ML',
    description:
      'Log intelligence platform that parses multi-format production logs, detects bursts using Isolation Forest, clusters incidents with DBSCAN, and produces Root Cause Analysis via LangGraph.',
    highlights: [
      'Parses JSON, Syslog, Apache/Nginx, and unstructured logs',
      'Isolation Forest anomaly detection, MiniLM embeddings, and DBSCAN clustering',
      'ChromaDB incident lookup + 5-node LangGraph RCA workflow over WebSockets',
    ],
    stack: ['Python', 'LangGraph', 'LangChain', 'Scikit-learn', 'ChromaDB', 'MongoDB', 'React 19', 'Docker'],
    githubUrl: 'https://github.com/ShubhamPatil8189/Production_Log_Investigation_Agent',
    previewType: 'log-agent',
  },
  {
    id: 'pos-cafe',
    title: 'POS for Cafe — Real-Time Restaurant Suite',
    category: 'Real-Time Systems · Full-Stack',
    badge: 'Odoo Hackathon Finalist',
    description:
      'Modular cafe POS platform across 17 REST API route groups that keeps Cashier terminals, Kitchen Displays, Table QR orders, and Customer screens synchronized in real time.',
    highlights: [
      'Socket.IO sync across Cashier POS, Kitchen Display (KDS), and Customer Display (CFD)',
      'Live table floor plan with auto-release worker for expired QR sessions',
      'Razorpay & dynamic UPI QR payments plus PDFKit / ExcelJS reports',
    ],
    stack: ['React 19', 'Tailwind v4', 'Node.js', 'Express 5', 'Prisma', 'MySQL / TiDB', 'Socket.IO', 'Razorpay'],
    githubUrl: 'https://github.com/ShubhamPatil8189/POS-Cafe---Odoo',
    previewType: 'pos-cafe',
  },
  {
    id: 'inbox-iq',
    title: 'InBox_IQ — Unified Smart Inbox',
    category: 'Cloud & Productivity · Backend',
    badge: 'Live · AWS Cloud Club',
    description:
      'Connects Gmail and Microsoft Outlook accounts into one real-time inbox that prioritizes urgent threads, extracts deadlines, and drafts tone-matched replies.',
    highlights: [
      'Google & Microsoft account sync with AES-256-GCM encrypted token storage',
      'Automated urgency triage (URGENT / IMPORTANT / NORMAL / LOW) & task extraction',
      'Live Server-Sent Events (SSE) updates & custom sender/keyword rules',
    ],
    stack: ['React 19', 'Tailwind CSS', 'Node.js', 'Express 5', 'MySQL', 'Gmail API', 'Microsoft Graph', 'SSE'],
    githubUrl: 'https://github.com/ShubhamPatil8189/Unified-Smart-Inbox',
    liveUrl: 'https://unifiedbox.vercel.app',
    previewType: 'inbox-iq',
  },
];

export const EXPERIENCES: ExperienceItem[] = [
  {
    role: 'Project Intern',
    company: 'AWS Cloud Club, PICT',
    duration: 'Feb 2026 – Apr 2026',
    stackTag: 'MERN Stack · Cloud & Automation',
    summary:
      'Engineered a Smart Inbox (InBox_IQ) consolidating messages across Gmail APIs and multi-platform accounts into a unified productivity workflow.',
    contributions: [
      'Built end-to-end Gmail API integration and multi-account synchronization pipelines to centralize fragmented email threads.',
      'Implemented automated urgency and importance classification to automatically surface critical communications and accelerate response times.',
      'Designed real-time Server-Sent Events (SSE) delivery and automated task extraction from unstructured email bodies.',
    ],
    technologies: ['React.js', 'Node.js', 'Express.js', 'Gmail API', 'SSE', 'LLM Classification'],
  },
  {
    role: 'Android Development Intern',
    company: 'Sumago Infotech Private Ltd.',
    duration: 'Jan 2025 – Jun 2025',
    stackTag: 'Android · Java / XML',
    summary:
      'Developed native Android applications in Java and XML, integrating backend REST APIs and Firebase services with a strong focus on reliability and UX.',
    contributions: [
      'Built responsive Java/XML Android interfaces and streamlined multi-screen user workflows for production client modules.',
      'Integrated RESTful APIs and Firebase services (authentication, real-time storage/sync) to power dynamic mobile features.',
      'Diagnosed UI bottlenecks and runtime edge cases through systematic debugging to improve application stability and responsiveness.',
    ],
    technologies: ['Java', 'Android SDK', 'XML', 'REST APIs', 'Firebase'],
    recognition: 'Awarded Best Performer of the Month (Feb 2025)',
  },
];

export const ACHIEVEMENTS: AchievementItem[] = [
  {
    title: 'COEP MindSpark ’26 Hackathon',
    metric: 'Runner-Up',
    context: 'Recognized at COEP MindSpark ’26 for engineering a production-grade software supply chain / full-stack engineering solution under competitive time constraints.',
    category: 'Hackathon',
    highlight: true,
  },
  {
    title: 'Odoo × Indus University Hackathon',
    metric: 'National Finalist',
    context: 'Selected as a finalist out of 878 teams and 2,500+ participants across India for building the real-time POS Cafe multi-interface system.',
    category: 'Hackathon',
    highlight: true,
  },
  {
    title: 'Maharashtra State Diploma Merit',
    metric: 'State Rank 129',
    context: 'Secured 129th State Rank in Maharashtra Diploma Examinations with 96.06% aggregate at Government Polytechnic Nashik.',
    category: 'Academic',
  },
  {
    title: 'B.Tech IT Academic Excellence',
    metric: '9.69 CGPA',
    context: 'Maintaining a 9.69 CGPA in B.Tech Information Technology at Pune Institute of Computer Technology (PICT).',
    category: 'Academic',
  },
  {
    title: 'Sumago Infotech Internship Award',
    metric: 'Best Performer',
    context: 'Awarded Best Performer of the Month (Feb 2025) during the Android Development Internship at Sumago Infotech Pvt. Ltd.',
    category: 'Engineering',
  },
  {
    title: 'Taluka Public Speaking',
    metric: '3× Winner',
    context: 'Won public speaking competitions three times at the Taluka level, honing technical communication and presentation clarity.',
    category: 'Leadership',
  },
];

export interface RepoArchiveFallback {
  name: string;
  description: string;
  html_url: string;
  homepage: string | null;
  language: string | null;
  stargazers_count: number;
  forks_count: number;
  pushed_at: string;
}

export const VERIFIED_REPO_HIGHLIGHTS: Record<string, string> = {
  TransitOps:
    'Next-gen fleet management platform with a 6-rule fuel anomaly detection engine, live Leaflet GPS trip interpolation, and 4-role RBAC.',
  'Software-Supply-Chain-Risk-Analyzer':
    'Open-source SCA tool scanning npm, PyPI & Maven manifests against a 249k+ OSV CVE cache with EPSS/KEV scoring and SVG dependency graphs.',
  Production_Log_Investigation_Agent:
    'Python + LangGraph production log investigator using Isolation Forest anomaly detection, MiniLM embeddings, DBSCAN correlation, and ChromaDB.',
  FinSense:
    'Personal finance assistant built with MERN + Gemini 2.5 Flash featuring Spend DNA, 3–24 month Financial Twin simulation, and group settlements.',
  'POS-Cafe---Odoo':
    'Odoo-inspired Cafe POS with 17 REST route groups, Socket.IO sync across Cashier/KDS/CFD, Razorpay payments, and PDF/Excel exports.',
  'Unified-Smart-Inbox':
    'InBox_IQ unifying Gmail & Outlook with automated urgency prioritization, task extraction, tone-aware replies, and SSE live updates.',
  'Civic-Voice':
    'Full-stack civic governance & scheme discovery platform with React, Node.js, and Python translation tooling.',
  'Ingredisense-':
    'Full-stack food ingredient & nutrition intelligence platform deployed on Vercel.',
  ExpenseManager:
    'Native Kotlin Android expense manager with visual analytics and clean local/mobile workflows.',
  TransparifyNGO:
    'Full-stack NGO donation and public transparency platform with Razorpay webhooks, verifiable PDF/QR receipts, inventory tracking, and Python analytics for fraud detection, trust scoring, and fund allocation.',
};

export const FALLBACK_GITHUB_REPOS: RepoArchiveFallback[] = [
  {
    name: 'Software-Supply-Chain-Risk-Analyzer',
    description: VERIFIED_REPO_HIGHLIGHTS['Software-Supply-Chain-Risk-Analyzer'],
    html_url: 'https://github.com/ShubhamPatil8189/Software-Supply-Chain-Risk-Analyzer',
    homepage: null,
    language: 'Python',
    stargazers_count: 0,
    forks_count: 0,
    pushed_at: '2026-12-16T18:29:42Z',
  },
  {
    name: 'TransitOps',
    description: VERIFIED_REPO_HIGHLIGHTS['TransitOps'],
    html_url: 'https://github.com/ShubhamPatil8189/TransitOps',
    homepage: null,
    language: 'JavaScript',
    stargazers_count: 0,
    forks_count: 0,
    pushed_at: '2026-12-16T18:14:10Z',
  },
  {
    name: 'Production_Log_Investigation_Agent',
    description: VERIFIED_REPO_HIGHLIGHTS['Production_Log_Investigation_Agent'],
    html_url: 'https://github.com/ShubhamPatil8189/Production_Log_Investigation_Agent',
    homepage: null,
    language: 'Python',
    stargazers_count: 0,
    forks_count: 0,
    pushed_at: '2026-10-20T16:35:03Z',
  },
  {
    name: 'FinSense',
    description: VERIFIED_REPO_HIGHLIGHTS['FinSense'],
    html_url: 'https://github.com/ShubhamPatil8189/FinSense',
    homepage: 'https://fin-sense-tau.vercel.app',
    language: 'JavaScript',
    stargazers_count: 0,
    forks_count: 0,
    pushed_at: '2026-09-22T17:50:02Z',
  },
  {
    name: 'POS-Cafe---Odoo',
    description: VERIFIED_REPO_HIGHLIGHTS['POS-Cafe---Odoo'],
    html_url: 'https://github.com/ShubhamPatil8189/POS-Cafe---Odoo',
    homepage: null,
    language: 'JavaScript',
    stargazers_count: 1,
    forks_count: 0,
    pushed_at: '2026-08-06T20:50:22Z',
  },
  {
    name: 'Unified-Smart-Inbox',
    description: VERIFIED_REPO_HIGHLIGHTS['Unified-Smart-Inbox'],
    html_url: 'https://github.com/ShubhamPatil8189/Unified-Smart-Inbox',
    homepage: 'https://unifiedbox.vercel.app',
    language: 'JavaScript',
    stargazers_count: 0,
    forks_count: 0,
    pushed_at: '2026-07-06T18:43:59Z',
  },
  {
    name: 'Civic-Voice',
    description: VERIFIED_REPO_HIGHLIGHTS['Civic-Voice'],
    html_url: 'https://github.com/ShubhamPatil8189/Civic-Voice',
    homepage: null,
    language: 'JavaScript',
    stargazers_count: 0,
    forks_count: 0,
    pushed_at: '2026-09-02T08:58:21Z',
  },
  {
    name: 'Ingredisense-',
    description: VERIFIED_REPO_HIGHLIGHTS['Ingredisense-'],
    html_url: 'https://github.com/ShubhamPatil8189/Ingredisense-',
    homepage: 'https://ingredisense.vercel.app',
    language: 'JavaScript',
    stargazers_count: 0,
    forks_count: 0,
    pushed_at: '2026-01-06T17:24:12Z',
  },
  {
    name: 'TransparifyNGO',
    description: VERIFIED_REPO_HIGHLIGHTS['TransparifyNGO'],
    html_url: 'https://github.com/ShubhamPatil8189/TransparifyNGO',
    homepage: 'https://transparify-ngo.vercel.app',
    language: 'Python',
    stargazers_count: 0,
    forks_count: 0,
    pushed_at: '2026-01-16T11:40:16Z',
  },
  {
    name: 'ExpenseManager',
    description: VERIFIED_REPO_HIGHLIGHTS['ExpenseManager'],
    html_url: 'https://github.com/ShubhamPatil8189/ExpenseManager',
    homepage: null,
    language: 'Kotlin',
    stargazers_count: 0,
    forks_count: 0,
    pushed_at: '2025-04-29T05:02:56Z',
  },
];
