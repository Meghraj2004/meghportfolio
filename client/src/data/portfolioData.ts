export interface NavItem {
  id: string;
  label: string;
}

export interface StatMetric {
  value: string;
  label: string;
  detail: string;
}

export interface ExperienceItem {
  id: string;
  role: string;
  company: string;
  location: string;
  period: string;
  duration: string;
  employmentType: 'Full-Time' | 'Internship' | 'Virtual Internship';
  isCurrent?: boolean;
  summary: string;
  highlights: string[];
  stack: string[];
}

export type ProjectCategory = 'All' | 'AI & GenAI' | 'Full-Stack SaaS' | 'Mobile & Commerce';

export interface ProjectItem {
  id: string;
  title: string;
  tagline: string;
  period: string;
  category: Exclude<ProjectCategory, 'All'>;
  previewType: 'skillgap' | 'vaani' | 'stockease' | 'edupath' | 'messmate' | 'mensfyt';
  description: string;
  roleSummary: string;
  architectureHighlights: string[];
  stack: string[];
  repoUrl: string;
  demoUrl: string;
}

export interface SkillItem {
  name: string;
  core?: boolean;
}

export interface SkillCategory {
  id: string;
  title: string;
  subtitle: string;
  skills: SkillItem[];
}

export interface AchievementItem {
  title: string;
  event: string;
  period: string;
  outcome: string;
  description: string;
}

export interface CertificationItem {
  title: string;
  provider: string;
  focus: string;
  description: string;
}

export interface EducationItem {
  degree: string;
  institution: string;
  location: string;
  period: string;
  score: string;
}

export const PROFILE = {
  name: 'Megharaj Dandgavhal',
  shortName: 'Megharaj',
  role: 'Software Developer',
  company: 'Tekdi Technologies',
  location: 'Pune, Maharashtra, India',
  hometown: 'Jalgaon, Maharashtra, India',
  email: 'megharajdandgavhal2004@gmail.com',
  phone: '+91-9421612110',
  statusLabel: 'Software Developer @ Tekdi Technologies · Pune',
  headline: 'Building resilient full-stack systems & applied AI products.',
  subheadline:
    'Full-stack developer with 10+ months of production experience at Tekdi Technologies across internship and full-time engineering—shipping React, TypeScript, Node.js, and MongoDB applications built for scale.',
  resumeFileName: 'Megharaj_Dandgavhal_Resume.pdf',
  web3FormsAccessKey: 'e99b466d-e31a-4dfe-9e20-188a24f69b8c',
  socials: {
    linkedin: 'https://www.linkedin.com/in/megharaj-dandgavhal-832683259/',
    github: 'https://github.com/Meghraj2004',
    hackerrank: 'https://www.hackerrank.com/profile/megharajdandgav1',
    instagram: 'https://www.instagram.com/megharaj_2004/',
  },
} as const;

export const NAV_ITEMS: NavItem[] = [
  { id: 'about', label: 'About' },
  { id: 'experience', label: 'Experience' },
  { id: 'projects', label: 'Projects' },
  { id: 'skills', label: 'Skills' },
  { id: 'achievements', label: 'Credentials' },
  { id: 'contact', label: 'Contact' },
];

export const HERO_METRICS: StatMetric[] = [
  {
    value: '10+ Mos',
    label: 'At Tekdi Technologies',
    detail: 'Intern → Full-Time Engineer',
  },
  {
    value: '6+',
    label: 'Production Projects',
    detail: 'Web, Mobile & Voice AI',
  },
  {
    value: '8.8',
    label: 'B.Tech IT CGPA',
    detail: 'WIT Solapur (2022–2026)',
  },
  {
    value: '3×',
    label: 'Hackathon Podiums',
    detail: 'Phoenix 2026 & Avinya',
  },
];

export const ENGINEERING_PRINCIPLES = [
  {
    title: 'End-to-End Ownership',
    description:
      'From schema design and Express/NestJS REST APIs to accessible, responsive React interfaces and CI/CD release pipelines.',
  },
  {
    title: 'Type-Safe & Maintainable Code',
    description:
      'Modular TypeScript architecture, reusable component contracts, and disciplined PR reviews learned in production Agile teams.',
  },
  {
    title: 'Practical AI & Real-Time UX',
    description:
      'Integrating Gemini APIs, low-latency voice streaming, and Socket.io event flows into measurable user workflows.',
  },
];

export const EDUCATION: EducationItem[] = [
  {
    degree: 'B.Tech in Information Technology',
    institution: 'Walchand Institute of Technology, Solapur',
    location: 'Solapur, Maharashtra',
    period: 'Nov 2022 – May 2026',
    score: '8.8 CGPA',
  },
  {
    degree: 'Higher Secondary Certificate (HSC)',
    institution: 'Gram Vikas Vidyalaya, Pimpalgaon Hareshwar',
    location: 'Jalgaon, Maharashtra',
    period: 'Aug 2020 – May 2022',
    score: '73.83%',
  },
];

export const EXPERIENCES: ExperienceItem[] = [
  {
    id: 'tekdi-ft',
    role: 'Software Developer',
    company: 'Tekdi Technologies Pvt. Ltd.',
    location: 'Pune, Maharashtra',
    period: 'Jun 2026 – Present',
    duration: 'Full-Time',
    employmentType: 'Full-Time',
    isCurrent: true,
    summary:
      'Transitioned from internship into full-time engineering, owning production modules across React, TypeScript, Node.js, and MongoDB.',
    highlights: [
      'Architect and deliver scalable full-stack features across React.js, TypeScript, Node.js, and MongoDB within agile sprint cycles.',
      'Drive code quality through structured PR reviews, modular UI component architecture, and cross-functional collaboration.',
      'Improve release reliability and runtime responsiveness via CI/CD workflow enhancements, API tuning, and debugging.',
    ],
    stack: ['React.js', 'TypeScript', 'Node.js', 'MongoDB', 'CI/CD', 'REST APIs'],
  },
  {
    id: 'tekdi-intern',
    role: 'Full-Stack Developer Intern',
    company: 'Tekdi Technologies Pvt. Ltd.',
    location: 'Pune, Maharashtra',
    period: 'Aug 2025 – Feb 2026',
    duration: '6 Mos',
    employmentType: 'Internship',
    summary:
      'Contributed directly to production client applications alongside senior engineers, building reusable UI modules and backend API integrations.',
    highlights: [
      'Built reusable, responsive frontend modules and data-driven views using React.js and modern component patterns.',
      'Integrated Node.js and MongoDB REST endpoints, handling validation, error states, and asynchronous workflows.',
      'Partnered with senior developers on debugging, performance optimization, and agile sprint deliveries.',
    ],
    stack: ['React.js', 'Node.js', 'MongoDB', 'API Integration', 'Agile'],
  },
  {
    id: 'pinnacle-intern',
    role: 'Web Developer Intern',
    company: 'Pinnacle Labs',
    location: 'Remote',
    period: 'Jun 2024 – Aug 2024',
    duration: '3 Mos',
    employmentType: 'Virtual Internship',
    summary:
      'Built foundational full-stack web features integrating React frontends with Node.js and MySQL services.',
    highlights: [
      'Developed responsive interfaces using HTML, CSS, JavaScript, and React to improve user flows.',
      'Integrated RESTful APIs and optimized database connectivity using Node.js and MySQL.',
      'Participated in peer code reviews and iterative agile deliverables.',
    ],
    stack: ['React', 'JavaScript', 'Node.js', 'MySQL', 'REST APIs'],
  },
];

export const PROJECT_CATEGORIES: ProjectCategory[] = [
  'All',
  'AI & GenAI',
  'Full-Stack SaaS',
  'Mobile & Commerce',
];

export const PROJECTS: ProjectItem[] = [
  {
    id: 'skillgap-ai',
    title: 'SkillGap AI',
    tagline: 'Enterprise skill-intelligence & AI upskilling platform',
    period: 'April 2026',
    category: 'AI & GenAI',
    previewType: 'skillgap',
    description:
      'AI-driven workforce development platform identifying organizational skill gaps with dedicated manager and employee dashboards, Gemini-powered learning paths, and automated PDF certification.',
    roleSummary:
      'Architected end-to-end across React, TypeScript, Express, MongoDB, Socket.io, and Google Gemini API.',
    architectureHighlights: [
      'Integrated Google Gemini API to synthesize personalized learning roadmaps from employee assessment metrics.',
      'Engineered real-time manager-to-employee praise and milestone alerts via Socket.io and Express REST APIs.',
      'Built Recharts skill-progression analytics and automated dynamic PDF certificate generation upon completion.',
    ],
    stack: ['TypeScript', 'React', 'Node.js', 'MongoDB', 'Gemini API', 'Socket.io', 'Recharts'],
    repoUrl: 'https://github.com/Megharaj170804/SkillGap-AI',
    demoUrl: 'https://skill-gap-ai-phi.vercel.app/',
  },
  {
    id: 'vaani-voice-ai',
    title: 'Vaani — Multilingual Voice AI',
    tagline: 'Real-time EN / HI / MR voice agent & analytics console',
    period: 'December 2025',
    category: 'AI & GenAI',
    previewType: 'vaani',
    description:
      'Multilingual voice AI agent platform enabling low-latency real-time speech conversations in English, Hindi, and Marathi with live transcript capture and post-call AI scoring.',
    roleSummary:
      'Built low-latency Gemini Live audio streaming, custom persona admin studio, and offline-resilient session sync.',
    architectureHighlights: [
      'Integrated Gemini Live API for bidirectional microphone streaming, audio playback, and language-mirrored replies.',
      'Designed an admin studio to configure agent personas, conversation flows, and domain knowledge bases.',
      'Implemented offline-first session persistence with backend sync and downloadable sentiment/tone reports.',
    ],
    stack: ['React', 'Node.js', 'Express.js', 'Gemini Live API', 'Web Audio'],
    repoUrl: 'https://github.com/Megharaj170804/Vaani-AI-Agent',
    demoUrl: 'https://vaani-rho.vercel.app/',
  },
  {
    id: 'stockease-nexus',
    title: 'StockEase Nexus Analytics',
    tagline: 'Cross-platform web & mobile inventory command center',
    period: 'June 2025',
    category: 'Mobile & Commerce',
    previewType: 'stockease',
    description:
      'Real-time inventory and sales management suite spanning a React TypeScript web dashboard and React Native mobile app with live stock threshold alerts.',
    roleSummary:
      'Delivered unified web + mobile clients backed by Firebase Firestore real-time listeners and RBAC.',
    architectureHighlights: [
      'Built real-time stock alert pipelines and sales telemetry dashboards using React, TypeScript, and Chart.js.',
      'Implemented role-based access control with Firebase Authentication across web and mobile surfaces.',
      'Shipped companion React Native mobile experience for on-the-floor inventory tracking and reporting.',
    ],
    stack: ['TypeScript', 'React', 'React Native', 'Firebase', 'Chart.js'],
    repoUrl: 'https://github.com/Meghraj2004/StockEase-Final-Version',
    demoUrl: 'https://stockeasefi.netlify.app/',
  },
  {
    id: 'edupath-pro',
    title: 'EduPath Pro',
    tagline: 'Personalized academic & career guidance engine',
    period: 'October 2025',
    category: 'Full-Stack SaaS',
    previewType: 'edupath',
    description:
      'SEO-optimized Next.js platform matching students to career and academic roadmaps based on skill profiles, interests, and learning goals.',
    roleSummary:
      'Developed SSR/SEO Next.js frontend with Firebase Auth and Firestore profile persistence.',
    architectureHighlights: [
      'Built interest-and-goal recommendation flows tailored to student career tracks.',
      'Integrated Firebase Auth and Firestore for persistent user profiles and curated resource bookmarks.',
      'Engineered responsive, SEO-friendly Next.js pages with Tailwind CSS.',
    ],
    stack: ['Next.js', 'TypeScript', 'Firebase', 'Tailwind CSS'],
    repoUrl: 'https://github.com/Meghraj2004/edupath-pro-v3',
    demoUrl: 'https://edupathpro.vercel.app/',
  },
  {
    id: 'messmate-hub',
    title: 'MessMate Smart Hub',
    tagline: 'QR attendance & billing system for hostel dining',
    period: 'July 2025',
    category: 'Full-Stack SaaS',
    previewType: 'messmate',
    description:
      'Operational management portal streamlining hostel meal operations with smart QR check-ins, automated menu scheduling, and transparent digital payment tracking.',
    roleSummary:
      'Owned modular TypeScript UI, QR attendance workflow, and Firestore real-time synchronization.',
    architectureHighlights: [
      'Implemented QR-based meal check-in workflows eliminating manual register reconciliation.',
      'Synchronized daily menus, attendance logs, and billing ledgers in real time via Firestore.',
      'Structured modular React + TypeScript components for admin and student views.',
    ],
    stack: ['React', 'TypeScript', 'Firebase', 'Tailwind CSS'],
    repoUrl: 'https://github.com/Meghraj2004/Mess-Mates-v4',
    demoUrl: 'https://messmates.vercel.app/',
  },
  {
    id: 'mensfyt-commerce',
    title: 'MensFyt Storefront',
    tagline: 'Sponsored production e-commerce platform for men’s fashion',
    period: '2025',
    category: 'Mobile & Commerce',
    previewType: 'mensfyt',
    description:
      'Production-deployed e-commerce storefront featuring dynamic catalog filtering, personalized product recommendations, and full cart/checkout flows.',
    roleSummary:
      'Built full-stack React storefront with Node.js, Express, and MySQL inventory APIs.',
    architectureHighlights: [
      'Designed RESTful Express + MySQL APIs for catalog search, real-time stock checks, and user sessions.',
      'Implemented multi-facet filtering and personalized apparel recommendation strips.',
      'Delivered responsive shopping and checkout UX deployed in production.',
    ],
    stack: ['React', 'Node.js', 'Express.js', 'MySQL', 'Tailwind CSS'],
    repoUrl: 'https://github.com/Meghraj2004/mensfyt',
    demoUrl: 'https://mensfyt.com/',
  },
];

export const SKILL_CATEGORIES: SkillCategory[] = [
  {
    id: 'frontend',
    title: 'Frontend & Mobile',
    subtitle: 'Component architecture, state & cross-platform UI',
    skills: [
      { name: 'React', core: true },
      { name: 'TypeScript', core: true },
      { name: 'Next.js', core: true },
      { name: 'JavaScript (ES6+)', core: true },
      { name: 'Tailwind CSS', core: true },
      { name: 'React Native' },
      { name: 'Expo' },
      { name: 'Vite' },
      { name: 'HTML5 / CSS3' },
      { name: 'Bootstrap' },
    ],
  },
  {
    id: 'backend',
    title: 'Backend & APIs',
    subtitle: 'RESTful services, real-time sockets & auth',
    skills: [
      { name: 'Node.js', core: true },
      { name: 'Express.js', core: true },
      { name: 'REST APIs', core: true },
      { name: 'NestJS' },
      { name: 'Socket.io' },
      { name: 'Spring Boot' },
      { name: 'Python' },
    ],
  },
  {
    id: 'databases',
    title: 'Databases & Cloud',
    subtitle: 'Persistence, real-time sync & deployment',
    skills: [
      { name: 'MongoDB', core: true },
      { name: 'MySQL', core: true },
      { name: 'Firebase / Firestore', core: true },
      { name: 'PostgreSQL' },
      { name: 'Supabase' },
      { name: 'Cloudflare / Vercel' },
      { name: 'CI/CD Pipelines' },
    ],
  },
  {
    id: 'ai-tools',
    title: 'GenAI & Engineering Practices',
    subtitle: 'Applied LLMs, CS fundamentals & developer tooling',
    skills: [
      { name: 'Google Gemini API', core: true },
      { name: 'GenAI Workflows', core: true },
      { name: 'Data Structures & Algorithms' },
      { name: 'Git & Agile Sprints' },
      { name: 'VS Code' },
      { name: 'Android Studio' },
      { name: 'Data Science' },
    ],
  },
];

export const ACHIEVEMENTS: AchievementItem[] = [
  {
    title: '2nd Prize — Web Craft AI',
    event: 'Phoenix 2026 · Godavari College of Engineering, Jalgaon',
    period: 'March 2026',
    outcome: '2nd Place',
    description:
      'Recognized for rapid full-stack execution and applied AI integration in a competitive web engineering challenge.',
  },
  {
    title: '2nd Runner-Up — Disaster Response Platform',
    event: 'Innovision Avinya 3.0 · 24-Hour Hackathon',
    period: 'March 2025',
    outcome: 'Top 3',
    description:
      'Architected a real-time disaster response coordination platform under 24-hour sprint constraints.',
  },
  {
    title: '2nd Runner-Up — Graphical Password Auth',
    event: 'Innovision Avinya 2.0 · 24-Hour Hackathon',
    period: 'March 2024',
    outcome: 'Top 3',
    description:
      'Built an interactive graphical password authentication system combining security usability with clean UI.',
  },
  {
    title: 'Hackathon Finalist — Exam Prep Platform',
    event: 'VCET Hackathon',
    period: 'August 2024',
    outcome: 'Participant',
    description:
      'Designed and shipped a collaborative CET, JEE, and NEET preparation web application with a student team.',
  },
];

export const CERTIFICATIONS: CertificationItem[] = [
  {
    title: 'AWS Cloud Architecting',
    provider: 'Amazon Web Services',
    focus: 'Cloud Architecture',
    description:
      'Designing resilient, scalable, and cost-aware infrastructure patterns on AWS services.',
  },
  {
    title: 'Google Cloud Skills Boost',
    provider: 'Google Cloud',
    focus: 'GCP & Cloud Services',
    description:
      'Hands-on labs covering Google Cloud infrastructure, deployment workflows, and cloud-native tooling.',
  },
  {
    title: 'React Developer Certification',
    provider: 'Infosys Springboard',
    focus: 'Frontend Engineering',
    description:
      'Component lifecycle, hooks, state management, and production React application structure.',
  },
  {
    title: 'Python, JavaScript & Bootstrap 4',
    provider: 'Infosys Springboard',
    focus: 'Core Web & Scripting',
    description:
      'Foundational programming and responsive web development across Python and modern JavaScript.',
  },
];

export const CONTACT_TOPICS = [
  { label: 'Collaboration', subjectPrefix: 'Project Collaboration: ' },
  { label: 'Full-Stack Role', subjectPrefix: 'Engineering Opportunity: ' },
  { label: 'Freelance / Consulting', subjectPrefix: 'Freelance Inquiry: ' },
  { label: 'General Hello', subjectPrefix: 'Hello Megharaj — ' },
] as const;
