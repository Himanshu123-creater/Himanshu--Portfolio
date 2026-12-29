import type {
  AboutContent,
  AchievementsContent,
  ContactContent,
  HeroContent,
  JourneyContent,
  NavItem,
  ProjectsContent,
  SkillsContent,
} from '../types/portfolio';

export const BRAND_MONOGRAM = 'HV';

export const NAV_ITEMS: NavItem[] = [
  { id: 'hero', label: 'Home', href: '#hero' },
  { id: 'about', label: 'About', href: '#about' },
  { id: 'skills', label: 'Skills', href: '#skills' },
  { id: 'projects', label: 'Projects', href: '#projects' },
  { id: 'journey', label: 'Journey', href: '#journey' },
  { id: 'achievements', label: 'Achievements', href: '#achievements' },
  { id: 'contact', label: 'Contact', href: '#contact' },
];

export const HERO_CONTENT: HeroContent = {
  name: 'HIMANSHU VERMA',
  subtitle: 'AI & SOFTWARE DEVELOPER',
  headline: 'BUILDING IDEAS INTO REALITY.',
  scrollLabel: 'SCROLL TO EXPLORE',
  portraitSrc: `${import.meta.env.BASE_URL}images/himanshu-portrait.jpg`,
  portraitAlt: 'Formal portrait of Himanshu Verma, AI & Software Developer',
  actions: [
    {
      label: 'About Me',
      href: '#about',
      variant: 'secondary',
    },
    {
      label: 'Explore Projects',
      href: '#projects',
      variant: 'primary',
    },
  ],
};

export const ABOUT_CONTENT: AboutContent = {
  sectionIndex: '02 // ABOUT ME',
  eyebrow: 'PROFILE & PERSPECTIVE',
  heading: 'Engineering intelligent systems with purpose.',
  name: 'Himanshu Verma',
  role: 'AI & Software Developer',
  education: 'B.Tech Student at RJIT, Gwalior.',
  introduction:
    "I'm a technology enthusiast passionate about building meaningful digital experiences and exploring the possibilities of Artificial Intelligence and Software Development.",
  portraitSrc: `${import.meta.env.BASE_URL}images/himanshu-about.png`,
  portraitAlt: 'Himanshu Verma in traditional attire',
  interestsLabel: 'CORE INTERESTS',
  interests: [
    { label: 'Artificial Intelligence', code: '01' },
    { label: 'Machine Learning', code: '02' },
    { label: 'Software Development', code: '03' },
    { label: 'Problem Solving', code: '04' },
  ],
};

export const SKILLS_CONTENT: SkillsContent = {
  sectionIndex: 'SKILLS // TECHNOLOGIES',
  eyebrow: 'WHAT I WORK WITH',
  heading: 'TECHNICAL ARSENAL.',
  description:
    'Technologies and tools I use to transform ideas into functional digital experiences.',
  categories: [
    {
      id: 'programming',
      code: '01',
      title: 'PROGRAMMING',
      subtitle: 'Core Languages',
      icon: 'code',
      items: ['C++', 'Python', 'JavaScript', 'TypeScript'],
    },
    {
      id: 'ai-ml',
      code: '02',
      title: 'AI & MACHINE LEARNING',
      subtitle: 'Intelligent Systems',
      icon: 'ai',
      items: ['Artificial Intelligence', 'Machine Learning', 'Gemini API'],
    },
    {
      id: 'development',
      code: '03',
      title: 'DEVELOPMENT',
      subtitle: 'Interfaces & Cross-Platform',
      icon: 'layers',
      items: ['React', 'Flutter', 'HTML', 'CSS', 'Tailwind CSS'],
    },
    {
      id: 'backend-db',
      code: '04',
      title: 'BACKEND & DATABASE',
      subtitle: 'APIs & Data Persistence',
      icon: 'database',
      items: ['Node.js', 'Serverpod', 'PostgreSQL', 'Supabase'],
    },
    {
      id: 'tools-workflow',
      code: '05',
      title: 'TOOLS & WORKFLOW',
      subtitle: 'Environment & Collaboration',
      icon: 'wrench',
      items: ['Git', 'GitHub', 'VS Code', 'Antigravity'],
    },
  ],
};

export const PROJECTS_CONTENT: ProjectsContent = {
  sectionIndex: '03 // SELECTED WORK',
  eyebrow: 'FEATURED WORK',
  heading: 'FEATURED PROJECTS',
  description:
    'A focused selection of practical software systems built to address real-world problems through thoughtful engineering and applied AI.',
  projects: [
    {
      id: 'shadow',
      number: '01',
      title: 'SHADOW',
      category: 'AI-POWERED DIGITAL FRAUD INTELLIGENCE',
      description:
        'An AI-powered platform designed to help users identify suspicious links and scam messages, access fraud intelligence, and get guidance on responding to potential scams.',
      technologies: ['Flutter', 'Dart', 'Serverpod', 'PostgreSQL', 'Gemini AI'],
      links: {
        liveDemo: 'https://shadow.serverpod.space/',
        github: 'https://github.com/Himanshu123-creater/SHADOW',
      },
      accentVariant: 'orbital',
    },
    {
      id: 'roadguard-ai',
      number: '02',
      title: 'ROADGUARD AI',
      category: 'AI-POWERED ROAD SAFETY',
      description:
        'A road safety platform that allows users to report accidents, view accident information, and receive AI-generated severity advisories with human review.',
      technologies: [
        'React',
        'TypeScript',
        'Vite',
        'Tailwind CSS',
        'Supabase',
        'Gemini AI',
      ],
      links: {
        github: 'https://github.com/Himanshu123-creater/roadguard-ai',
      },
      accentVariant: 'horizon',
    },
    {
      id: 'promptshield',
      number: '03',
      title: 'PROMPTSHIELD',
      category: 'AI / PROMPT SECURITY',
      description:
        'An AI and prompt security initiative focused on safeguarding prompt-driven workflows and interactions.',
      technologies: [],
      links: {
        liveDemo: 'https://promptwars-hackdare-2026.streamlit.app/',
        github: 'https://github.com/Himanshu123-creater/promptwars-hackdare-2026',
      },
      accentVariant: 'shield',
    },
    {
      id: 'innovation-club-management',
      number: '04',
      title: 'INNOVATION CLUB MANAGEMENT',
      category: 'CLUB OPERATIONS PLATFORM',
      description:
        'A web platform built for the IITD-RJIT Innovation Club.',
      technologies: [],
      links: {
        liveDemo: 'https://iitd-rjit-innovation-club.onrender.com/',
        privateSource: true,
      },
      accentVariant: 'club',
    },
  ],
};

export const JOURNEY_CONTENT: JourneyContent = {
  sectionIndex: '04 // THE JOURNEY',
  heading: 'EDUCATION & JOURNEY',
  subtitle:
    "Every step, every experiment, every project — shaping the developer I'm becoming.",
  entries: [
    {
      id: 'the-beginning',
      index: '01',
      period: '2025',
      yearLabel: '2025',
      title: 'THE BEGINNING',
      category: 'ACADEMIC JOURNEY',
      description:
        'Started my journey toward engineering through dedicated JEE preparation after completing Class 12.',
      icon: 'compass',
    },
    {
      id: 'btech-aiml',
      index: '02',
      period: '2026 — PRESENT',
      yearLabel: '2026',
      title: 'B.TECH — ARTIFICIAL INTELLIGENCE & MACHINE LEARNING',
      institution: 'RJIT, Gwalior',
      description:
        'Currently pursuing B.Tech with an interest in Artificial Intelligence, Machine Learning and software development.',
      icon: 'graduation',
    },
    {
      id: 'building-projects',
      index: '03',
      period: '2026 — PRESENT',
      yearLabel: '2026',
      title: 'BUILDING REAL-WORLD PROJECTS',
      category: 'DEVELOPMENT JOURNEY',
      description:
        'Turning ideas into practical software through independent projects, experimentation and continuous learning.',
      highlights: [
        'SHADOW',
        'ROADGUARD AI',
        'PROMPTSHIELD',
        'INNOVATION CLUB MANAGEMENT',
      ],
      icon: 'code',
    },
  ],
};

export const ACHIEVEMENTS_CONTENT: AchievementsContent = {
  sectionIndex: '05 // RECOGNITION',
  heading: 'ACHIEVEMENTS',
  subtitle:
    'Milestones that reflect curiosity, experimentation, and the drive to build meaningful technology.',
  featured: {
    code: 'AWARD // 01',
    award: 'SECOND RUNNER-UP',
    event: 'PROMPT WARS × HACKDARE 2026',
    project: 'PROMPTSHIELD',
    description:
      'Recognized as Second Runner-Up at Prompt Wars × HackDare 2026 for building PromptShield, an AI-focused project.',
    liveDemoUrl: 'https://promptwars-hackdare-2026.streamlit.app/',
    githubUrl: 'https://github.com/Himanshu123-creater/promptwars-hackdare-2026',
  },
  milestonesHeading: 'BUILDING & LEARNING',
  milestones: [
    {
      id: 'milestone-shadow',
      code: '01',
      title: 'SHADOW',
      subtitle: 'AI-Powered Digital Fraud Intelligence Platform',
    },
    {
      id: 'milestone-roadguard',
      code: '02',
      title: 'ROADGUARD AI',
      subtitle: 'AI-Powered Road Safety Platform',
    },
    {
      id: 'milestone-club',
      code: '03',
      title: 'INNOVATION CLUB MANAGEMENT',
      subtitle: 'Club Operations Platform',
    },
  ],
};

export const CONTACT_CONTENT: ContactContent = {
  sectionIndex: '06 // GET IN TOUCH',
  headingLine1: "LET'S BUILD",
  headingLine2: 'SOMETHING GREAT.',
  description:
    'Have an interesting idea, a project opportunity, or simply want to connect? My inbox is always open.',
  email: 'hv35944@gmail.com',
  emailHref: 'mailto:hv35944@gmail.com',
  resumeHref: `${import.meta.env.BASE_URL}images/Himanshu_Verma_Resume.pdf`,
  resumeFilename: 'Himanshu_Verma_Resume.pdf',
  socials: [
    {
      id: 'linkedin',
      label: 'LinkedIn',
      handle: 'himanshu-verma',
      href: 'https://www.linkedin.com/in/himanshu-verma-b2a2442ba/',
      icon: 'linkedin',
    },
    {
      id: 'instagram-coding',
      label: 'CODING / DEVELOPER',
      handle: '@himanshu.codes_',
      href: 'https://www.instagram.com/himanshu.codes_/',
      icon: 'instagram',
    },
    {
      id: 'instagram-personal',
      label: 'PERSONAL',
      handle: '@._hey.himanshu_._',
      href: 'https://www.instagram.com/_._hey.himanshu_._/',
      icon: 'instagram',
    },
    {
      id: 'github',
      label: 'GitHub',
      handle: 'Himanshu123-creater',
      href: 'https://github.com/Himanshu123-creater',
      icon: 'github',
    },
  ],
  footerBrand: 'HIMANSHU VERMA',
  footerText: 'DESIGNED & BUILT WITH CURIOSITY.',
};
