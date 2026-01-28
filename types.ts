
export interface Project {
  title: string;
  description: string;
  tags: string[];
  image: string;
}

export interface Skill {
  name: string;
  icon?: string;
}

export interface SkillCategory {
  category: string;
  proficiency: number;
  skills: string[];
  description: string;
}

export interface Experience {
  role: string;
  company: string;
  period: string;
  location: string;
  details: string[];
}

export interface Certification {
  name: string;
  issuer: string;
}
