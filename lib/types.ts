export interface NavItem {
  label: string;
  href: string;
}

export type TemplateCategory = 'all' | 'minimal' | 'classic' | 'modern' | 'premium';

export interface Template {
  id: string;
  title: string;
  description: string;
  image: string;
  category: TemplateCategory;
  isPremium?: boolean;
}

export interface Feature {
  id: string;
  title: string;
  description: string;
  icon: string;
}

export interface GalleryItem {
  id: string;
  image: string;
  couple: string;
}

export interface FAQItem {
  id: string;
  question: string;
  answer: string;
}
