export interface PersonalInfo {
  name: string;
  title: string;
  phone: string;
  email: string;
  github: string;
  blog: string;
  summary: string;
  avatar?: string;
}

export interface Education {
  id: string;
  school: string;
  degree: string;
  major: string;
  startDate: string;
  endDate: string;
}

export interface Skill {
  id: string;
  category: string; // e.g., "AI Models", "Prompt Engineering", "Tools"
  description: string;
}

export interface Experience {
  id: string;
  company: string;
  role: string;
  startDate: string;
  endDate: string;
  achievements: string[];
}

export interface Project {
  id: string;
  name: string;
  role: string;
  startDate: string;
  endDate: string;
  background: string;
  actions: string[];
  results: string[];
}

export interface CustomItem {
  id: string;
  title: string;
  subtitle: string;
  date: string;
  details: string[];
}

export interface CustomSection {
  id: string;
  sectionTitle: string;
  items: CustomItem[];
}

export interface ResumeData {
  personalInfo: PersonalInfo;
  education: Education[];
  skills: Skill[];
  experience: Experience[];
  projects: Project[];
  customSections: CustomSection[];
  sectionOrder: string[];
}
