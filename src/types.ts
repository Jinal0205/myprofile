export interface Education {
  id: string;
  degree: string;
  institution: string;
  period: string;
  details: string;
  grade?: string;
  highlight?: boolean;
}

export interface Experience {
  id: string;
  role: string;
  company: string;
  period: string;
  responsibilities: string[];
}

export interface SkillCategory {
  id: string;
  title: string;
  skills: { name: string; percentage: number }[];
}

export interface Project {
  id: string;
  title: string;
  description: string;
  features: string[];
  techStack: string[];
  liveUrl?: string;
  githubUrl?: string;
  isFeatured?: boolean;
  imageAlt: string;
}

export interface Certification {
  id: string;
  name: string;
  issuer: string;
}

export interface Achievement {
  id: string;
  title: string;
  description: string;
  icon: string;
}

