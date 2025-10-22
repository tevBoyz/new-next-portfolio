export type Section = 'home' | 'about' | 'experience' | 'projects' | 'skills' | 'contact';

export interface Skill {
  name: string;
  Icon: React.FC<React.SVGProps<SVGSVGElement>>;
}

export interface Project {
  title: string;
  description: string;
  tags: string[];
  imageUrl: string;
  liveUrl?: string;
  repoUrl?: string;
}

export interface Experience {
  role: string;
  company: string;
  period: string;
  description: string;
  technologies: string[];
}