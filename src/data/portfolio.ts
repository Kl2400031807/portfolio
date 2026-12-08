export interface NavItem {
  id: string;
  label: string;
  href: string;
}

export type SkillIconKey =
  | 'java'
  | 'c'
  | 'html5'
  | 'css3'
  | 'javascript'
  | 'spring-boot'
  | 'microservices'
  | 'rest-api'
  | 'eureka'
  | 'postgresql'
  | 'aws'
  | 'git'
  | 'github'
  | 'copilot';

export interface SkillItem {
  name: string;
  icon: SkillIconKey;
}

export interface SkillCategory {
  code: string;
  title: string;
  items: SkillItem[];
}

export interface ProjectDetailRow {
  label: string;
  value: string;
}

export interface ProjectItem {
  id: string;
  code: string;
  title: string;
  year: string;
  featured?: boolean;
  summary: string;
  highlights: string[];
  technologies: string[];
  details: ProjectDetailRow[];
  githubUrl?: string;
  liveUrl?: string;
}

export interface CertificationItem {
  id: string;
  title: string;
  issuer: string;
  statusNote?: string;
  pendingVerification?: boolean;
  verifyUrl?: string;
}

export interface JournalTopic {
  code: string;
  track: string;
  title: string;
  summary: string;
}

export const RESUME = {
  href: '/Datla-Akshaya-Resume.pdf',
  downloadName: 'Datla-Akshaya-Resume.pdf',
} as const;

export const NAV_ITEMS: NavItem[] = [
  { id: 'home', label: 'Home', href: '#home' },
  { id: 'about', label: 'About', href: '#about' },
  { id: 'skills', label: 'Skills', href: '#skills' },
  { id: 'projects', label: 'Projects', href: '#projects' },
  { id: 'certifications', label: 'Certifications', href: '#certifications' },
  { id: 'blog', label: 'Blog', href: '#blog' },
  { id: 'contact', label: 'Contact', href: '#contact' },
];

export const PROFILE_LINKS = [
  {
    name: 'GitHub',
    handle: 'Kl2400031807',
    href: 'https://github.com/Kl2400031807',
    ariaLabel: 'GitHub profile (Kl2400031807)',
  },
  {
    name: 'LeetCode',
    handle: 'kl2400031807',
    href: 'https://leetcode.com/u/kl2400031807',
    ariaLabel: 'LeetCode profile (kl2400031807)',
  },
  {
    name: 'CodeChef',
    handle: 'kl2400031807',
    href: 'https://www.codechef.com/users/kl2400031807',
    ariaLabel: 'CodeChef profile (kl2400031807)',
  },
] as const;

export const ABOUT_SPECS = [
  { label: 'Standing', value: 'Third-Year B.Tech CSE' },
  { label: 'Institution', value: 'KL University' },
  { label: 'Primary Focus', value: 'Full Stack & Systems' },
  { label: 'Practice', value: 'DSA & Cloud Architecture' },
] as const;

export const ABOUT_PILLARS = [
  {
    code: '01',
    title: 'Full-Stack Development',
    description:
      'Bridging accessible, responsive interfaces with structured server logic and persistent data layers.',
  },
  {
    code: '02',
    title: 'Algorithms & Problem-Solving',
    description:
      'Applying data structures, complexity analysis, and systematic debugging across competitive programming and projects.',
  },
  {
    code: '03',
    title: 'Cloud & Software Engineering',
    description:
      'Exploring cloud-native deployment workflows, modular architecture, and production software practices.',
  },
] as const;

export const INTERESTS = [
  'Competitive Programming',
  'Artificial Intelligence and Machine Learning',
  'Software Development',
  'Hackathons',
  'Open Source Contributions',
] as const;

export const EDUCATION_RECORD = {
  period: '2024–2028',
  institution: 'KL University',
  degree: 'Bachelor of Technology – Computer Science and Engineering',
  cgpa: '9.48',
  scale: '/10',
  coursework: [
    'Data Structures & Algorithms',
    'Object-Oriented Programming',
    'Database Management Systems',
    'Operating Systems',
    'Computer Networks',
    'Cloud Computing',
  ],
  standingSummary:
    'Third-year undergraduate maintaining a 9.48/10 CGPA while building full-stack projects and practicing competitive programming.',
} as const;

export const SKILL_CATEGORIES: SkillCategory[] = [
  {
    code: '03.1',
    title: 'Programming Languages',
    items: [
      { name: 'Java', icon: 'java' },
      { name: 'C', icon: 'c' },
    ],
  },
  {
    code: '03.2',
    title: 'Frontend Development',
    items: [
      { name: 'HTML5', icon: 'html5' },
      { name: 'CSS3', icon: 'css3' },
      { name: 'JavaScript', icon: 'javascript' },
    ],
  },
  {
    code: '03.3',
    title: 'Backend and Architecture',
    items: [
      { name: 'Spring Boot', icon: 'spring-boot' },
      { name: 'Microservices', icon: 'microservices' },
      { name: 'REST APIs', icon: 'rest-api' },
      { name: 'Eureka Service Discovery', icon: 'eureka' },
    ],
  },
  {
    code: '03.4',
    title: 'Database',
    items: [{ name: 'PostgreSQL', icon: 'postgresql' }],
  },
  {
    code: '03.5',
    title: 'Cloud and Developer Tools',
    items: [
      { name: 'AWS', icon: 'aws' },
      { name: 'Git', icon: 'git' },
      { name: 'GitHub', icon: 'github' },
      { name: 'GitHub Copilot', icon: 'copilot' },
    ],
  },
];

export const PROJECTS: ProjectItem[] = [
  {
    id: 'omnistock',
    code: 'CASE STUDY // 01',
    title: 'OmniStock – Multi-Warehouse Retail and Inventory Management System',
    year: '2026',
    featured: true,
    summary:
      'I built a microservices-based retail and inventory platform to coordinate stock, products, and orders across multiple warehouses on AWS Cloud.',
    highlights: [
      'Developed a microservices-based application to manage inventory, products, and orders across multiple warehouses.',
      'Implemented Inventory, Product, Order, and Authentication microservices with PostgreSQL, RESTful APIs, and Eureka service discovery.',
      'Deployed the application on AWS Cloud to enable remote accessibility and scalable operations.',
    ],
    technologies: [
      'Java',
      'Spring Boot',
      'Microservices',
      'PostgreSQL',
      'Eureka',
      'REST APIs',
      'AWS',
    ],
    details: [
      {
        label: 'Core Services',
        value: 'Inventory, Product, Order, and Authentication microservices',
      },
      {
        label: 'Service Discovery',
        value: 'Eureka registry coordinating inter-service REST API communication',
      },
      {
        label: 'Data & Cloud',
        value: 'PostgreSQL persistence layer deployed on AWS Cloud',
      },
    ],
  },
  {
    id: 'student-activity-platform',
    code: 'PROJECT // 02',
    title: 'Centralised Digital Platform for Student Activity Record – Hackathon',
    year: '2025',
    summary:
      'I built a database-backed web application during a hackathon to unify academic and extracurricular student activity records in one accessible system.',
    highlights: [
      'Developed a web-based platform to manage academic and extracurricular student records.',
      'Implemented database-driven record storage improving accessibility and transparency.',
      'Designed features for activity tracking and centralized reporting.',
    ],
    technologies: ['HTML', 'CSS', 'JavaScript', 'PostgreSQL'],
    details: [
      {
        label: 'Build Context',
        value: 'Hackathon project addressing fragmented student activity tracking',
      },
      {
        label: 'Capabilities',
        value: 'Database-backed record storage, activity tracking, and centralized reporting',
      },
    ],
  },
  {
    id: 'gender-responsive-support',
    code: 'PROJECT // 03',
    title: 'Gender-Responsive Web Application to Combat Domestic Violence',
    year: '2025',
    summary:
      'I created an accessible web application connecting domestic violence victims with legal, medical, and support resources through clear emergency navigation.',
    highlights: [
      'Built a web platform providing legal, medical, and support resources for domestic violence victims.',
      'Designed an accessible user interface with quick emergency support navigation.',
    ],
    technologies: ['HTML', 'CSS', 'JavaScript'],
    details: [
      {
        label: 'Resource Scope',
        value: 'Structured legal, medical, and crisis support directories',
      },
      {
        label: 'Interface Focus',
        value: 'Accessible layout prioritizing fast emergency support navigation',
      },
    ],
  },
  {
    id: 'alcohol-detection-engine-lock',
    code: 'PROJECT // 04',
    title: 'Alcohol Detection with Engine Lock System',
    year: '2024',
    summary:
      'I developed an Arduino-based embedded safety prototype that detects alcohol presence and locks vehicle ignition automatically.',
    highlights: [
      'Built an embedded system using Arduino and an MQ-3 alcohol sensor.',
      'Implemented automatic engine ignition locking when alcohol is detected.',
      'Designed the system to improve vehicle safety.',
    ],
    technologies: ['Arduino', 'MQ-3 Sensor', 'Embedded Systems'],
    details: [
      {
        label: 'Hardware Components',
        value: 'Arduino microcontroller interfaced with an MQ-3 alcohol sensor',
      },
      {
        label: 'Safety Logic',
        value: 'Automatic engine ignition lockout triggered upon alcohol detection',
      },
    ],
  },
];

export const CERTIFICATIONS: CertificationItem[] = [
  {
    id: 'oci-genai-2025',
    title: 'Oracle Cloud Infrastructure 2025 Certified Generative AI Professional',
    issuer: 'Oracle',
  },
  {
    id: 'github-copilot',
    title: 'GitHub Copilot Certification',
    issuer: 'GitHub',
  },
  {
    id: 'ibm-frontend',
    title: 'IBM Front-End Development with Figma, Bootstrap & Git',
    issuer: 'IBM',
  },
  {
    id: 'aws-cloud-practitioner',
    title: 'AWS Certified Cloud Practitioner',
    issuer: 'Amazon Web Services (AWS)',
  },
  {
    id: 'aws-associate',
    title: 'AWS Associate',
    issuer: 'Amazon Web Services (AWS)',
    statusNote: 'Exact certification title and status to be verified before publishing.',
    pendingVerification: true,
  },
  {
    id: 'postgresql-michigan',
    title: 'PostgreSQL for Everybody',
    issuer: 'University of Michigan',
  },
];

export const JOURNAL_TOPICS: JournalTopic[] = [
  {
    code: 'NOTE // 01',
    track: 'Java & Microservices',
    title: 'Designing Service Boundaries with Spring Boot and Eureka',
    summary:
      'Upcoming notes on splitting Inventory, Product, Order, and Auth responsibilities, REST contracts, and service discovery.',
  },
  {
    code: 'NOTE // 02',
    track: 'AWS Cloud',
    title: 'Deploying Multi-Service Backends to AWS Cloud',
    summary:
      'Upcoming notes on cloud deployment workflows, environment configuration, and remote accessibility for Java services.',
  },
  {
    code: 'NOTE // 03',
    track: 'Data Structures',
    title: 'Problem-Solving Patterns in Java and C',
    summary:
      'Upcoming notes from competitive programming practice—complexity analysis, data structure trade-offs, and debugging approaches.',
  },
  {
    code: 'NOTE // 04',
    track: 'Full Stack & PostgreSQL',
    title: 'Relational Schema Design for Web Applications',
    summary:
      'Upcoming notes on PostgreSQL modeling, structured queries, and connecting persistent backends to clean frontend interfaces.',
  },
];

export const CONTACT_CONFIG = {
  /**
   * Public address used as the mailto fallback.
   * Example: 'akshaya@example.com'. Leave empty until you want it on the page.
   */
  email: '',
  /**
   * Optional POST endpoint (Formspree, Getform, or your own API).
   * When this is empty and email is set, Send opens the visitor's mail app.
   * When both are empty, the form only validates and explains that delivery is not connected.
   */
  formEndpoint: '',
  location: 'KL University',
  invitation:
    'I am open to software engineering internships, technical collaborations, and full-stack or backend development projects. Feel free to send a note or reach out through my coding profiles.',
} as const;
