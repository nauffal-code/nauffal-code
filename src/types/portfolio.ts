export type ProjectCategory = 'flagship' | 'invitation' | 'sandbox';
export type OwnershipType = 'Personal Project' | 'Academic Project';
export type InquiryType = 'freelance' | 'hiring' | 'general';

export interface ProjectCaseStudy {
  overview: string;
  problem: string;
  solution: string;
  role: string;
  architecture: string[];
  keyFeatures: string[];
  challenges: { challenge: string; resolution: string }[];
  outcome: string;
}

export interface Project {
  id: string;
  slug: string;
  title: string;
  subtitle: string;
  category: ProjectCategory;
  ownership: OwnershipType;
  year: string;
  stack: string[];
  filterTags: string[];
  thumbnailUrl?: string;
  thumbnailAlt: string;
  accentColor: string;
  liveUrl?: string;
  internalRoute?: string;
  repoUrl?: string;
  featured: boolean;
  sortOrder: number;
  summary: string;
  caseStudy: ProjectCaseStudy;
}

export interface ExperienceItem {
  id: string;
  type: 'work' | 'volunteer' | 'education';
  organization: string;
  role: string;
  location: string;
  period: string;
  isCurrent: boolean;
  meta?: string;
  highlights: string[];
  coursework?: string[];
}

export interface CertificationItem {
  id: string;
  title: string;
  issuer: string;
  issuedLabel: string;
  detail?: string;
  credentialId?: string;
}

export interface LanguageItem {
  language: string;
  proficiency: string;
  note?: string;
}

export interface SkillGroup {
  category: string;
  items: string[];
}

export interface ServiceItem {
  id: string;
  key: string;
  title: string;
  summary: string;
  deliverables: string[];
}

export interface InquiryRecord {
  id: string;
  name: string;
  email: string;
  phone?: string;
  company?: string;
  inquiryType: InquiryType;
  services: string[];
  message: string;
  createdAt: string;
  emailDelivered: boolean;
}
