export interface NavItem {
  id: string;
  label: string;
  href: string;
}

export interface HeroAction {
  label: string;
  href: string;
  variant: 'primary' | 'secondary';
}

export interface HeroContent {
  name: string;
  subtitle: string;
  headline: string;
  scrollLabel: string;
  portraitSrc: string;
  portraitAlt: string;
  actions: HeroAction[];
}

export interface InterestItem {
  label: string;
  code: string;
}

export interface AboutContent {
  sectionIndex: string;
  eyebrow: string;
  heading: string;
  name: string;
  role: string;
  education: string;
  introduction: string;
  portraitSrc: string;
  portraitAlt: string;
  interestsLabel: string;
  interests: InterestItem[];
}

export type SkillIconKey = 'code' | 'ai' | 'layers' | 'database' | 'wrench';

export interface SkillCategory {
  id: string;
  code: string;
  title: string;
  subtitle: string;
  icon: SkillIconKey;
  items: string[];
}

export interface SkillsContent {
  sectionIndex: string;
  eyebrow: string;
  heading: string;
  description: string;
  categories: SkillCategory[];
}

export interface ProjectLinks {
  liveDemo?: string;
  github?: string;
  privateSource?: boolean;
}

export interface ProjectItem {
  id: string;
  number: string;
  title: string;
  category: string;
  description: string;
  technologies: string[];
  links: ProjectLinks;
  accentVariant: 'orbital' | 'horizon' | 'shield' | 'club';
}

export interface ProjectsContent {
  sectionIndex: string;
  eyebrow: string;
  heading: string;
  description: string;
  projects: ProjectItem[];
}

export type JourneyIconKey = 'compass' | 'graduation' | 'code';

export interface JourneyEntry {
  id: string;
  index: string;
  period: string;
  yearLabel: string;
  title: string;
  category?: string;
  institution?: string;
  description: string;
  highlights?: string[];
  icon: JourneyIconKey;
}

export interface JourneyContent {
  sectionIndex: string;
  heading: string;
  subtitle: string;
  entries: JourneyEntry[];
}

export interface FeaturedAchievement {
  code: string;
  award: string;
  event: string;
  project: string;
  description: string;
  liveDemoUrl: string;
  githubUrl: string;
}

export interface TechnicalMilestone {
  id: string;
  code: string;
  title: string;
  subtitle: string;
}

export interface AchievementsContent {
  sectionIndex: string;
  heading: string;
  subtitle: string;
  featured: FeaturedAchievement;
  milestonesHeading: string;
  milestones: TechnicalMilestone[];
}

export type ContactSocialIcon = 'linkedin' | 'instagram' | 'github';

export interface SocialLink {
  id: string;
  label: string;
  handle: string;
  href: string;
  icon: ContactSocialIcon;
}

export interface ContactContent {
  sectionIndex: string;
  headingLine1: string;
  headingLine2: string;
  description: string;
  email: string;
  emailHref: string;
  resumeHref: string;
  resumeFilename: string;
  socials: SocialLink[];
  footerBrand: string;
  footerText: string;
}
