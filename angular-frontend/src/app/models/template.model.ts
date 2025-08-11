export interface Template {
  id: string;
  name: string;
  title: string;
  description: string;
  category: TemplateCategory;
  difficulty: TemplateDifficulty;
  preview_image: string;
  thumbnail: string;
  demo_url?: string;
  blocks: TemplateBlock[];
  default_theme_settings: { [key: string]: any };
  styling: { [key: string]: any };
  is_premium: boolean;
  is_active: boolean;
  usage_count: number;
  rating: number;
  tags: string[];
  created_at: Date;
}

export interface TemplateBlock {
  type: string;
  title: string;
  order: number;
  is_required: boolean;
  default_data: { [key: string]: any };
  styling: { [key: string]: any };
  validation_rules: { [key: string]: any };
}

export enum TemplateCategory {
  BUSINESS = 'business',
  CREATIVE = 'creative',
  MEDICAL = 'medical',
  EDUCATION = 'education',
  TECHNOLOGY = 'technology',
  LEGAL = 'legal',
  FINANCE = 'finance',
  ENTERTAINMENT = 'entertainment',
  SPORTS = 'sports',
  CONSULTING = 'consulting',
  FREELANCER = 'freelancer',
  STUDENT = 'student',
  GENERAL = 'general'
}

export enum TemplateDifficulty {
  BEGINNER = 'beginner',
  INTERMEDIATE = 'intermediate',
  ADVANCED = 'advanced'
}

export interface TemplateCreate {
  name: string;
  title: string;
  description: string;
  category: TemplateCategory;
  difficulty: TemplateDifficulty;
  preview_image: string;
  thumbnail: string;
  demo_url?: string;
  blocks: TemplateBlock[];
  default_theme_settings: { [key: string]: any };
  styling: { [key: string]: any };
  is_premium: boolean;
  tags: string[];
}

export interface TemplateFilter {
  category?: TemplateCategory;
  is_premium?: boolean;
  difficulty?: TemplateDifficulty;
  search?: string;
}