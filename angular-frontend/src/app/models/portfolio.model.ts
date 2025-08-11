export interface Portfolio {
  id: string;
  user_id: string;
  title: string;
  slug: string;
  template_id: string;
  description?: string;
  status: PortfolioStatus;
  visibility: PortfolioVisibility;
  password?: string;
  blocks: PortfolioBlock[];
  theme_settings: { [key: string]: any };
  views_count: number;
  created_at: Date;
  updated_at: Date;
  published_at?: Date;
}

export interface PortfolioBlock {
  id: string;
  type: BlockType;
  title: string;
  order: number;
  is_visible: boolean;
  data: { [key: string]: any };
  styling: { [key: string]: any };
}

export enum PortfolioStatus {
  DRAFT = 'draft',
  PUBLISHED = 'published',
  ARCHIVED = 'archived'
}

export enum PortfolioVisibility {
  PUBLIC = 'public',
  PRIVATE = 'private',
  PASSWORD_PROTECTED = 'password_protected'
}

export enum BlockType {
  HEADER = 'header',
  ABOUT = 'about',
  EXPERIENCE = 'experience',
  EDUCATION = 'education',
  SKILLS = 'skills',
  PROJECTS = 'projects',
  CERTIFICATIONS = 'certifications',
  TESTIMONIALS = 'testimonials',
  CONTACT = 'contact',
  GALLERY = 'gallery',
  ACHIEVEMENTS = 'achievements',
  SERVICES = 'services',
  PRICING = 'pricing',
  BLOG = 'blog',
  CUSTOM = 'custom'
}

export interface PortfolioCreate {
  title: string;
  template_id: string;
  description?: string;
  visibility: PortfolioVisibility;
}

export interface PortfolioUpdate {
  title?: string;
  description?: string;
  status?: PortfolioStatus;
  visibility?: PortfolioVisibility;
  password?: string;
  blocks?: PortfolioBlock[];
  theme_settings?: { [key: string]: any };
  seo_settings?: { [key: string]: any };
}

export interface PortfolioPublicView {
  id: string;
  title: string;
  description?: string;
  blocks: PortfolioBlock[];
  theme_settings: { [key: string]: any };
  template_id: string;
}