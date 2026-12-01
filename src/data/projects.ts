export type ChartKind =
  | 'bar-comparison'
  | 'scatter'
  | 'histogram'
  | 'line'
  | 'feature-importance'
  | 'confusion-matrix'
  | 'placeholder';

export interface ProjectChartSpec {
  id: string;
  figureNumber: string;
  title: string;
  caption: string;
  kind: ChartKind;
  isIllustrativePlaceholder?: boolean;
  xLabel?: string;
  yLabel?: string;
  data?: Record<string, string | number>[];
  seriesKeys?: { key: string; label: string; color?: string }[];
  matrixLabels?: string[];
  matrixValues?: number[][];
}

export interface ProjectMetric {
  label: string;
  value: string;
  note: string;
}

export interface ProjectCaseStudy {
  slug: string;
  number: string;
  title: string;
  subtitle: string;
  category: string;
  year: string;
  status: string;
  isProprietary?: boolean;
  shortDescription: string;
  technologies: string[];
  githubUrl?: string;
  liveUrl?: string;
  notebookUrl?: string;
  datasetUrl?: string;
  previewCode: {
    filename: string;
    language: string;
    code: string;
  };
  sidebarMeta: { label: string; value: string }[];
  sidebarEquation?: string;
  overview: string[];
  problemStatement: string[];
  dataset: {
    source: string;
    records: string;
    features: string;
    dataTypes: string;
    missingValues: string;
    characteristics: string[];
  };
  eda: {
    summary: string[];
    charts: ProjectChartSpec[];
  };
  preprocessing: string[];
  methodology: string[];
  implementation: {
    filename: string;
    description: string;
    code: string;
  }[];
  evaluation: {
    summary: string;
    metrics: ProjectMetric[];
    charts: ProjectChartSpec[];
  };
  resultsAndInsights: string[];
  limitationsAndFutureWork: string[];
}

export const PROJECTS: ProjectCaseStudy[] = [
  {
    slug: 'tapeye',
    number: '01',
    title: 'TapEye',
    subtitle: 'Dual-Modal Produce Quality Scanner',
    category: 'AI / Computer Vision',
    year: '2025 — 2026',
    status: 'Proprietary — All Rights Reserved',
    isProprietary: true,
    shortDescription:
      'A dual-modal sensor-fusion pipeline combining acoustic impact-sensing (MFCC/spectral features via librosa) and MobileNetV2 visual analysis to detect both internal and external produce defects on ESP32 edge hardware.',
    technologies: ['Python', 'TensorFlow', 'OpenCV', 'librosa', 'Scikit-learn', 'ESP32'],
    previewCode: {
      filename: 'tapeye_fusion.py',
      language: 'python',
      code: `# Dual-modal late fusion: Acoustic (SVM/RF) + Visual (MobileNetV2)
mfcc = librosa.feature.mfcc(y=tap_audio, sr=sr, n_mfcc=13)
p_acoustic = acoustic_clf.predict_proba(extract_stats(mfcc))
p_visual   = visual_cnn.predict(preprocess_frame(rgb_frame))
verdict    = meta_clf.predict(np.hstack([p_acoustic, p_visual]))  # Good | Borderline | Reject`,
    },
    sidebarMeta: [
      { label: 'MODALITY 01', value: 'Acoustic tap response (MFCCs)' },
      { label: 'MODALITY 02', value: 'RGB visual frame (MobileNetV2)' },
      { label: 'TARGET HARDWARE', value: 'ESP32 edge deployment' },
      { label: 'OUTPUT CLASSES', value: 'Good / Borderline / Reject' },
      { label: 'LICENSE', value: 'Proprietary (All rights reserved)' },
    ],
    sidebarEquation: 'y_hat = argmax_c P_meta(c | p_acoustic, p_visual)',
    overview: [
      'TapEye is a proprietary dual-modal produce quality scanning system engineered to overcome a fundamental blind spot in vision-only agricultural inspection: internal defects that leave no visible surface blemish.',
      'By pairing an acoustic impact-sensing pipeline with a lightweight transfer-learning visual pipeline, TapEye fuses internal structural cues and external surface cues into a unified Good / Borderline / Reject verdict deployable on low-cost ESP32 edge hardware.',
    ],
    problemStatement: [
      'Conventional computer-vision grading systems inspect only the outer skin of produce. Internal bruising, hollow heart, or subsurface spoilage frequently pass visual inspection undetected.',
      'The engineering problem was to design a compact, low-cost sensing and inference pipeline that captures both internal acoustic resonance and external appearance, while remaining lightweight enough for edge deployment.',
    ],
    dataset: {
      source: 'Proprietary multi-modal capture setup (RGB frames + synchronized tap-response audio).',
      records: '[Editable Placeholder — Proprietary dataset size not publicly disclosed]',
      features: 'Acoustic: MFCC & spectral descriptors via librosa; Visual: RGB image tensors resized for MobileNetV2.',
      dataTypes: '16-bit PCM audio waveforms + 24-bit RGB image frames + 3-class ordinal labels.',
      missingValues: 'Synchronized capture gate discards incomplete audio/frame pairs prior to feature extraction.',
      characteristics: [
        'Two heterogeneous modalities (1D time-series audio + 2D spatial RGB imagery).',
        'Three-tier operational verdict: Good, Borderline, and Reject.',
        'Proprietary dataset — exact sample counts and class distributions are withheld.',
      ],
    },
    eda: {
      summary: [
        'Exploratory analysis focused on verifying separability between healthy and internally defective samples in spectral space, alongside inspecting surface blemish contrast in RGB frames.',
        'Because TapEye is a proprietary system, raw dataset distributions and experimental plots are represented below as an editable structural placeholder.',
      ],
      charts: [
        {
          id: 'tapeye-eda-placeholder',
          figureNumber: 'FIG. 01',
          title: 'Multi-Modal Feature Pipeline & Class Verdict Schema',
          caption:
            'Placeholder slot for TapEye spectral/visual EDA distribution plots (proprietary data withheld).',
          kind: 'placeholder',
          isIllustrativePlaceholder: true,
        },
      ],
    },
    preprocessing: [
      'Audio impact signals are trimmed to the transient tap window and transformed into Mel-Frequency Cepstral Coefficients (MFCCs) and spectral summary statistics using librosa.',
      'Visual frames are normalized, cropped/resized via OpenCV to match MobileNetV2 input dimensions, and augmented during training to handle lighting variation.',
      'Modality-level probability outputs are aligned per sample before training the late-fusion meta-classifier.',
    ],
    methodology: [
      'Acoustic Branch: Extracts MFCC and spectral features from tap-response audio and classifies internal integrity using SVM and Random Forest models.',
      'Visual Branch: Uses MobileNetV2 transfer learning to identify external blemishes and surface discoloration.',
      'Late Fusion: Combines calibrated modality predictions via a meta-classifier rather than early raw-feature concatenation, keeping each branch modular and easier to debug on constrained hardware.',
    ],
    implementation: [
      {
        filename: 'acoustic_features.py',
        description: 'Illustrative MFCC and spectral feature extraction structure using librosa.',
        code: `import librosa
import numpy as np

def extract_tap_features(audio: np.ndarray, sr: int = 16000) -> np.ndarray:
    mfcc = librosa.feature.mfcc(y=audio, sr=sr, n_mfcc=13)
    centroid = librosa.feature.spectral_centroid(y=audio, sr=sr)
    return np.hstack([
        np.mean(mfcc, axis=1),
        np.std(mfcc, axis=1),
        np.mean(centroid),
    ])`,
      },
      {
        filename: 'late_fusion_verdict.py',
        description: 'Three-class verdict mapping from late-fusion meta-classifier probabilities.',
        code: `CLASSES = ("Good", "Borderline", "Reject")

def predict_verdict(meta_clf, p_acoustic, p_visual) -> str:
    joint = np.hstack([p_acoustic, p_visual]).reshape(1, -1)
    idx = int(meta_clf.predict(joint)[0])
    return CLASSES[idx]`,
      },
    ],
    evaluation: {
      summary:
        'Evaluation metrics are maintained internally due to the proprietary nature of TapEye. No unverified or fabricated accuracy figures are displayed here.',
      metrics: [
        { label: 'VERDICT SYSTEM', value: '3-Class', note: 'Good / Borderline / Reject' },
        { label: 'DEPLOYMENT TARGET', value: 'ESP32', note: 'Low-cost edge hardware' },
        { label: 'ACCURACY / F1', value: 'Proprietary', note: 'Editable placeholder for internal metrics' },
      ],
      charts: [
        {
          id: 'tapeye-eval-placeholder',
          figureNumber: 'FIG. 02',
          title: 'Confusion Matrix & Modality Ablation (Placeholder)',
          caption:
            'Editable placeholder reserved for proprietary confusion matrix and acoustic-only vs. dual-modal ablation.',
          kind: 'placeholder',
          isIllustrativePlaceholder: true,
        },
      ],
    },
    resultsAndInsights: [
      'Combining acoustic impact sensing with MobileNetV2 visual features addresses the core failure mode of vision-only produce grading—missed internal defects.',
      'Late fusion keeps the acoustic and visual branches decoupled, allowing independent tuning and deployment on low-cost ESP32 edge hardware.',
    ],
    limitationsAndFutureWork: [
      'Acoustic tap-response quality depends on consistent mechanical actuation and ambient noise isolation.',
      'Future iterations can explore quantized on-device neural audio encoders and expanded produce varieties.',
    ],
  },
  {
    slug: 'sentinelcache',
    number: '02',
    title: 'SentinelCache',
    subtitle: 'Complexity-Aware AI API Gateway',
    category: 'Software Engineering / AI Systems',
    year: '2025 — 2026',
    status: 'Completed / Benchmarked',
    shortDescription:
      'A semantic caching and complexity-aware LLM routing gateway built with FastAPI and Qdrant that deduplicates near-repeat queries and routes requests across tiered Groq models (~18x cost differential between tiers).',
    technologies: ['Python', 'FastAPI', 'Qdrant', 'Groq', 'Prometheus', 'Grafana'],
    githubUrl: 'https://github.com/YashwanthReddyPuli',
    previewCode: {
      filename: 'gateway_router.py',
      language: 'python',
      code: `hits = qdrant.search(collection_name="llm_cache", query_vector=emb, limit=1)
if hits and hits[0].score >= adaptive_threshold(complexity):
    return CacheResponse(answer=hits[0].payload["response"], cached=True)
tier = "lightweight" if complexity < 0.45 else "heavyweight"
return await groq_client.complete(prompt, model=TIER_MODELS[tier])`,
    },
    sidebarMeta: [
      { label: 'GATEWAY', value: 'FastAPI (Async Python)' },
      { label: 'VECTOR STORE', value: 'Qdrant (Semantic Cache)' },
      { label: 'MODEL TIERS', value: 'Lightweight vs. Heavyweight Groq' },
      { label: 'OBSERVABILITY', value: 'Prometheus + Grafana' },
      { label: 'KEY BENCHMARK', value: '~18x tier cost differential' },
    ],
    sidebarEquation: 'route(q) = Cache if sim(q, k*) >= tau else Tier(c(q))',
    overview: [
      'SentinelCache is a complexity-aware AI API gateway designed to reduce LLM inference costs and latency in production workloads.',
      'It intercepts incoming prompts, checks a Qdrant vector database for semantically equivalent prior queries using adaptive similarity thresholding, and dynamically routes cache misses to either a lightweight or heavyweight Groq model based on query difficulty.',
    ],
    problemStatement: [
      'Routing every API request to a single fixed heavyweight LLM wastes compute on repeated questions and simple prompts that smaller models handle reliably.',
      'Conversely, naive exact-string caching misses paraphrased repeat queries, while static semantic thresholds risk serving stale or mismatched answers on nuanced reasoning tasks.',
    ],
    dataset: {
      source: 'Evaluation suite prompts & live gateway telemetry logged via Prometheus/Grafana.',
      records: '[Editable Placeholder — Evaluation prompt suite size]',
      features: 'Prompt text, embedding vector, query complexity score, cosine similarity, model tier, latency, token cost.',
      dataTypes: 'Dense float32 embeddings (Qdrant), scalar telemetry metrics, categorical tier labels.',
      missingValues: 'All gateway requests are assigned a deterministic complexity score and trace ID.',
      characteristics: [
        'Mixed workload of near-duplicate queries and varying reasoning complexity.',
        'Evaluated across lightweight and heavyweight Groq model tiers.',
      ],
    },
    eda: {
      summary: [
        'Cost benchmarking across Groq model tiers revealed an ~18x cost differential between the lightweight and heavyweight tiers, establishing the economic rationale for complexity-aware routing.',
        'Figure 01 below visualizes this documented ~18x relative tier cost ratio; additional cache-hit distribution plots remain editable placeholders until full trace logs are exported.',
      ],
      charts: [
        {
          id: 'sentinel-tier-cost',
          figureNumber: 'FIG. 01',
          title: 'Relative Inference Cost Differential Across Groq Model Tiers',
          caption:
            'Documented ~18x relative cost differential between lightweight and heavyweight Groq tiers (normalized to lightweight = 1.0x).',
          kind: 'bar-comparison',
          xLabel: 'Model Tier',
          yLabel: 'Relative Cost (x)',
          data: [
            { tier: 'Semantic Cache Hit (Qdrant)', relativeCost: 0.0 },
            { tier: 'Lightweight Groq Tier', relativeCost: 1.0 },
            { tier: 'Heavyweight Groq Tier', relativeCost: 18.0 },
          ],
          seriesKeys: [{ key: 'relativeCost', label: 'Relative Cost (x)', color: '#557568' }],
        },
      ],
    },
    preprocessing: [
      'Incoming prompts are normalized and embedded into dense vector representations before querying Qdrant.',
      'A complexity classifier scores prompt difficulty to determine both the adaptive similarity threshold and the fallback Groq tier.',
    ],
    methodology: [
      'Semantic Deduplication: Queries Qdrant for nearest-neighbor cached prompts and serves responses directly when similarity exceeds the adaptive threshold.',
      'Complexity-Aware Routing: Routes cache misses to lightweight Groq models for straightforward queries and reserves heavyweight models for complex reasoning.',
      'Observability: Exposes cache hit rate, request latency, and estimated cost savings to Prometheus and Grafana dashboards.',
    ],
    implementation: [
      {
        filename: 'semantic_cache.py',
        description: 'FastAPI gateway lookup with adaptive similarity thresholding in Qdrant.',
        code: `async def resolve_query(prompt: str, qdrant, embedder, router):
    vector = embedder.encode(prompt)
    complexity = router.score_complexity(prompt)
    threshold = min(0.96, 0.88 + 0.08 * complexity)

    hits = qdrant.search(collection_name="prompts", query_vector=vector, limit=1)
    if hits and hits[0].score >= threshold:
        return {"source": "cache", "response": hits[0].payload["response"]}

    tier = router.select_tier(complexity)
    return {"source": f"groq:{tier}", "complexity": complexity}`,
      },
    ],
    evaluation: {
      summary:
        'Evaluation combines documented tier cost benchmarking (~18x cost differential between lightweight and heavyweight Groq tiers) with Prometheus/Grafana telemetry.',
      metrics: [
        { label: 'TIER COST RATIO', value: '~18x', note: 'Heavyweight vs. lightweight Groq tier' },
        { label: 'CACHE ENGINE', value: 'Qdrant', note: 'Adaptive cosine similarity thresholding' },
        { label: 'OBSERVABILITY', value: 'Prometheus + Grafana', note: 'Hit rate, latency & savings suite' },
      ],
      charts: [
        {
          id: 'sentinel-eval-placeholder',
          figureNumber: 'FIG. 02',
          title: 'Cache Hit Rate & Latency Telemetry (Editable Placeholder)',
          caption:
            'Editable placeholder for exported Prometheus/Grafana cache hit rate and p95 latency time series.',
          kind: 'placeholder',
          isIllustrativePlaceholder: true,
        },
      ],
    },
    resultsAndInsights: [
      'Identifying the ~18x cost differential between lightweight and heavyweight Groq tiers demonstrated that routing accuracy has a direct, measurable impact on API economics.',
      'Adaptive thresholding prevents false cache hits on high-complexity prompts while still capturing near-duplicate queries.',
    ],
    limitationsAndFutureWork: [
      'Semantic cache quality depends on embedding model alignment with domain-specific phrasing.',
      'Future work includes automated cache invalidation policies and online calibration of complexity thresholds.',
    ],
  },
  {
    slug: 'structural-health-monitoring',
    number: '03',
    title: 'Structural Health Monitoring',
    subtitle: 'Image-Based Surface & Structural Inspection',
    category: 'Research / Computer Vision',
    year: '2026 — Ongoing',
    status: 'Ongoing Exploration',
    shortDescription:
      'An ongoing exploration of structural health monitoring using image-based analysis and computer vision techniques.',
    technologies: ['Python', 'OpenCV', 'Computer Vision', 'Deep Learning'],
    previewCode: {
      filename: 'shm_explore.py',
      language: 'python',
      code: `# Preliminary image preprocessing pipeline (exploration in progress)
gray = cv2.cvtColor(frame, cv2.COLOR_BGR2GRAY)
clahe = cv2.createCLAHE(clipLimit=2.0, tileGridSize=(8, 8))
enhanced = clahe.apply(gray)`,
    },
    sidebarMeta: [
      { label: 'STAGE', value: 'Early Research / Exploration' },
      { label: 'DOMAIN', value: 'Computer Vision / SHM' },
      { label: 'STATUS', value: 'Active Investigation' },
    ],
    overview: [
      'This is an ongoing research exploration investigating how image-based analysis and computer vision techniques can support structural health monitoring (SHM).',
      'In keeping with strict experimental discipline, no datasets, architectures, or evaluation metrics are claimed prior to completed benchmarks.',
    ],
    problemStatement: [
      'Visual inspection of civil structures is often manual, periodic, and sensitive to lighting, camera angle, and surface texture variations.',
      'The investigation explores how classical computer vision and learned visual representations can assist in consistent image-based structural assessment.',
    ],
    dataset: {
      source: '[Editable Placeholder — Dataset selection & acquisition in progress]',
      records: '[Pending]',
      features: 'RGB surface imagery and associated structural condition annotations.',
      dataTypes: 'Image tensors and condition labels.',
      missingValues: '[To be audited upon dataset finalization]',
      characteristics: ['Preliminary stage — dataset specifications will be documented once finalized.'],
    },
    eda: {
      summary: [
        'Exploratory data analysis will be populated here once the target structural imagery dataset is finalized and audited.',
      ],
      charts: [
        {
          id: 'shm-eda-placeholder',
          figureNumber: 'FIG. 01',
          title: 'Image Dataset Audit & Distribution (Pending)',
          caption: 'Editable placeholder reserved for upcoming SHM exploratory analysis.',
          kind: 'placeholder',
          isIllustrativePlaceholder: true,
        },
      ],
    },
    preprocessing: [
      '[Editable Placeholder — Planned: illumination normalization, scale calibration, and patch extraction.]',
    ],
    methodology: [
      'Currently comparing classical edge/texture descriptors with transfer-learning CNN baselines for surface anomaly detection.',
    ],
    implementation: [
      {
        filename: 'preprocess_stub.py',
        description: 'Preliminary contrast-limited adaptive histogram equalization (CLAHE) stub.',
        code: `import cv2

def normalize_surface_patch(image_bgr):
    gray = cv2.cvtColor(image_bgr, cv2.COLOR_BGR2GRAY)
    clahe = cv2.createCLAHE(clipLimit=2.0, tileGridSize=(8, 8))
    return clahe.apply(gray)`,
      },
    ],
    evaluation: {
      summary: 'No evaluation metrics are reported yet; experiments are currently in progress.',
      metrics: [
        { label: 'STATUS', value: 'In Progress', note: 'Benchmarks pending' },
      ],
      charts: [],
    },
    resultsAndInsights: [
      'Preliminary stage — findings will be documented here once controlled experiments are completed.',
    ],
    limitationsAndFutureWork: [
      'Establishing consistent ground-truth labeling and controlling for environmental lighting remain key priorities.',
    ],
  },
  {
    slug: 'edubase',
    number: '04',
    title: 'EduBase',
    subtitle: 'Enterprise Academic Management Portal (ERP)',
    category: 'Software Engineering / Full-Stack Systems',
    year: '2025 — 2026',
    status: 'Completed / Containerized',
    shortDescription:
      'Co-developed full-stack ERP platform for higher-education student lifecycle management, faculty administration, and real-time analytics using MongoDB aggregation pipelines, SSE, and 100% Jest + Supertest endpoint coverage.',
    technologies: ['React', 'TypeScript', 'Node.js', 'MongoDB', 'Docker', 'Jest', 'Supertest'],
    githubUrl: 'https://github.com/YashwanthReddyPuli',
    previewCode: {
      filename: 'analytics_pipeline.ts',
      language: 'typescript',
      code: `// MongoDB aggregation + SSE stream for live academic analytics
const summary = await AttendanceModel.aggregate([
  { $match: { departmentId } },
  { $group: { _id: "$courseId", avgAttendance: { $avg: "$percentage" } } },
]);
res.write(\`data: \${JSON.stringify(summary)}\\n\\n\`);`,
    },
    sidebarMeta: [
      { label: 'FRONTEND', value: 'React + TypeScript' },
      { label: 'BACKEND', value: 'Node.js + RESTful APIs' },
      { label: 'DATABASE', value: 'MongoDB (Aggregations)' },
      { label: 'REAL-TIME', value: 'Server-Sent Events (SSE)' },
      { label: 'TEST COVERAGE', value: '100% Endpoint Coverage' },
    ],
    overview: [
      'EduBase is a full-stack Enterprise Academic Management Portal (ERP) co-developed to streamline student lifecycle management, faculty administration, and academic analytics for higher-education institutions.',
      'It provides role-based student, faculty, and admin consoles covering gradebooks, attendance tracking, transcripts, and audit logging, secured with dual-token JWT authentication.',
    ],
    problemStatement: [
      'Academic institutions often rely on fragmented spreadsheets or legacy portals that lack real-time analytics, strict role-based auditability, and reliable automated testing.',
    ],
    dataset: {
      source: 'Institutional domain schema (students, faculty, courses, attendance, gradebooks, audit logs).',
      records: 'Relational-style document collections in MongoDB.',
      features: 'Role-scoped academic records, attendance logs, transcript entries, and audit events.',
      dataTypes: 'Structured JSON/BSON documents validated via TypeScript & backend schemas.',
      missingValues: 'Enforced via API request validation and schema constraints.',
      characteristics: [
        'Multi-role access control (Student, Faculty, Admin).',
        'Live analytics computed via MongoDB aggregation pipelines.',
      ],
    },
    eda: {
      summary: [
        'System telemetry and endpoint reliability were verified through automated integration testing rather than offline statistical datasets.',
      ],
      charts: [
        {
          id: 'edubase-coverage',
          figureNumber: 'FIG. 01',
          title: 'Integration Test Coverage Summary',
          caption: 'Verified 100% API endpoint coverage achieved with Jest + Supertest.',
          kind: 'bar-comparison',
          xLabel: 'Verification Scope',
          yLabel: 'Coverage (%)',
          data: [{ scope: 'RESTful API Endpoints (Jest + Supertest)', coverage: 100 }],
          seriesKeys: [{ key: 'coverage', label: 'Coverage (%)', color: '#557568' }],
        },
      ],
    },
    preprocessing: [
      'Dual-token JWT authentication middleware validates access and refresh tokens prior to role-based route execution.',
      'MongoDB aggregation pipelines reshape raw attendance and gradebook records into real-time dashboard summaries.',
    ],
    methodology: [
      'Modular RESTful API architecture with strict role-based access control and audit logging.',
      'Server-Sent Events (SSE) push live aggregation updates to connected admin and faculty consoles without polling overhead.',
      'Full-stack containerization with Docker for reproducible deployment.',
    ],
    implementation: [
      {
        filename: 'sse_stream.ts',
        description: 'Server-Sent Events endpoint streaming live MongoDB aggregation summaries.',
        code: `export function streamAnalytics(req: Request, res: Response) {
  res.setHeader("Content-Type", "text/event-stream");
  res.setHeader("Cache-Control", "no-cache");
  res.flushHeaders();
  // Push aggregated updates as academic records change
}`,
      },
    ],
    evaluation: {
      summary: 'Verified through a comprehensive Jest + Supertest integration test suite and Dockerized deployment.',
      metrics: [
        { label: 'ENDPOINT COVERAGE', value: '100%', note: 'Jest + Supertest integration suite' },
        { label: 'AUTH ARCHITECTURE', value: 'Dual-Token JWT', note: 'Role-based access + audit logs' },
        { label: 'DEPLOYMENT', value: 'Docker', note: 'Containerized full-stack setup' },
      ],
      charts: [],
    },
    resultsAndInsights: [
      'Achieving 100% endpoint coverage with Jest and Supertest prevented regressions across role-based gradebook and transcript workflows.',
      'Using SSE over MongoDB aggregation pipelines delivered live analytics with minimal client-side complexity.',
    ],
    limitationsAndFutureWork: [
      'Future extensions could incorporate predictive early-warning models for student attendance and academic performance.',
    ],
  },
  {
    slug: 'future-experiments',
    number: '05',
    title: 'Future Experiments',
    subtitle: 'Machine Learning & Statistical Analysis Lab',
    category: 'Data Science / Open Notebook',
    year: 'Upcoming',
    status: 'Editable Template',
    shortDescription:
      'A structured placeholder for upcoming machine learning, statistical analysis, and exploratory data science experiments.',
    technologies: ['Python', 'Pandas', 'Scikit-learn', 'Recharts', 'Jupyter'],
    previewCode: {
      filename: 'experiment_template.py',
      language: 'python',
      code: `# Standard experimental workflow template
X_train, X_test, y_train, y_test = train_test_split(
    X, y, test_size=0.2, stratify=y, random_state=42
)
pipeline.fit(X_train, y_train)`,
    },
    sidebarMeta: [
      { label: 'STATUS', value: 'Template / Ready for Data' },
      { label: 'WORKFLOW', value: 'EDA -> Baseline -> Evaluation' },
    ],
    overview: [
      'This case study slot is reserved for upcoming machine learning, statistical analysis, and data science experiments.',
      'All sections follow the same editorial code-column specification so new experiments can be added directly in src/data/projects.ts.',
    ],
    problemStatement: ['[Editable Placeholder — Define the target research question or predictive task.]'],
    dataset: {
      source: '[Editable Placeholder — Dataset source]',
      records: '[Pending]',
      features: '[Pending]',
      dataTypes: '[Pending]',
      missingValues: '[Pending]',
      characteristics: ['[Editable Placeholder — Document dataset characteristics here.]'],
    },
    eda: {
      summary: ['[Editable Placeholder — Add histograms, scatter plots, or correlation matrices once data is loaded.]'],
      charts: [
        {
          id: 'future-eda-placeholder',
          figureNumber: 'FIG. 01',
          title: 'Exploratory Data Analysis (Placeholder)',
          caption: 'Editable chart slot ready for Recharts data.',
          kind: 'placeholder',
          isIllustrativePlaceholder: true,
        },
      ],
    },
    preprocessing: ['[Editable Placeholder — Document cleaning, encoding, scaling, and train/test splits.]'],
    methodology: ['[Editable Placeholder — Document baseline and candidate models.]'],
    implementation: [
      {
        filename: 'baseline.py',
        description: 'Reproducible Scikit-learn pipeline template.',
        code: `from sklearn.model_selection import cross_val_score
from sklearn.pipeline import make_pipeline
from sklearn.preprocessing import StandardScaler
from sklearn.linear_model import LogisticRegression

pipe = make_pipeline(StandardScaler(), LogisticRegression(max_iter=1000))`,
      },
    ],
    evaluation: {
      summary: '[Editable Placeholder — Record only calculated evaluation metrics.]',
      metrics: [{ label: 'METRICS', value: 'Pending', note: 'No fabricated values' }],
      charts: [],
    },
    resultsAndInsights: ['[Editable Placeholder — Summarize empirical findings.]'],
    limitationsAndFutureWork: ['[Editable Placeholder — Note constraints and next steps.]'],
  },
];
