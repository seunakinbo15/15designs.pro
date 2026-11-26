export type ProjectCategory =
  | 'Brand Identity'
  | 'Campaigns & Social'
  | 'AI Video Ads';

export interface Project {
  slug: string;
  featured: boolean;
  title: string;
  client: string;
  sector: string;
  category: ProjectCategory;
  problemSummary_en: string;
  problemSummary_fr: string;
  challenge_en: string;
  challenge_fr: string;
  solution_en: string;
  solution_fr: string;
  deliverables_en: string[];
  deliverables_fr: string[];
  coverImage: string;
  galleryImages: string[];
  videoUrl: string;
}

export interface ProjectsData {
  projects: Project[];
}
