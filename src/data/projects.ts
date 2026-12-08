export interface ProjectItem {
  slug: string;
  number: string;
  title: string;
  shortDescription: string;
  technologies: string[];
  githubUrl?: string;
}

export const PROJECTS: ProjectItem[] = [
  {
    slug: 'tapeye',
    number: '01',
    title: 'TapEye',
    shortDescription:
      'A dual-modal sensor-fusion pipeline combining acoustic impact-sensing (MFCC/spectral features via librosa with SVM/Random Forest) and MobileNetV2 visual analysis via a late-fusion meta-classifier to deliver Good, Borderline, and Reject verdicts on ESP32 edge hardware.',
    technologies: ['Python', 'TensorFlow', 'OpenCV', 'librosa', 'Scikit-learn', 'ESP32'],
    githubUrl: 'https://github.com/YashwanthReddyPuli',
  },
  {
    slug: 'sentinelcache',
    number: '02',
    title: 'SentinelCache',
    shortDescription:
      'A semantic caching and complexity-aware LLM routing gateway built with FastAPI and Qdrant that deduplicates near-repeat queries via adaptive similarity thresholding and routes requests across tiered Groq models (~18x cost differential between tiers), monitored with Prometheus and Grafana.',
    technologies: ['Python', 'FastAPI', 'Qdrant', 'Groq', 'Prometheus', 'Grafana'],
    githubUrl: 'https://github.com/YashwanthReddyPuli',
  },
  {
    slug: 'edubase',
    number: '03',
    title: 'EduBase',
    shortDescription:
      'Co-developed full-stack ERP platform for higher-education student lifecycle management, faculty administration, and real-time analytics using dual-token JWT authentication, MongoDB aggregation pipelines, Server-Sent Events (SSE), Docker, and Jest + Supertest.',
    technologies: ['React', 'TypeScript', 'Node.js', 'MongoDB', 'Docker', 'Jest', 'Supertest'],
    githubUrl: 'https://github.com/YashwanthReddyPuli',
  },
  {
    slug: 'structural-health-monitoring',
    number: '04',
    title: 'Structural Health Monitoring',
    shortDescription:
      'An ongoing exploration of structural health monitoring using image-based analysis and computer vision techniques.',
    technologies: ['Python', 'OpenCV', 'Computer Vision', 'Deep Learning'],
  },
  {
    slug: 'future-experiments',
    number: '05',
    title: 'Future Experiments',
    shortDescription:
      'A structured placeholder for upcoming machine learning, statistical analysis, and exploratory data science experiments.',
    technologies: ['Python', 'Pandas', 'Scikit-learn', 'Jupyter'],
  },
];
