export type ProjectPreviewId = 'tapeye' | 'sentinelcache' | 'vernacular' | 'edubase';

export interface ProjectItem {
  slug: string;
  caseStudyRoute?: string;
  number: string;
  category: string;
  title: string;
  clusterLabel: string;
  shortDescription: string;
  engineeringHighlight?: string;
  technologies: string[];
  githubUrl?: string;
  liveDemoUrl?: string;
  previewId?: ProjectPreviewId;
  featured: boolean;
  resumeBullets?: string[];
}

export const PROJECTS: ProjectItem[] = [
  {
    slug: 'tapeye',
    caseStudyRoute: '/work/tapeye',
    number: '01',
    category: 'Multimodal ML',
    title: 'TapEye',
    clusterLabel: 'Computer Vision',
    shortDescription:
      'Detects produce defects using photographs and the sound of a tap.',
    technologies: ['Python', 'TensorFlow', 'OpenCV', 'Librosa', 'Scikit-learn'],
    githubUrl: 'https://github.com/YashwanthReddyPuli/Tapeye',
    previewId: 'tapeye',
    featured: true,
  },
  {
    slug: 'sentinelcache',
    caseStudyRoute: '/work/sentinelcache',
    number: '02',
    category: 'LLM Infrastructure',
    title: 'SentinelCache',
    clusterLabel: 'LLM Infrastructure',
    shortDescription:
      'Reuses LLM responses when two requests mean the same thing, with safeguards for sensitive changes.',
    engineeringHighlight: '5 → 0 false matches across 45 labelled pairs',
    technologies: ['Python', 'FastAPI', 'Qdrant', 'Sentence Transformers', 'Prometheus'],
    githubUrl: 'https://github.com/YashwanthReddyPuli/Sentinel-Cache',
    previewId: 'sentinelcache',
    featured: true,
  },
  {
    slug: 'vernacular-grievance-chatbot',
    caseStudyRoute: '/work/vernacular-grievance',
    number: '03',
    category: 'Multilingual NLP',
    title: 'Vernacular Grievance Chatbot',
    clusterLabel: 'Applied NLP',
    shortDescription:
      'Classifies civic complaints in English, Hindi and Telugu and routes them to the appropriate department.',
    engineeringHighlight: '3 languages · 6 civic departments',
    technologies: ['Next.js', 'TypeScript', 'Supabase', 'PostgreSQL', 'LLM APIs'],
    githubUrl: 'https://github.com/YashwanthReddyPuli/Vernacular-grievance-chatbot',
    previewId: 'vernacular',
    featured: true,
  },
  {
    slug: 'edubase',
    caseStudyRoute: '/work/edubase',
    number: '04',
    category: 'Backend Systems',
    title: 'EduBase',
    clusterLabel: 'Software Engineering',
    shortDescription:
      'Manages attendance, grades and academic records across student, faculty and administrator accounts.',
    technologies: ['React', 'TypeScript', 'Node.js', 'MongoDB', 'Docker'],
    previewId: 'edubase',
    featured: true,
  },
  {
    slug: 'structural-health-monitoring',
    number: '05',
    category: 'Computer Vision',
    title: 'Structural Health Monitoring',
    clusterLabel: 'Computer Vision',
    shortDescription:
      'Ongoing image-based analysis for detecting surface defects in civil structures.',
    technologies: ['Python', 'OpenCV', 'Deep Learning'],
    featured: false,
  },
];

export const FEATURED_PROJECTS: ProjectItem[] = PROJECTS.filter((p) => p.featured);
