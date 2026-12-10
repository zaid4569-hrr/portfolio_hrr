export interface SiteProfile {
  name: string;
  title: string;
  location: string;
  phone?: string;
  email?: string;
  pitch: string;
  aboutBio: string;
  roles: string[];
  avatar: string;
  fullPortrait: string;
  resumeUrl: string;
  availability: string;
  degreeShort: string;
}

export interface StatItem {
  id: string;
  value: string;
  label: string;
  sublabel?: string;
}

export interface ServiceItem {
  id: string;
  title: string;
  description: string;
  icon: 'shield' | 'activity' | 'network' | 'code' | 'terminal' | 'users';
  tags: string[];
}

export interface ExperienceItem {
  id: string;
  role: string;
  company: string;
  period: string;
  points: string[];
  badge?: string;
}

export interface EducationItem {
  id: string;
  institution: string;
  degree: string;
  period: string;
  grade?: string;
}

export interface SkillCategory {
  category: string;
  items: string[];
}

export interface ProjectItem {
  id: string;
  title: string;
  subtitle?: string;
  category: 'Cybersecurity' | '3D & Web' | 'Networking';
  period?: string;
  description: string;
  problem?: string;
  architecture?: string;
  highlights?: string[];
  tags: string[];
  repoUrl: string;
  demoUrl: string;
  image?: string;
  highlight?: boolean;
  award?: string;
}

export interface CredentialItem {
  id: string;
  title: string;
  issuer?: string;
  category: 'Certificate' | 'Badge' | 'Hackathon';
  date: string;
  validUntil?: string;
  score?: string;
  credentialId?: string;
  description?: string;
  url: string;
  imageUrl?: string;
}

export interface Socials {
  github: string;
  linkedin: string;
  credly?: string;
  leetcode?: string;
  youtube: string;
  instagram: string;
  topmate: string;
  email: string;
}

export interface ThemeColors {
  bg: string;
  surface: string;
  primary: string;
  secondary: string;
  accent: string;
  text: string;
  muted: string;
}

export interface SiteConfig {
  profile: SiteProfile;
  stats: StatItem[];
  services: ServiceItem[];
  experience: ExperienceItem[];
  education: EducationItem[];
  skills: SkillCategory[];
  projects: ProjectItem[];
  credentials: CredentialItem[];
  interests: string[];
  socials: Socials;
  theme: {
    colors: ThemeColors;
  };
}
