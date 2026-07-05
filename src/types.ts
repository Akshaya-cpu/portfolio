export interface Project {
  id: string;
  title: string;
  description: string;
  longDescription: string;
  techStack: string[];
  features: string[];
  liveDemoUrl?: string;
  githubUrl?: string;
  image: string;
  category: 'AI/ML' | 'Full Stack' | 'Python';
}

export interface ExperienceItem {
  id: string;
  role: string;
  company: string;
  location: string;
  period: string;
  description: string[];
  skillsLearned: string[];
}

export interface SkillCategory {
  title: string;
  skills: {
    name: string;
    level: number; // 0 to 100
    icon: string;
    color: string;
  }[];
}

export interface ChatMessage {
  id: string;
  sender: 'user' | 'assistant';
  text: string;
  timestamp: string;
  suggestedPrompts?: string[];
}

export interface GithubStats {
  commits: number;
  pullRequests: number;
  repositories: number;
  stars: number;
  languages: { name: string; percentage: number; color: string }[];
}

export interface Testimonial {
  id: string;
  name: string;
  role: string;
  company: string;
  text: string;
  avatar: string;
}

export interface AIFact {
  id: string;
  category: string;
  fact: string;
  impact: string;
}
