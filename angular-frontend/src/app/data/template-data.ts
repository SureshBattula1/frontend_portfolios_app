import { Template, TemplateCategory, TemplateDifficulty } from '../models/template.model';

export const TEMPLATE_DATA: Partial<Template>[] = [
  // Business Templates
  {
    id: 'business-executive',
    name: 'business-executive',
    title: 'Executive Business Portfolio',
    description: 'Professional template for business executives and corporate leaders',
    category: TemplateCategory.BUSINESS,
    difficulty: TemplateDifficulty.INTERMEDIATE,
    preview_image: '/assets/templates/business-executive-preview.jpg',
    thumbnail: '/assets/templates/business-executive-thumb.jpg',
    is_premium: false,
    tags: ['business', 'executive', 'corporate', 'professional'],
    blocks: [
      { type: 'header', title: 'Professional Header', order: 1, is_required: true, default_data: {}, styling: {}, validation_rules: {} },
      { type: 'about', title: 'About Me', order: 2, is_required: true, default_data: {}, styling: {}, validation_rules: {} },
      { type: 'experience', title: 'Work Experience', order: 3, is_required: true, default_data: {}, styling: {}, validation_rules: {} },
      { type: 'achievements', title: 'Key Achievements', order: 4, is_required: false, default_data: {}, styling: {}, validation_rules: {} },
      { type: 'contact', title: 'Contact Information', order: 5, is_required: true, default_data: {}, styling: {}, validation_rules: {} }
    ],
    default_theme_settings: {
      primaryColor: '#1f2937',
      secondaryColor: '#3b82f6',
      fontFamily: 'Inter',
      layout: 'professional'
    }
  },
  {
    id: 'entrepreneur',
    name: 'entrepreneur',
    title: 'Entrepreneur Portfolio',
    description: 'Perfect for startup founders and entrepreneurs',
    category: TemplateCategory.BUSINESS,
    difficulty: TemplateDifficulty.BEGINNER,
    preview_image: '/assets/templates/entrepreneur-preview.jpg',
    thumbnail: '/assets/templates/entrepreneur-thumb.jpg',
    is_premium: false,
    tags: ['entrepreneur', 'startup', 'founder', 'innovation'],
    blocks: [
      { type: 'header', title: 'Hero Section', order: 1, is_required: true, default_data: {}, styling: {}, validation_rules: {} },
      { type: 'about', title: 'My Story', order: 2, is_required: true, default_data: {}, styling: {}, validation_rules: {} },
      { type: 'projects', title: 'Ventures & Projects', order: 3, is_required: true, default_data: {}, styling: {}, validation_rules: {} },
      { type: 'testimonials', title: 'Client Testimonials', order: 4, is_required: false, default_data: {}, styling: {}, validation_rules: {} },
      { type: 'contact', title: 'Get In Touch', order: 5, is_required: true, default_data: {}, styling: {}, validation_rules: {} }
    ],
    default_theme_settings: {
      primaryColor: '#7c3aed',
      secondaryColor: '#fbbf24',
      fontFamily: 'Poppins',
      layout: 'modern'
    }
  },

  // Creative Templates
  {
    id: 'creative-artist',
    name: 'creative-artist',
    title: 'Creative Artist Portfolio',
    description: 'Showcase your artistic work with this stunning visual portfolio',
    category: TemplateCategory.CREATIVE,
    difficulty: TemplateDifficulty.INTERMEDIATE,
    preview_image: '/assets/templates/creative-artist-preview.jpg',
    thumbnail: '/assets/templates/creative-artist-thumb.jpg',
    is_premium: true,
    tags: ['artist', 'creative', 'visual', 'gallery'],
    blocks: [
      { type: 'header', title: 'Artistic Header', order: 1, is_required: true, default_data: {}, styling: {}, validation_rules: {} },
      { type: 'about', title: 'Artist Statement', order: 2, is_required: true, default_data: {}, styling: {}, validation_rules: {} },
      { type: 'gallery', title: 'Portfolio Gallery', order: 3, is_required: true, default_data: {}, styling: {}, validation_rules: {} },
      { type: 'projects', title: 'Recent Works', order: 4, is_required: false, default_data: {}, styling: {}, validation_rules: {} },
      { type: 'contact', title: 'Commission Info', order: 5, is_required: true, default_data: {}, styling: {}, validation_rules: {} }
    ],
    default_theme_settings: {
      primaryColor: '#dc2626',
      secondaryColor: '#fbbf24',
      fontFamily: 'Playfair Display',
      layout: 'gallery'
    }
  },
  {
    id: 'photographer',
    name: 'photographer',
    title: 'Professional Photographer',
    description: 'Perfect template for photographers to showcase their work',
    category: TemplateCategory.CREATIVE,
    difficulty: TemplateDifficulty.ADVANCED,
    preview_image: '/assets/templates/photographer-preview.jpg',
    thumbnail: '/assets/templates/photographer-thumb.jpg',
    is_premium: true,
    tags: ['photographer', 'photography', 'visual', 'portfolio'],
    blocks: [
      { type: 'header', title: 'Photography Header', order: 1, is_required: true, default_data: {}, styling: {}, validation_rules: {} },
      { type: 'about', title: 'About Photographer', order: 2, is_required: true, default_data: {}, styling: {}, validation_rules: {} },
      { type: 'gallery', title: 'Photo Gallery', order: 3, is_required: true, default_data: {}, styling: {}, validation_rules: {} },
      { type: 'services', title: 'Photography Services', order: 4, is_required: false, default_data: {}, styling: {}, validation_rules: {} },
      { type: 'pricing', title: 'Package Pricing', order: 5, is_required: false, default_data: {}, styling: {}, validation_rules: {} },
      { type: 'contact', title: 'Book Session', order: 6, is_required: true, default_data: {}, styling: {}, validation_rules: {} }
    ],
    default_theme_settings: {
      primaryColor: '#000000',
      secondaryColor: '#ffffff',
      fontFamily: 'Montserrat',
      layout: 'masonry'
    }
  },

  // Medical Templates
  {
    id: 'doctor-profile',
    name: 'doctor-profile',
    title: 'Medical Professional',
    description: 'Professional template for doctors and healthcare providers',
    category: TemplateCategory.MEDICAL,
    difficulty: TemplateDifficulty.BEGINNER,
    preview_image: '/assets/templates/doctor-preview.jpg',
    thumbnail: '/assets/templates/doctor-thumb.jpg',
    is_premium: false,
    tags: ['doctor', 'medical', 'healthcare', 'professional'],
    blocks: [
      { type: 'header', title: 'Medical Header', order: 1, is_required: true, default_data: {}, styling: {}, validation_rules: {} },
      { type: 'about', title: 'About Doctor', order: 2, is_required: true, default_data: {}, styling: {}, validation_rules: {} },
      { type: 'education', title: 'Medical Education', order: 3, is_required: true, default_data: {}, styling: {}, validation_rules: {} },
      { type: 'experience', title: 'Medical Experience', order: 4, is_required: true, default_data: {}, styling: {}, validation_rules: {} },
      { type: 'certifications', title: 'Certifications', order: 5, is_required: true, default_data: {}, styling: {}, validation_rules: {} },
      { type: 'services', title: 'Medical Services', order: 6, is_required: false, default_data: {}, styling: {}, validation_rules: {} },
      { type: 'contact', title: 'Appointment Info', order: 7, is_required: true, default_data: {}, styling: {}, validation_rules: {} }
    ],
    default_theme_settings: {
      primaryColor: '#2563eb',
      secondaryColor: '#10b981',
      fontFamily: 'Inter',
      layout: 'medical'
    }
  },

  // Technology Templates
  {
    id: 'software-developer',
    name: 'software-developer',
    title: 'Software Developer Portfolio',
    description: 'Perfect for showcasing coding projects and technical skills',
    category: TemplateCategory.TECHNOLOGY,
    difficulty: TemplateDifficulty.INTERMEDIATE,
    preview_image: '/assets/templates/developer-preview.jpg',
    thumbnail: '/assets/templates/developer-thumb.jpg',
    is_premium: false,
    tags: ['developer', 'coding', 'software', 'tech'],
    blocks: [
      { type: 'header', title: 'Developer Header', order: 1, is_required: true, default_data: {}, styling: {}, validation_rules: {} },
      { type: 'about', title: 'About Developer', order: 2, is_required: true, default_data: {}, styling: {}, validation_rules: {} },
      { type: 'skills', title: 'Technical Skills', order: 3, is_required: true, default_data: {}, styling: {}, validation_rules: {} },
      { type: 'projects', title: 'Coding Projects', order: 4, is_required: true, default_data: {}, styling: {}, validation_rules: {} },
      { type: 'experience', title: 'Work Experience', order: 5, is_required: true, default_data: {}, styling: {}, validation_rules: {} },
      { type: 'blog', title: 'Tech Blog', order: 6, is_required: false, default_data: {}, styling: {}, validation_rules: {} },
      { type: 'contact', title: 'Contact Me', order: 7, is_required: true, default_data: {}, styling: {}, validation_rules: {} }
    ],
    default_theme_settings: {
      primaryColor: '#1f2937',
      secondaryColor: '#06b6d4',
      fontFamily: 'JetBrains Mono',
      layout: 'tech'
    }
  },

  // Education Templates
  {
    id: 'teacher-profile',
    name: 'teacher-profile',
    title: 'Educator Portfolio',
    description: 'Professional template for teachers and educators',
    category: TemplateCategory.EDUCATION,
    difficulty: TemplateDifficulty.BEGINNER,
    preview_image: '/assets/templates/teacher-preview.jpg',
    thumbnail: '/assets/templates/teacher-thumb.jpg',
    is_premium: false,
    tags: ['teacher', 'educator', 'academic', 'professional'],
    blocks: [
      { type: 'header', title: 'Educator Header', order: 1, is_required: true, default_data: {}, styling: {}, validation_rules: {} },
      { type: 'about', title: 'Teaching Philosophy', order: 2, is_required: true, default_data: {}, styling: {}, validation_rules: {} },
      { type: 'education', title: 'Educational Background', order: 3, is_required: true, default_data: {}, styling: {}, validation_rules: {} },
      { type: 'experience', title: 'Teaching Experience', order: 4, is_required: true, default_data: {}, styling: {}, validation_rules: {} },
      { type: 'certifications', title: 'Teaching Certifications', order: 5, is_required: false, default_data: {}, styling: {}, validation_rules: {} },
      { type: 'achievements', title: 'Academic Achievements', order: 6, is_required: false, default_data: {}, styling: {}, validation_rules: {} },
      { type: 'contact', title: 'Contact Information', order: 7, is_required: true, default_data: {}, styling: {}, validation_rules: {} }
    ],
    default_theme_settings: {
      primaryColor: '#7c2d12',
      secondaryColor: '#fbbf24',
      fontFamily: 'Georgia',
      layout: 'academic'
    }
  },

  // Student Template
  {
    id: 'student-profile',
    name: 'student-profile',
    title: 'Student Portfolio',
    description: 'Perfect for students to showcase their academic achievements',
    category: TemplateCategory.STUDENT,
    difficulty: TemplateDifficulty.BEGINNER,
    preview_image: '/assets/templates/student-preview.jpg',
    thumbnail: '/assets/templates/student-thumb.jpg',
    is_premium: false,
    tags: ['student', 'academic', 'university', 'college'],
    blocks: [
      { type: 'header', title: 'Student Header', order: 1, is_required: true, default_data: {}, styling: {}, validation_rules: {} },
      { type: 'about', title: 'About Me', order: 2, is_required: true, default_data: {}, styling: {}, validation_rules: {} },
      { type: 'education', title: 'Academic Background', order: 3, is_required: true, default_data: {}, styling: {}, validation_rules: {} },
      { type: 'projects', title: 'Academic Projects', order: 4, is_required: true, default_data: {}, styling: {}, validation_rules: {} },
      { type: 'skills', title: 'Skills & Interests', order: 5, is_required: false, default_data: {}, styling: {}, validation_rules: {} },
      { type: 'achievements', title: 'Awards & Achievements', order: 6, is_required: false, default_data: {}, styling: {}, validation_rules: {} },
      { type: 'contact', title: 'Contact Me', order: 7, is_required: true, default_data: {}, styling: {}, validation_rules: {} }
    ],
    default_theme_settings: {
      primaryColor: '#3b82f6',
      secondaryColor: '#10b981',
      fontFamily: 'Inter',
      layout: 'student'
    }
  }
];

// Continue in next batch...