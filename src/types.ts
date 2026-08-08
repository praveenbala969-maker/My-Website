export type PageId = 'home' | 'services' | 'about' | 'portfolio' | 'contact';

export interface ServiceItem {
  id: string;
  title: string;
  shortDesc: string;
  fullDesc: string;
  iconName: string;
  accentColor: 'primary' | 'secondary' | 'accent';
  deliverables: string[];
  techStack: string[];
  avgTimeline: string;
}

export interface PortfolioItem {
  id: string;
  title: string;
  category: 'SaaS' | 'Fintech' | 'HealthTech' | 'AI & ML' | 'E-Commerce' | 'CyberSecurity';
  shortDesc: string;
  fullDesc: string;
  clientName: string;
  year: string;
  image: string;
  metrics: { label: string; value: string }[];
  tags: string[];
  challenge: string;
  solution: string;
  testimonial?: {
    quote: string;
    author: string;
    role: string;
  };
}

export interface TeamMember {
  id: string;
  name: string;
  role: string;
  bio: string;
  image: string;
  specialties: string[];
  linkedinUrl?: string;
  githubUrl?: string;
}

export interface Testimonial {
  id: string;
  quote: string;
  author: string;
  role: string;
  company: string;
  avatar: string;
  rating: number;
}

export interface FAQItem {
  question: string;
  answer: string;
  category: 'general' | 'process' | 'security' | 'pricing';
}
