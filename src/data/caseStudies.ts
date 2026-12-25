import type { ProjectPreviewId } from './projects';

export interface BenchmarkRow {
  policy: string;
  falseMatches: string;
  precision: string;
  hitRate: string;
  highlight?: boolean;
}

export interface CaseStudyDecision {
  title: string;
  detail: string;
}

export interface CaseStudy {
  slug: string;
  route: string;
  title: string;
  category: string;
  summary: string;
  githubUrl?: string;
  previewId: ProjectPreviewId;
  problem: string;
  howItWorks: string;
  decisions: CaseStudyDecision[];
  results: string;
  limitations: string;
  benchmark?: {
    caption: string;
    rows: BenchmarkRow[];
  };
  nextSlug: string;
}

export const CASE_STUDIES: CaseStudy[] = [
  {
    slug: 'tapeye',
    route: '/work/tapeye',
    title: 'TapEye',
    category: 'Multimodal ML / Computer Vision',
    summary: 'Detects produce defects using photographs and the sound of a tap.',
    githubUrl: 'https://github.com/YashwanthReddyPuli/Tapeye',
    previewId: 'tapeye',
    problem:
      'Visual inspection only sees surface defects. Internal bruising, hollowness, and softening often look fine from the outside, while an acoustic tap alone misses discoloration, cuts, and skin damage.',
    howItWorks:
      'TapEye runs two separate branches on the same piece of produce. A fine-tuned MobileNetV2 model scores 224×224 RGB photographs for visible defects. In parallel, Librosa extracts 13 MFCCs, FFT magnitude features, spectral centroid, RMS energy, and zero-crossing rate from 22.05 kHz tap recordings for an acoustic classifier (SVM / Random Forest). A logistic regression meta-classifier combines both probability vectors through late fusion into a final Good, Borderline, or Reject grade.',
    decisions: [
      {
        title: 'Late fusion over joint training',
        detail:
          'Combining class probabilities from independent image and audio models kept training simple on a small dataset and made it possible to evaluate each modality separately.',
      },
      {
        title: 'Classical features for audio',
        detail:
          'Handcrafted spectral features paired with SVM and Random Forest classifiers gave a transparent baseline without needing large amounts of labelled impact audio.',
      },
      {
        title: 'MobileNetV2 backbone',
        detail:
          'Transfer learning with a lightweight CNN reduced training cost and kept inference practical for a single-device prototype.',
      },
    ],
    results:
      'Evaluated the audio, visual, and fused models across three quality grades using per-class precision, recall, F1 scores, and confusion matrices. The interactive preview above is illustrative and does not run live inference.',
    limitations:
      'Built as a prototype rather than a production sorter. Consistent microphone placement, background noise, and lighting variation remain open challenges for broader generalization.',
    nextSlug: 'sentinelcache',
  },
  {
    slug: 'sentinelcache',
    route: '/work/sentinelcache',
    title: 'SentinelCache',
    category: 'LLM Infrastructure / Semantic Caching',
    summary:
      'Reuses LLM responses when two requests mean the same thing, with safeguards for sensitive changes.',
    githubUrl: 'https://github.com/YashwanthReddyPuli/Sentinel-Cache',
    previewId: 'sentinelcache',
    problem:
      'Standard semantic caches match prompts by embedding similarity alone. Two requests like "Transfer ₹500 to account 123456789" and "Transfer ₹500 to account 987654321" sit almost on top of each other in vector space, so naive similarity matching can serve the wrong answer.',
    howItWorks:
      'Each incoming prompt is embedded with Sentence Transformers and checked against Qdrant. Before returning a cached response, SentinelCache raises the similarity threshold for sensitive actions and runs guards for negation and changed entities such as account numbers. If a guard rejects reuse, the request is forwarded to the LLM for fresh inference. Cache hits, latency, and usage are instrumented with Prometheus and Grafana.',
    decisions: [
      {
        title: 'Safety guards after vector search',
        detail:
          'Running explicit entity and negation checks on top of similarity search prevents subtle wording changes from causing wrong cache hits.',
      },
      {
        title: 'Stricter thresholds for sensitive prompts',
        detail:
          'Informational queries can tolerate a looser similarity cutoff, while transactional or high-risk requests require near-exact agreement or fresh generation.',
      },
    ],
    results:
      'Evaluated across 45 labelled prompt pairs comparing a fixed 0.92 threshold, an adaptive policy, and the hybrid guarded policy. Guards eliminated false matches at the cost of lower cache reuse.',
    limitations:
      'The evaluation covers 45 labelled prompt pairs rather than production traffic. Stricter guarding cuts hit rate from 22.2% to 11.1%, so deployments need to weigh safety against cost savings.',
    benchmark: {
      caption: 'Sentinel-Cache README evaluation (45 labelled prompt pairs)',
      rows: [
        { policy: 'Fixed (0.92)', falseMatches: '5', precision: '0.50', hitRate: '22.2%' },
        { policy: 'Adaptive', falseMatches: '2', precision: '0.71', hitRate: '15.6%' },
        {
          policy: 'Hybrid Guard',
          falseMatches: '0',
          precision: '1.00',
          hitRate: '11.1%',
          highlight: true,
        },
      ],
    },
    nextSlug: 'vernacular-grievance',
  },
  {
    slug: 'vernacular-grievance',
    route: '/work/vernacular-grievance',
    title: 'Vernacular Grievance Chatbot',
    category: 'Applied AI / Multilingual NLP',
    summary:
      'Classifies civic complaints in English, Hindi and Telugu and routes them to the appropriate department.',
    githubUrl: 'https://github.com/YashwanthReddyPuli/Vernacular-grievance-chatbot',
    previewId: 'vernacular',
    problem:
      'Municipal grievance portals often assume residents can write formal English descriptions and already know which department owns an issue. Regional-language, Romanised, and mixed-language complaints are easily misrouted.',
    howItWorks:
      'Incoming complaints in English, Hindi, or Telugu first pass through rule-based keyword matching covering native scripts, Romanised text, and code-switched phrases across six civic departments. When matches are ambiguous, an LLM resolves the category and drafts a structured ticket containing the issue, location, urgency, and requested action. Residents review the matched keywords and candidate department before submitting to Supabase PostgreSQL.',
    decisions: [
      {
        title: 'Rules first, LLM for ambiguity',
        detail:
          'Deterministic keyword matching handles clear cases predictably and cheaply while reserving LLM calls for overlapping or unclear complaints.',
      },
      {
        title: 'Editable confirmation step',
        detail:
          'Showing matched terms and letting residents adjust the department and ticket text prevents silent misrouting before storage.',
      },
    ],
    results:
      'Supports three languages across six civic departments with explainable routing and a department dashboard for filtering tickets by category and status. The preview above uses sample data.',
    limitations:
      'Dictionary coverage needs ongoing maintenance for local slang and spelling variations, and LLM fallback introduces latency and API cost on ambiguous inputs.',
    nextSlug: 'edubase',
  },
  {
    slug: 'edubase',
    route: '/work/edubase',
    title: 'EduBase',
    category: 'Software Engineering / Backend Systems',
    summary:
      'Manages attendance, grades and academic records across student, faculty and administrator accounts.',
    previewId: 'edubase',
    problem:
      'Academic portals serve very different workflows from the same underlying records: students check standing, faculty update attendance and grades, and administrators oversee department-wide records and audits.',
    howItWorks:
      'EduBase pairs a React and TypeScript frontend with a Node.js and MongoDB backend. REST endpoints enforce JWT authentication, role-based access control, and audit logging. MongoDB aggregation pipelines compute summary statistics, while Server-Sent Events refresh open views when records change. API integration tests run with Jest and Supertest, and the application is packaged with Docker.',
    decisions: [
      {
        title: 'Server-Sent Events over WebSockets',
        detail:
          'Dashboard updates only flow from server to client, so SSE avoided bidirectional WebSocket complexity while keeping views current.',
      },
      {
        title: 'Aggregation pipelines in MongoDB',
        detail:
          'Computing attendance and grade summaries in the database kept API payloads small and reduced repeated calculation logic on the client.',
      },
    ],
    results:
      'Delivered separate student, faculty, and administrator workflows with role-based permissions, audit logs, and automated API integration tests. The interactive preview above uses synthetic sample data.',
    limitations:
      'Co-developed as an academic project rather than a live institutional deployment. Large-scale concurrency and external ERP integrations were not tested.',
    nextSlug: 'tapeye',
  },
];

export function getCaseStudyBySlug(slug: string): CaseStudy | undefined {
  return CASE_STUDIES.find((cs) => cs.slug === slug);
}
