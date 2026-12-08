export interface NavItem {
  id: string;
  label: string;
  href: string;
}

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
  { name: 'GitHub', href: 'https://github.com/', ariaLabel: 'GitHub profile' },
  { name: 'LeetCode', href: 'https://leetcode.com/', ariaLabel: 'LeetCode profile' },
  { name: 'CodeChef', href: 'https://www.codechef.com/', ariaLabel: 'CodeChef profile' },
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
