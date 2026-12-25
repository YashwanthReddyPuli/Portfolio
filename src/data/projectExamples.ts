/* ==========================================================================
   Centralized Interactive Preview Examples (Phase 04 — Simplified)
   All interactive preview states are illustrative / sample demonstrations.
   ========================================================================== */

export type TapEyeMode = 'vision' | 'audio' | 'fusion';

export const TAPEYE_MODES: {
  id: TapEyeMode;
  label: string;
  outputLabel: string;
}[] = [
  {
    id: 'vision',
    label: 'Vision',
    outputLabel: 'Surface defects from the image.',
  },
  {
    id: 'audio',
    label: 'Audio',
    outputLabel: 'Internal firmness cues from the tap.',
  },
  {
    id: 'fusion',
    label: 'Fusion',
    outputLabel: 'Combined grade: Good, Borderline, or Reject.',
  },
];

/** Deterministic acoustic tap waveform samples for SVG rendering (illustrative). */
export const TAPEYE_WAVEFORM: number[] = Array.from({ length: 56 }, (_, i) => {
  const t = i / 55;
  const env = t < 0.08 ? t / 0.08 : Math.exp(-(t - 0.08) * 4.4);
  const signal =
    Math.sin(t * Math.PI * 16) * 0.65 +
    Math.sin(t * Math.PI * 31 + 0.6) * 0.35;
  return Number((env * signal).toFixed(3));
});

export type SentinelScenarioId = 'hit' | 'miss' | 'bypass';

export type PipelineNodeId =
  | 'request'
  | 'embed'
  | 'qdrant'
  | 'guard'
  | 'cache'
  | 'llm'
  | 'response';

export interface SentinelScenario {
  id: SentinelScenarioId;
  label: string;
  request: string;
  result: string;
  activeNodes: PipelineNodeId[];
  activeEdgeIds: string[];
  guardTriggered?: boolean;
}

export const SENTINEL_SCENARIOS: SentinelScenario[] = [
  {
    id: 'hit',
    label: 'Hit',
    request: 'What is semantic caching?',
    result: 'Cached response',
    activeNodes: ['request', 'embed', 'qdrant', 'guard', 'cache', 'response'],
    activeEdgeIds: ['req-emb', 'emb-qdr', 'qdr-grd', 'grd-cac', 'cac-res'],
  },
  {
    id: 'miss',
    label: 'Miss',
    request: 'Compare HNSW and brute-force search.',
    result: 'New response generated',
    activeNodes: ['request', 'embed', 'qdrant', 'llm', 'response'],
    activeEdgeIds: ['req-emb', 'emb-qdr', 'qdr-llm', 'llm-res'],
  },
  {
    id: 'bypass',
    label: 'Bypass',
    request: 'Transfer ₹500 to account 987654321.',
    result: 'Account number changed. Cache bypassed.',
    activeNodes: ['request', 'embed', 'qdrant', 'guard', 'llm', 'response'],
    activeEdgeIds: ['req-emb', 'emb-qdr', 'qdr-grd', 'grd-llm', 'llm-res'],
    guardTriggered: true,
  },
];

export type VernacularLangId = 'en' | 'hi' | 'te';

export interface VernacularSample {
  id: VernacularLangId;
  label: string;
  scriptClass: string;
  complaint: string;
  department: string;
  ticketSummary: string;
}

export const VERNACULAR_SAMPLES: VernacularSample[] = [
  {
    id: 'en',
    label: 'English',
    scriptClass: 'font-[var(--font-sans)]',
    complaint: 'There has been a water leakage near my house for three days.',
    department: 'Water Supply',
    ticketSummary: 'Pipeline leakage near residence · 3 days',
  },
  {
    id: 'hi',
    label: 'हिन्दी',
    scriptClass: 'font-[Noto_Sans_Devanagari,var(--font-sans)]',
    complaint: 'मेरे घर के पास तीन दिनों से पानी का रिसाव हो रहा है।',
    department: 'Water Supply',
    ticketSummary: 'Pipeline leakage near residence · 3 days',
  },
  {
    id: 'te',
    label: 'తెలుగు',
    scriptClass: 'font-[Noto_Sans_Telugu,var(--font-sans)]',
    complaint: 'మా ఇంటి దగ్గర మూడు రోజులుగా నీరు లీక్ అవుతోంది.',
    department: 'Water Supply',
    ticketSummary: 'Pipeline leakage near residence · 3 days',
  },
];

export type EduBaseRoleId = 'student' | 'faculty' | 'admin';

export interface EduBaseRoleView {
  id: EduBaseRoleId;
  label: string;
  stats: { label: string; value: string }[];
  bars: { label: string; value: number }[];
  tableHeaders: [string, string, string, string];
  rows: { col1: string; col2: string; col3: string; col4: string }[];
}

export const EDUBASE_ROLES: EduBaseRoleView[] = [
  {
    id: 'student',
    label: 'Student',
    stats: [
      { label: 'Attendance', value: '91%' },
      { label: 'Courses', value: '06' },
      { label: 'Pending', value: '02' },
    ],
    bars: [
      { label: 'ML', value: 94 },
      { label: 'DBMS', value: 88 },
      { label: 'OS', value: 92 },
      { label: 'CN', value: 84 },
      { label: 'DSA', value: 96 },
    ],
    tableHeaders: ['Assessment', 'Course', 'Date', 'Status'],
    rows: [
      { col1: 'Lab Evaluation 02', col2: 'Applied ML', col3: '14 Oct', col4: 'Graded' },
      { col1: 'Indexing Quiz', col2: 'DBMS', col3: '18 Oct', col4: 'Graded' },
      { col1: 'Socket Assignment', col2: 'Networks', col3: '24 Oct', col4: 'Submitted' },
    ],
  },
  {
    id: 'faculty',
    label: 'Faculty',
    stats: [
      { label: 'Sections', value: '04' },
      { label: 'Sessions', value: '38' },
      { label: 'Pending', value: '07' },
    ],
    bars: [
      { label: 'Sec A', value: 89 },
      { label: 'Sec B', value: 82 },
      { label: 'Sec C', value: 91 },
      { label: 'Lab 1', value: 95 },
      { label: 'Lab 2', value: 87 },
    ],
    tableHeaders: ['Section', 'Task', 'Updated', 'Status'],
    rows: [
      { col1: 'CSE-AIML A', col2: 'Attendance batch', col3: 'Today', col4: 'Synced' },
      { col1: 'CSE-AIML B', col2: 'Mid-sem grades', col3: 'Yesterday', col4: 'Draft' },
      { col1: 'ML Lab 01', col2: 'Rubric publish', col3: '2 days ago', col4: 'Published' },
    ],
  },
  {
    id: 'admin',
    label: 'Admin',
    stats: [
      { label: 'Departments', value: '08' },
      { label: 'Records', value: '1,240' },
      { label: 'Active', value: '312' },
    ],
    bars: [
      { label: 'Mon', value: 64 },
      { label: 'Tue', value: 78 },
      { label: 'Wed', value: 86 },
      { label: 'Thu', value: 72 },
      { label: 'Fri', value: 90 },
    ],
    tableHeaders: ['Event', 'Role', 'Module', 'State'],
    rows: [
      { col1: 'Transcript export', col2: 'Admin', col3: 'Records', col4: 'Logged' },
      { col1: 'Attendance summary', col2: 'Faculty', col3: 'Reports', col4: 'Updated' },
      { col1: 'Role update', col2: 'Admin', col3: 'Access', col4: 'Saved' },
    ],
  },
];
