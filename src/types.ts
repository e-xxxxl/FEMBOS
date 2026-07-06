export interface Slide {
  id: number;
  title: string;
  subtitle: string;
  description: string;
  image: string;
  primaryCtaText: string;
  secondaryCtaText: string;
  link: string;
}

export interface Stat {
  id: number;
  value: number;
  suffix: string;
  label: string;
  description: string;
}

export interface Service {
  id: string;
  title: string;
  iconName: string; // Lucide icon identifier
  description: string;
  longDescription: string;
  image: string;
  features: string[];
}

export interface Industry {
  id: string;
  title: string;
  description: string;
  image: string;
  highlights: string[];
}

export interface ProcessStep {
  number: string;
  title: string;
  description: string;
}

export interface Testimonial {
  id: number;
  quote: string;
  author: string;
  role: string;
  company: string;
  image: string;
}

export interface Partner {
  id: number;
  name: string;
  logoUrl: string;
}

export type PageId = 'home' | 'about' | 'services' | 'industries' | 'approach' | 'contact';
