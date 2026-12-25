export interface ProjectItem {
  slug: string;
  number: string;
  title: string;
  clusterLabel: string;
  shortDescription: string;
  technologies: string[];
  githubUrl?: string;
  resumeBullets?: string[];
}

export const PROJECTS: ProjectItem[] = [
  {
    slug: 'tapeye',
    number: '01',
    title: 'TapEye',
    clusterLabel: 'Computer Vision',
    shortDescription:
      'A dual-modal sensor-fusion pipeline combining acoustic impact-sensing (MFCC/spectral features via librosa with SVM/Random Forest) and MobileNetV2 visual analysis via a late-fusion meta-classifier to deliver Good, Borderline, and Reject verdicts on ESP32 edge hardware.',
    technologies: ['Python', 'TensorFlow', 'Scikit-learn', 'OpenCV', 'librosa', 'FastAPI'],
    githubUrl: 'https://github.com/YashwanthReddyPuli/Tapeye',
    resumeBullets: [
      'Built a prototype that grades produce from a photograph and an audio recording of a tap.',
      'Extracted mel-frequency cepstral coefficients (MFCCs), spectral features and signal energy from tap recordings to train an acoustic classifier.',
      'Fine-tuned MobileNetV2 to identify visible defects and combined its class probabilities with the acoustic predictions using logistic regression.',
      'Compared the audio, image and combined models using per-class precision, recall, F1 scores and confusion matrices across three quality grades.',
    ],
  },
  {
    slug: 'sentinelcache',
    number: '02',
    title: 'SentinelCache',
    clusterLabel: 'LLM Infrastructure',
    shortDescription:
      'A semantic caching and complexity-aware LLM routing gateway built with FastAPI and Qdrant that searches for similar prompts, raises thresholds for sensitive actions, checks for negation and changed identifiers, and tracks cache telemetry with Prometheus and Grafana.',
    technologies: [
      'Python',
      'FastAPI',
      'Qdrant',
      'sentence-transformers',
      'Groq',
      'Prometheus',
      'Grafana',
    ],
    githubUrl: 'https://github.com/YashwanthReddyPuli/Sentinel-Cache',
    resumeBullets: [
      'Built a gateway that searches Qdrant for similar prompts before routing a request to a language model. Raised the similarity threshold for sensitive actions such as transfers and refunds.',
      'Added checks for negation and changed identifiers so that requests with similar wording but different intent or account details trigger a fresh response.',
      'Benchmarked three cache policies on 45 labelled prompt pairs. Compared with a fixed threshold, the guarded policy reduced false matches from five to zero while recall fell from 20% to 12%.',
      'Tracked cache hits, response times and model usage with Prometheus and Grafana.',
    ],
  },
  {
    slug: 'vernacular-grievance-chatbot',
    number: '03',
    title: 'Vernacular Grievance Chatbot',
    clusterLabel: 'Applied NLP',
    shortDescription:
      'A civic complaint routing classifier supporting English, Hindi, and Telugu across six departments—handling native scripts, Romanised text, and mixed-language requests—paired with LLM-assisted ticket drafting and a department filtering dashboard.',
    technologies: ['Next.js', 'TypeScript', 'Supabase', 'PostgreSQL', 'LLM APIs'],
    githubUrl: 'https://github.com/YashwanthReddyPuli/Vernacular-grievance-chatbot',
    resumeBullets: [
      'Built a classifier that routes complaints in English, Hindi and Telugu to six civic departments. Keyword matching supports native scripts, Romanised text and mixed-language requests.',
      'Used a language model to resolve ambiguous matches and draft tickets with the issue, location, urgency and requested action.',
      'Displayed matched keywords and candidate categories so residents could review the routing decision, correct uncertain classifications and edit tickets before submission.',
      'Created a department dashboard to filter submitted tickets by category and status.',
    ],
  },
  {
    slug: 'edubase',
    number: '04',
    title: 'EduBase',
    clusterLabel: 'Software Engineering',
    shortDescription:
      'Co-developed full-stack academic management portal with role-based student, faculty, and administrator consoles, JWT authentication, audit logs, MongoDB aggregation pipelines, Server-Sent Events (SSE), Docker containerization, and Jest + Supertest integration tests.',
    technologies: ['React', 'TypeScript', 'Node.js', 'MongoDB', 'Docker', 'Jest', 'Supertest'],
    resumeBullets: [
      'Co-developed an academic portal with separate student, faculty and administrator views for attendance, gradebooks and transcripts.',
      'Built REST APIs with role-based access controls, JWT authentication and audit logs for academic records.',
      'Used MongoDB aggregation pipelines to calculate academic statistics and Server-Sent Events to refresh dashboards when records changed.',
      'Wrote API integration tests with Jest and Supertest and packaged the application with Docker.',
    ],
  },
  {
    slug: 'structural-health-monitoring',
    number: '05',
    title: 'Structural Health Monitoring',
    clusterLabel: 'Computer Vision',
    shortDescription:
      'An ongoing exploration of structural health monitoring using image-based analysis and computer vision techniques.',
    technologies: ['Python', 'OpenCV', 'Computer Vision', 'Deep Learning'],
  },
];
