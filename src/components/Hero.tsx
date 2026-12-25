import { Fragment, useEffect, useState } from 'react';
import { motion } from 'framer-motion';
import { ArrowDownRight, ArrowUpRight, Download } from 'lucide-react';
import { PROFILE } from '../data/profile';

type WorkflowStage = 'DATA' | 'PREPROCESSING' | 'MODEL' | 'EVALUATION';

const WORKFLOW_STAGES: WorkflowStage[] = [
  'DATA',
  'PREPROCESSING',
  'MODEL',
  'EVALUATION',
];

interface CodeLine {
  stage: WorkflowStage;
  tokens: { text: string; tone?: 'keyword' | 'string' | 'comment' | 'fn' | 'plain' }[];
}

const ML_CODE_LINES: CodeLine[] = [
  {
    stage: 'DATA',
    tokens: [
      { text: 'import', tone: 'keyword' },
      { text: ' pandas ', tone: 'plain' },
      { text: 'as', tone: 'keyword' },
      { text: ' pd', tone: 'plain' },
    ],
  },
  {
    stage: 'DATA',
    tokens: [
      { text: 'from', tone: 'keyword' },
      { text: ' sklearn.model_selection ', tone: 'plain' },
      { text: 'import', tone: 'keyword' },
      { text: ' train_test_split', tone: 'plain' },
    ],
  },
  {
    stage: 'PREPROCESSING',
    tokens: [
      { text: 'from', tone: 'keyword' },
      { text: ' sklearn.preprocessing ', tone: 'plain' },
      { text: 'import', tone: 'keyword' },
      { text: ' StandardScaler', tone: 'plain' },
    ],
  },
  {
    stage: 'MODEL',
    tokens: [
      { text: 'from', tone: 'keyword' },
      { text: ' sklearn.ensemble ', tone: 'plain' },
      { text: 'import', tone: 'keyword' },
      { text: ' RandomForestClassifier', tone: 'plain' },
    ],
  },
  {
    stage: 'EVALUATION',
    tokens: [
      { text: 'from', tone: 'keyword' },
      { text: ' sklearn.metrics ', tone: 'plain' },
      { text: 'import', tone: 'keyword' },
      { text: ' classification_report', tone: 'plain' },
    ],
  },
  { stage: 'DATA', tokens: [{ text: '', tone: 'plain' }] },
  {
    stage: 'PREPROCESSING',
    tokens: [{ text: '# 1. Data preprocessing', tone: 'comment' }],
  },
  {
    stage: 'DATA',
    tokens: [
      { text: 'df = pd.', tone: 'plain' },
      { text: 'read_csv', tone: 'fn' },
      { text: '(', tone: 'plain' },
      { text: '"dataset.csv"', tone: 'string' },
      { text: ').', tone: 'plain' },
      { text: 'dropna', tone: 'fn' },
      { text: '()', tone: 'plain' },
    ],
  },
  {
    stage: 'PREPROCESSING',
    tokens: [
      { text: 'X_tr, X_te, y_tr, y_te = ', tone: 'plain' },
      { text: 'train_test_split', tone: 'fn' },
      { text: '(X, y)', tone: 'plain' },
    ],
  },
  {
    stage: 'PREPROCESSING',
    tokens: [
      { text: 'scaler = ', tone: 'plain' },
      { text: 'StandardScaler', tone: 'fn' },
      { text: '().', tone: 'plain' },
      { text: 'fit', tone: 'fn' },
      { text: '(X_tr)', tone: 'plain' },
    ],
  },
  { stage: 'MODEL', tokens: [{ text: '', tone: 'plain' }] },
  {
    stage: 'MODEL',
    tokens: [{ text: '# 2. Model training', tone: 'comment' }],
  },
  {
    stage: 'MODEL',
    tokens: [
      { text: 'clf = ', tone: 'plain' },
      { text: 'RandomForestClassifier', tone: 'fn' },
      { text: '(random_state=42)', tone: 'plain' },
    ],
  },
  {
    stage: 'MODEL',
    tokens: [
      { text: 'clf.', tone: 'plain' },
      { text: 'fit', tone: 'fn' },
      { text: '(scaler.', tone: 'plain' },
      { text: 'transform', tone: 'fn' },
      { text: '(X_tr), y_tr)', tone: 'plain' },
    ],
  },
  { stage: 'EVALUATION', tokens: [{ text: '', tone: 'plain' }] },
  {
    stage: 'EVALUATION',
    tokens: [{ text: '# 3. Model evaluation', tone: 'comment' }],
  },
  {
    stage: 'EVALUATION',
    tokens: [
      { text: 'preds = clf.', tone: 'plain' },
      { text: 'predict', tone: 'fn' },
      { text: '(scaler.', tone: 'plain' },
      { text: 'transform', tone: 'fn' },
      { text: '(X_te))', tone: 'plain' },
    ],
  },
  {
    stage: 'EVALUATION',
    tokens: [
      { text: 'report = ', tone: 'plain' },
      { text: 'classification_report', tone: 'fn' },
      { text: '(y_te, preds)', tone: 'plain' },
    ],
  },
];

function tokenClass(tone?: CodeLine['tokens'][number]['tone']): string {
  switch (tone) {
    case 'keyword':
      return 'font-medium text-[var(--accent-muted)]';
    case 'string':
      return 'text-[var(--accent-muted)]';
    case 'fn':
      return 'font-medium text-[var(--text-primary)]';
    case 'comment':
      return 'text-[var(--text-muted)]';
    default:
      return 'text-[var(--text-primary)]';
  }
}

export function Hero() {
  const [activeStageIdx, setActiveStageIdx] = useState(0);

  useEffect(() => {
    const prefersReduced =
      typeof window !== 'undefined' &&
      window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    if (prefersReduced) return;

    const timer = window.setInterval(() => {
      setActiveStageIdx((prev) => (prev + 1) % WORKFLOW_STAGES.length);
    }, 3000);
    return () => window.clearInterval(timer);
  }, []);

  const activeStage = WORKFLOW_STAGES[activeStageIdx];

  const scrollToProjects = () => {
    document.querySelector('#projects')?.scrollIntoView({ behavior: 'smooth' });
  };

  return (
    <section className="mx-auto max-w-6xl px-6 pb-20 pt-12 sm:px-8 sm:pb-24 sm:pt-16">
      <div className="grid grid-cols-1 items-center gap-12 lg:grid-cols-12 lg:gap-12">
        {/* LEFT COLUMN — Headline, Description & Actions */}
        <motion.div
          initial={{ opacity: 0, y: 12 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.45, ease: 'easeOut' }}
          className="min-w-0 lg:col-span-6"
        >
          {/* 1. Headline Refinement */}
          <h1 className="font-serif-editorial text-4xl leading-[1.08] text-[var(--text-primary)] sm:text-5xl lg:text-[3.4rem]">
            {PROFILE.headline[0]}
            <br />
            <span className="text-[var(--accent-muted)]">{PROFILE.headline[1]}</span>
          </h1>

          <p className="mt-6 max-w-xl text-base leading-relaxed text-[var(--text-primary)] sm:text-lg">
            {PROFILE.subheadline}
          </p>

          {/* Primary & Secondary Actions */}
          <div className="mt-8 flex flex-wrap items-center gap-4">
            <button
              type="button"
              onClick={scrollToProjects}
              className="inline-flex items-center gap-2 rounded-md border border-[var(--text-primary)] bg-[var(--text-primary)] px-5 py-3 font-mono-tech text-xs text-[var(--bg-primary)] transition-[background-color,border-color,transform] hover:border-[var(--accent-muted)] hover:bg-[var(--accent-muted)] active:scale-[0.98]"
            >
              <span>View projects</span>
              <ArrowDownRight className="h-3.5 w-3.5" aria-hidden="true" />
            </button>

            <a
              href={PROFILE.resumePdfPath}
              download={PROFILE.resumeFileName}
              className="inline-flex items-center gap-2 rounded-md border border-[var(--border-hairline)] px-4 py-3 font-mono-tech text-xs text-[var(--text-primary)] transition-[border-color,color,transform] hover:border-[var(--accent-muted)] hover:text-[var(--accent-muted)] active:scale-[0.98]"
            >
              <Download className="h-3.5 w-3.5" aria-hidden="true" />
              <span>Resume</span>
            </a>
          </div>

          <div className="mt-8 flex flex-wrap items-center gap-6 border-t border-[var(--border-hairline)] pt-5 font-mono-tech text-xs">
            <a
              href={PROFILE.githubUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="editorial-link inline-flex items-center gap-1 text-[var(--text-primary)]"
            >
              <span>GitHub</span>
              <ArrowUpRight className="h-3.5 w-3.5" aria-hidden="true" />
            </a>
            <a
              href={PROFILE.linkedinUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="editorial-link inline-flex items-center gap-1 text-[var(--text-primary)]"
            >
              <span>LinkedIn</span>
              <ArrowUpRight className="h-3.5 w-3.5" aria-hidden="true" />
            </a>
            <a
              href={`mailto:${PROFILE.email}`}
              className="editorial-link text-[var(--text-muted)]"
            >
              {PROFILE.email}
            </a>
          </div>
        </motion.div>

        {/* RIGHT COLUMN — ML Pipeline Code Editor & Workflow Card */}
        <motion.aside
          initial={{ opacity: 0, y: 12 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5, delay: 0.06, ease: 'easeOut' }}
          aria-label="Python machine learning pipeline editor"
          className="min-w-0 lg:col-span-6"
        >
          <div className="overflow-hidden rounded-xl border border-[var(--border-hairline)] bg-[var(--bg-elevated)] shadow-sm">
            {/* Window Header */}
            <div className="flex items-center justify-between border-b border-[var(--border-hairline)] px-4 py-3">
              <div className="flex items-center gap-2" aria-hidden="true">
                <span className="h-2.5 w-2.5 rounded-full bg-[var(--dot-close)]" />
                <span className="h-2.5 w-2.5 rounded-full bg-[var(--dot-min)]" />
                <span className="h-2.5 w-2.5 rounded-full bg-[var(--dot-max)]" />
              </div>
              <div className="flex items-center gap-3 font-mono-tech text-xs text-[var(--text-muted)]">
                <span className="hidden sm:inline">scikit-learn · pandas</span>
                <span className="text-[var(--text-primary)]">ml_pipeline.py</span>
              </div>
            </div>

            {/* 3. Subtle ML Workflow Visualization */}
            <div
              className="border-b border-[var(--border-hairline)] bg-[var(--bg-code)]/55 px-4 py-2.5"
              aria-label="Machine learning workflow stages"
            >
              <div className="flex flex-wrap items-center justify-between gap-2 font-mono-tech text-[11px]">
                {WORKFLOW_STAGES.map((stage, idx) => {
                  const isActive = stage === activeStage;
                  return (
                    <Fragment key={stage}>
                      <button
                        type="button"
                        onClick={() => setActiveStageIdx(idx)}
                        className={`inline-flex items-center gap-1.5 transition-colors ${
                          isActive
                            ? 'font-medium text-[var(--accent-muted)]'
                            : 'text-[var(--text-muted)] hover:text-[var(--text-primary)]'
                        }`}
                      >
                        <span
                          aria-hidden="true"
                          className={`h-1.5 w-1.5 rounded-full transition-colors ${
                            isActive ? 'bg-[var(--accent-muted)]' : 'bg-[var(--border-hairline)]'
                          }`}
                        />
                        <span>{stage}</span>
                      </button>
                      {idx < WORKFLOW_STAGES.length - 1 && (
                        <span
                          aria-hidden="true"
                          className="hidden h-px flex-1 bg-[var(--border-hairline)] sm:block"
                        />
                      )}
                    </Fragment>
                  );
                })}
              </div>
            </div>

            {/* 2. Code Body with Line Numbers & Progressive Reveal */}
            <div className="px-4 py-4 font-mono-tech text-[12px] leading-[1.65] sm:px-5">
              {ML_CODE_LINES.map((line, idx) => {
                const isStageMatch = line.stage === activeStage && line.tokens[0]?.text !== '';
                return (
                  <motion.div
                    key={idx}
                    initial={{ opacity: 0, y: 3 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ duration: 0.25, delay: 0.04 + idx * 0.018 }}
                    className={`flex items-start rounded-sm px-1.5 transition-colors duration-200 ${
                      isStageMatch ? 'bg-[var(--bg-code)]/70' : ''
                    }`}
                  >
                    <span
                      aria-hidden="true"
                      className={`mr-4 w-5 shrink-0 select-none text-right text-[11px] transition-colors ${
                        isStageMatch
                          ? 'text-[var(--accent-muted)]'
                          : 'text-[var(--text-muted)] opacity-55'
                      }`}
                    >
                      {String(idx + 1).padStart(2, '0')}
                    </span>
                    <code className="min-w-0 whitespace-pre-wrap break-words">
                      {line.tokens[0]?.text === '' ? (
                        '\u00A0'
                      ) : (
                        line.tokens.map((tok, tIdx) => (
                          <span key={tIdx} className={tokenClass(tok.tone)}>
                            {tok.text}
                          </span>
                        ))
                      )}
                    </code>
                  </motion.div>
                );
              })}
            </div>

            {/* Bottom Summary Box */}
            <div className="border-t border-[var(--border-hairline)] bg-[var(--bg-code)]/55 p-3">
              <div className="rounded-lg border border-[var(--border-hairline)] bg-[var(--bg-primary)] px-4 py-3">
                <p className="font-mono-tech text-xs text-[var(--text-muted)]">
                  Focus
                </p>
                <p className="mt-1 font-mono-tech text-base font-medium text-[var(--accent-muted)] sm:text-lg">
                  ML, Applied Systems &amp; Data Science
                </p>
              </div>
            </div>
          </div>
        </motion.aside>
      </div>
    </section>
  );
}
