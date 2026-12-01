import { motion } from 'framer-motion';
import { ArrowDownRight, ArrowUpRight, FileText, MapPin } from 'lucide-react';
import { Link } from 'react-router-dom';
import { PROFILE } from '../data/profile';

export function Hero() {
  const scrollToProjects = () => {
    document.querySelector('#projects')?.scrollIntoView({ behavior: 'smooth' });
  };

  return (
    <section className="mx-auto max-w-6xl px-5 pb-20 pt-14 sm:px-8 sm:pb-24 sm:pt-20">
      <div className="grid grid-cols-1 items-center gap-12 lg:grid-cols-12 lg:gap-10">
        {/* LEFT COLUMN — Editorial Narrative & Identity */}
        <motion.div
          initial={{ opacity: 0, y: 14 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5, ease: 'easeOut' }}
          className="lg:col-span-6"
        >
          <div className="mb-6 flex flex-wrap items-center gap-x-4 gap-y-2 font-mono-tech text-[11px] uppercase tracking-[0.16em] text-[var(--text-muted)]">
            <span className="inline-flex items-center gap-1.5 text-[var(--accent-muted)]">
              <MapPin className="h-3.5 w-3.5" />
              {PROFILE.location}
            </span>
            <span aria-hidden="true">/</span>
            <span>{PROFILE.degree}</span>
            <span aria-hidden="true">/</span>
            <span>{PROFILE.university}</span>
          </div>

          <h1 className="font-serif-editorial text-4xl leading-[1.08] text-[var(--text-primary)] sm:text-5xl lg:text-[3.4rem]">
            {PROFILE.headline[0]}
            <br />
            <span className="text-[var(--accent-muted)]">{PROFILE.headline[1]}</span>
          </h1>

          <p className="mt-6 max-w-xl text-base leading-relaxed text-[var(--text-primary)] sm:text-lg">
            {PROFILE.subheadline}
          </p>

          <p className="mt-4 max-w-xl text-sm leading-relaxed text-[var(--text-muted)]">
            {PROFILE.supportingIntro}
          </p>

          {/* Primary Actions & Links */}
          <div className="mt-9 flex flex-wrap items-center gap-4">
            <button
              type="button"
              onClick={scrollToProjects}
              className="inline-flex items-center gap-2 border border-[var(--text-primary)] bg-[var(--text-primary)] px-5 py-2.5 font-mono-tech text-xs uppercase tracking-[0.14em] text-[var(--bg-primary)] transition-colors hover:border-[var(--accent-muted)] hover:bg-[var(--accent-muted)]"
            >
              <span>View Projects</span>
              <ArrowDownRight className="h-3.5 w-3.5" />
            </button>

            <Link
              to={PROFILE.resumeRoute}
              className="inline-flex items-center gap-2 border border-[var(--border-hairline)] px-4 py-2.5 font-mono-tech text-xs uppercase tracking-[0.14em] text-[var(--text-primary)] transition-colors hover:border-[var(--accent-muted)] hover:text-[var(--accent-muted)]"
            >
              <FileText className="h-3.5 w-3.5" />
              <span>Resume</span>
            </Link>
          </div>

          <div className="mt-8 flex flex-wrap items-center gap-6 border-t border-[var(--border-hairline)] pt-5 font-mono-tech text-xs">
            <a
              href={PROFILE.githubUrl}
              target="_blank"
              rel="noreferrer"
              className="editorial-link inline-flex items-center gap-1 text-[var(--text-primary)]"
            >
              <span>GitHub</span>
              <ArrowUpRight className="h-3.5 w-3.5" />
            </a>
            <a
              href={PROFILE.linkedinUrl}
              target="_blank"
              rel="noreferrer"
              className="editorial-link inline-flex items-center gap-1 text-[var(--text-primary)]"
            >
              <span>LinkedIn</span>
              <ArrowUpRight className="h-3.5 w-3.5" />
            </a>
            <a
              href={`mailto:${PROFILE.email}`}
              className="editorial-link text-[var(--text-muted)]"
            >
              {PROFILE.email}
            </a>
          </div>
        </motion.div>

        {/* RIGHT COLUMN — Single Editorial Code Window */}
        <motion.aside
          initial={{ opacity: 0, y: 16 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.55, delay: 0.08, ease: 'easeOut' }}
          aria-label="Featured Python notebook snippet"
          className="lg:col-span-6"
        >
          <div className="overflow-hidden rounded-xl border border-[var(--border-hairline)] bg-[var(--bg-elevated)] shadow-sm">
            {/* Window Header */}
            <div className="flex items-center justify-between border-b border-[var(--border-hairline)] px-4 py-3">
              <div className="flex items-center gap-2" aria-hidden="true">
                <span className="h-2.5 w-2.5 rounded-full bg-[#E07A6E]" />
                <span className="h-2.5 w-2.5 rounded-full bg-[#E5B85C]" />
                <span className="h-2.5 w-2.5 rounded-full bg-[#6BB07B]" />
              </div>
              <span className="font-mono-tech text-[11px] text-[var(--text-muted)]">
                analysis_v2.py
              </span>
            </div>

            {/* Code Body */}
            <pre className="overflow-x-auto px-5 py-5 font-mono-tech text-[12.5px] leading-[1.7] text-[var(--text-primary)]">
              <code>
                <span className="font-semibold text-[var(--accent-muted)]">import</span> pandas{' '}
                <span className="font-semibold text-[var(--accent-muted)]">as</span> pd
                {'\n'}
                <span className="font-semibold text-[var(--accent-muted)]">import</span> torch.nn{' '}
                <span className="font-semibold text-[var(--accent-muted)]">as</span> nn
                {'\n\n'}
                <span className="font-semibold text-[var(--accent-muted)]">class</span>{' '}
                DataModel(nn.Module):
                {'\n'}
                {'    '}
                <span className="font-semibold text-[var(--accent-muted)]">def</span>{' '}
                __init__(self, input_dim):
                {'\n'}
                {'        '}super().__init__()
                {'\n'}
                {'        '}self.fc1 = nn.Linear(input_dim, 128)
                {'\n'}
                {'        '}self.relu = nn.ReLU()
                {'\n'}
                {'        '}self.fc2 = nn.Linear(128, 1)
                {'\n\n'}
                {'    '}
                <span className="font-semibold text-[var(--accent-muted)]">def</span>{' '}
                forward(self, x):
                {'\n'}
                {'        '}
                <span className="font-semibold text-[var(--accent-muted)]">return</span>{' '}
                self.fc2(self.relu(self.fc1(x)))
                {'\n\n'}
                <span className="italic text-[var(--text-muted)]"># Training loop...</span>
                {'\n'}
                model.train()
              </code>
            </pre>

            {/* Bottom Summary Box */}
            <div className="border-t border-[var(--border-hairline)] bg-[var(--bg-code)]/55 p-4">
              <div className="rounded-lg border border-[var(--border-hairline)] bg-[var(--bg-primary)] px-4 py-3">
                <p className="font-mono-tech text-[10px] uppercase tracking-[0.14em] text-[var(--text-muted)]">
                  Focus
                </p>
                <p className="mt-1 font-mono-tech text-base font-semibold text-[var(--accent-muted)] sm:text-lg">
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
