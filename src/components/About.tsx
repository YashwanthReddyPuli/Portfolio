import type { ReactNode } from 'react';
import { motion } from 'framer-motion';
import {
  BarChart3,
  Building2,
  GraduationCap,
  Layers,
  Lightbulb,
  Target,
} from 'lucide-react';
import { PROFILE } from '../data/profile';

const CORE_STACK_GROUPS = [
  {
    category: 'Machine Learning & Data Science',
    items: 'Python · NumPy · Pandas · Scikit-learn · Statistical Analysis · Exploratory Data Analysis (EDA)',
  },
  {
    category: 'Deep Learning & AI',
    items: 'PyTorch · TensorFlow · OpenCV · Computer Vision · Deep Learning',
  },
  {
    category: 'LLM & Applied AI',
    items: 'LangChain · LLM Applications · Semantic Search · Vector Databases',
  },
];

interface DossierRow {
  label: string;
  value: ReactNode;
  icon: typeof GraduationCap;
  highlight?: boolean;
}

const ABOUT_DOSSIER: DossierRow[] = [
  {
    label: 'Degree',
    value: 'B.Tech CSE (AI & ML), 2024–2028',
    icon: GraduationCap,
  },
  {
    label: 'Institution',
    value: 'CHRIST University, Bengaluru',
    icon: Building2,
  },
  {
    label: 'Focus',
    value: 'ML, Applied Systems & Data Science',
    icon: Target,
  },
  {
    label: 'Core Stack',
    icon: Layers,
    highlight: true,
    value: (
      <div className="space-y-3">
        {CORE_STACK_GROUPS.map((group) => (
          <div key={group.category}>
            <p className="font-mono-tech text-xs font-medium text-[var(--accent-muted)]">
              {group.category}
            </p>
            <p className="mt-0.5 text-sm leading-relaxed text-[var(--text-primary)]">
              {group.items}
            </p>
          </div>
        ))}
      </div>
    ),
  },
  {
    label: 'Interests',
    value:
      'Machine Learning, Data Science, Statistical Learning, Deep Learning, Computer Vision, Applied AI, Model Evaluation and Data Engineering.',
    icon: BarChart3,
  },
  {
    label: 'Exploring',
    value:
      'Edge AI & Sensor Fusion, LLM Inference Optimization, Semantic Caching, Retrieval-Augmented Generation (RAG), MLOps and Production ML Systems.',
    icon: Lightbulb,
  },
];

export function About() {
  return (
    <section id="about" className="editorial-rule mx-auto max-w-6xl px-6 py-20 sm:px-8">
      {/* 1. Section Heading with subtle numbering */}
      <motion.div
        initial={{ opacity: 0, y: 12 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true, amount: 0.25 }}
        transition={{ duration: 0.45, ease: 'easeOut' }}
      >
        <div className="mb-4 flex items-center gap-3">
          <span
            aria-hidden="true"
            className="h-2 w-2 bg-[var(--accent-muted)]"
          />
          <span className="h-px w-12 bg-[var(--border-hairline)]" aria-hidden="true" />
          <span className="font-mono-tech text-xs text-[var(--text-muted)]">
            / 01
          </span>
        </div>

        <h2 className="font-serif-editorial text-3xl leading-tight text-[var(--text-primary)] sm:text-5xl">
          A little about my{' '}
          <span className="text-[var(--accent-muted)]">approach</span>
        </h2>

        {/* 2. Prominent Philosophy Statement */}
        <p className="mt-5 max-w-3xl text-lg leading-relaxed text-[var(--text-muted)] sm:text-xl">
          Understand the data distribution first, choose the simplest model that respects
          the constraints, and build systems that hold up in production.
        </p>
      </motion.div>

      {/* 3. Two-Column Layout */}
      <div className="mt-12 grid grid-cols-1 items-start gap-12 lg:grid-cols-12">
        {/* LEFT COLUMN — Geometric Visual, Biography & Editorial Footer */}
        <motion.div
          initial={{ opacity: 0, y: 12 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.2 }}
          transition={{ duration: 0.45 }}
          className="min-w-0 lg:col-span-5"
        >
          {/* Swiss Bauhaus Architectural Poster Composition (500 x 350, ~1.43:1) */}
          <div className="relative overflow-hidden rounded-xl border border-[#D5D5CF] bg-[#F1F1EE] dark:border-[#333333] dark:bg-[#111111]">
            <svg
              viewBox="0 0 500 350"
              className="block h-auto w-full"
              role="img"
              aria-label="Swiss modernist architectural composition"
            >
              {/* Ground */}
              <rect
                width="500"
                height="350"
                className="fill-[#F1F1EE] dark:fill-[#111111]"
              />

              {/* Dominant Structure: 45-degree diagonal architectural mass anchored to bottom-right */}
              <polygon
                points="85,350 435,0 500,0 500,350"
                className="fill-[#30302E] dark:fill-[#202020]"
              />

              {/* Supporting Plane 1: Upper-right warm stone / charcoal counter-plane */}
              <polygon
                points="260,175 435,0 500,0 500,175"
                className="fill-[#D8D8D2] dark:fill-[#292929]"
              />

              {/* Supporting Plane 2: Lower-left stepped diagonal wedge */}
              <polygon
                points="0,350 85,350 260,175 140,175"
                className="fill-[#BFC1BA] dark:fill-[#292929]"
              />

              {/* Cropped Semicircular Pivot anchored cleanly to central axis (x=260, y=175) */}
              <path
                d="M 260 60 A 115 115 0 0 0 260 290 Z"
                className="fill-[#D8D8D2] stroke-[#D5D5CF] dark:fill-[#202020] dark:stroke-[#333333]"
                strokeWidth="1"
              />

              {/* Inner Dark Structural Quarter-Arc (bottom-right of pivot) */}
              <path
                d="M 260 175 L 375 175 A 115 115 0 0 1 260 290 Z"
                className="fill-[#30302E] dark:fill-[#111111]"
              />

              {/* Focal Point: Vermilion Quarter-Disc locked to upper-right of pivot */}
              <path
                d="M 260 175 L 260 60 A 115 115 0 0 1 375 175 Z"
                className="fill-[#D94E28] dark:fill-[#F0643E]"
              />

              {/* Secondary Accent: Precision diagonal slice inside lower pivot */}
              <polygon
                points="260,175 260,290 198,290"
                className="fill-[#F0643E] dark:fill-[#D94E28]"
              />

              {/* Precision Hairline Axes passing through the pivot (260, 175) */}
              <line
                x1="260"
                y1="0"
                x2="260"
                y2="350"
                strokeWidth="1"
                className="stroke-[#D5D5CF] dark:stroke-[#333333]"
              />
              <line
                x1="0"
                y1="175"
                x2="500"
                y2="175"
                strokeWidth="1"
                className="stroke-[#D5D5CF] dark:stroke-[#333333]"
              />
            </svg>
          </div>

          {/* Vermilion Accent Rule */}
          <div className="mt-8 h-0.5 w-8 bg-[var(--accent-muted)]" aria-hidden="true" />

          {/* Existing Biography Paragraphs */}
          <div className="mt-5 space-y-4">
            {PROFILE.aboutParagraphs.map((paragraph, index) => (
              <p
                key={index}
                className="text-sm leading-[1.8] text-[var(--text-primary)] sm:text-base"
              >
                {paragraph}
              </p>
            ))}
          </div>

          {/* 5. Editorial Footer */}
          <div className="mt-8 flex items-center gap-4 pt-2">
            <p className="flex items-center gap-2 font-mono-tech text-xs tracking-[0.08em] text-[var(--text-muted)]">
              <span>LEARN</span>
              <span className="h-1 w-1 rounded-full bg-[var(--accent-muted)]" aria-hidden="true" />
              <span className="font-semibold text-[var(--text-primary)]">BUILD</span>
              <span className="h-1 w-1 rounded-full bg-[var(--accent-muted)]" aria-hidden="true" />
              <span>DEPLOY</span>
            </p>
            <span className="h-px flex-1 bg-[var(--border-hairline)]" aria-hidden="true" />
          </div>
        </motion.div>

        {/* RIGHT COLUMN — Structured Information Panel */}
        <motion.aside
          initial={{ opacity: 0, y: 12 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.2 }}
          transition={{ duration: 0.45, delay: 0.06 }}
          className="min-w-0 lg:col-span-7"
        >
          <div className="overflow-hidden rounded-xl border border-[var(--border-hairline)] bg-[var(--bg-elevated)]">
            <dl className="divide-y divide-[var(--border-hairline)]">
              {ABOUT_DOSSIER.map((row) => {
                const Icon = row.icon;
                return (
                  <div
                    key={row.label}
                    className={`flex flex-col gap-3 px-5 py-4 transition-colors hover:bg-[var(--bg-code)]/55 sm:flex-row sm:items-start sm:gap-5 sm:px-6 ${
                      row.highlight
                        ? 'border-l-2 border-l-[var(--accent-muted)] bg-[var(--accent-muted)]/[0.04]'
                        : ''
                    }`}
                  >
                    <div className="flex shrink-0 items-center gap-4 sm:w-40">
                      <div
                        className={`flex h-9 w-9 shrink-0 items-center justify-center rounded-lg border bg-[var(--bg-code)] ${
                          row.highlight
                            ? 'border-[var(--accent-muted)]/50'
                            : 'border-[var(--border-hairline)]'
                        }`}
                      >
                        <Icon
                          className={`h-4 w-4 ${
                            row.highlight ? 'text-[var(--accent-muted)]' : 'text-[var(--text-primary)]'
                          }`}
                          aria-hidden="true"
                        />
                      </div>
                      <dt className="text-sm font-medium text-[var(--text-primary)]">
                        {row.label}
                      </dt>
                    </div>
                    <dd className="min-w-0 flex-1 text-sm leading-relaxed text-[var(--text-muted)] sm:pt-1.5">
                      {row.value}
                    </dd>
                  </div>
                );
              })}
            </dl>
          </div>
        </motion.aside>
      </div>
    </section>
  );
}
