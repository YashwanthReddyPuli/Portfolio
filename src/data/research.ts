export interface ResearchNote {
  slug: string;
  index: string;
  date: string;
  topic: string;
  status: 'Active Notebook' | 'Technical Note' | 'Draft / Open Question';
  title: string;
  abstract: string;
  technologies: string[];
  equation?: string;
  codeSnippet?: {
    filename: string;
    code: string;
  };
  sections: {
    heading: string;
    body: string[];
  }[];
}

export const RESEARCH_NOTES: ResearchNote[] = [
  {
    slug: 'late-fusion-acoustic-visual',
    index: 'NOTE 01',
    date: '2026 — ONGOING',
    topic: 'Sensor Fusion / Edge ML',
    status: 'Technical Note',
    title: 'Acoustic-Visual Late Fusion for Non-Destructive Quality Inspection',
    abstract:
      'Notes on combining tap-response spectral features (MFCCs) with MobileNetV2 visual embeddings when single-modality vision models fail to capture subsurface or internal defects.',
    technologies: ['Python', 'librosa', 'Scikit-learn', 'MobileNetV2', 'ESP32'],
    equation: 'P(y | x_a, x_v) = g(f_acoustic(x_a), f_visual(x_v))',
    codeSnippet: {
      filename: 'fusion_sketch.py',
      code: `import numpy as np

def late_fusion_probs(p_acoustic: np.ndarray, p_visual: np.ndarray, w_a: float = 0.45):
    """Weighted probability blend before meta-classifier calibration."""
    w_v = 1.0 - w_a
    return w_a * p_acoustic + w_v * p_visual`,
    },
    sections: [
      {
        heading: 'Motivation',
        body: [
          'Surface-level RGB inspection cannot reliably detect internal bruising or hollow cavities. Acoustic impact response carries complementary structural information through resonant frequency shifts and damping.',
          'Rather than concatenating raw features early—where high-dimensional visual tensors can overwhelm compact spectral vectors—late fusion allows each modality to be calibrated independently before a meta-classifier produces a unified Good / Borderline / Reject verdict.',
        ],
      },
      {
        heading: 'Open Engineering Questions',
        body: [
          'Quantifying sensitivity to ambient noise floor variations on low-cost ESP32 microphone front-ends.',
          'Balancing class thresholds for the Borderline state to minimize false accepts without excessive false rejections.',
        ],
      },
    ],
  },
  {
    slug: 'semantic-cache-thresholding',
    index: 'NOTE 02',
    date: '2026 — TECHNICAL NOTE',
    topic: 'LLM Infrastructure / Vector Search',
    status: 'Technical Note',
    title: 'Adaptive Similarity Thresholding in Semantic LLM Caching',
    abstract:
      'Investigating cosine-similarity cutoffs in Qdrant vector space to balance cache hit rate against semantic drift, paired with complexity-aware tiered routing.',
    technologies: ['Python', 'FastAPI', 'Qdrant', 'Groq', 'Prometheus'],
    equation: 'sim(q, k) = (q · k) / (||q|| ||k||) >= tau(complexity(q))',
    codeSnippet: {
      filename: 'threshold_policy.py',
      code: `def adaptive_threshold(complexity_score: float, base: float = 0.88) -> float:
    """Tighter similarity threshold for high-complexity reasoning queries."""
    return min(0.96, base + 0.08 * complexity_score)`,
    },
    sections: [
      {
        heading: 'Observation',
        body: [
          'A static cosine similarity threshold treats trivial factual lookups and multi-step reasoning prompts identically. Small lexical differences in complex prompts can invert logical intent even when embedding similarity exceeds 0.85.',
          'Pairing adaptive thresholding with tiered routing across lightweight and heavyweight Groq models—where benchmarking showed an ~18x cost differential between tiers—allows systems to reserve expensive models for genuinely novel, high-complexity queries.',
        ],
      },
    ],
  },
  {
    slug: 'image-based-shm-notes',
    index: 'NOTE 03',
    date: '2026 — EXPLORATION',
    topic: 'Computer Vision / Civil Infrastructure',
    status: 'Active Notebook',
    title: 'Image-Based Structural Health Monitoring: Preliminary Literature & Framing',
    abstract:
      'Working notebook framing how vision-based surface crack and deformation cues can be structured into reproducible datasets without overstating early experimental claims.',
    technologies: ['Python', 'OpenCV', 'PyTorch / TensorFlow'],
    sections: [
      {
        heading: 'Scope & Discipline',
        body: [
          'This notebook tracks problem formulation, lighting/scale normalization challenges, and annotation consistency for image-based structural health monitoring.',
          'Experimental datasets, model benchmarks, and quantitative results will be recorded here only once verified runs are completed.',
        ],
      },
    ],
  },
];
