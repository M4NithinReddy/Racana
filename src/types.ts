export interface Project {
  id: string;
  title: string;
  category: string;
  image: string;
  description?: string;
}

export interface Service {
  id: string;
  title: string;
  description: string;
  image: string;
}

export type Page = 'home' | 'about' | 'services' | 'portfolio';
