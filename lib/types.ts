export interface NavItem {
  label: string;
  href: string;
}

export type TemplateCategory = 'all' | 'minimal' | 'classic' | 'modern' | 'premium';

export interface Template {
  id: string;
  title: string;
  description: string;
  /** Ảnh preview — ưu tiên imageFull (scan toàn bộ thiệp) */
  image: string;
  imageFull?: string;
  thumbnailUrl?: string;
  category: TemplateCategory;
  isPremium?: boolean;
  status?: string;
  brideName?: string;
  groomName?: string;
  createdAt?: string;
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
