import { motion } from 'framer-motion';
import { ArrowDownRight, ArrowUpRight, FileText } from 'lucide-react';
import { Link } from 'react-router-dom';
import { PROFILE } from '../data/profile';

export function Hero() {
  const scrollToProjects = () => {
    document.querySelector('#projects')?.scrollIntoView({ behavior: 'smooth' });
  };

  return (
    <section className="mx-auto max-w-6xl px-6 pb-20 pt-12 sm:px-8 sm:pb-24 sm:pt-16">
      <div className="grid grid-cols-1 items-center gap-12 lg:grid-cols-12 lg:gap-12">
        {/* LEFT COLUMN — Headline, One Sentence & Actions */}
        <motion.div
          initial={{ opacity: 0, y: 12 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.45, ease: 'easeOut' }}
          className="min-w-0 lg:col-span-6"
        >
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

            <Link
              to={PROFILE.resumeRoute}
              className="inline-flex items-center gap-2 rounded-md border border-[var(--border-hairline)] px-4 py-3 font-mono-tech text-xs text-[var(--text-primary)] transition-[border-color,color,transform] hover:border-[var(--accent-muted)] hover:text-[var(--accent-muted)] active:scale-[0.98]"
            >
              <FileText className="h-3.5 w-3.5" aria-hidden="true" />
              <span>Resume</span>
            </Link>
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

        {/* RIGHT COLUMN — Single Editorial Code Window */}
        <motion.aside
          initial={{ opacity: 0, y: 12 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5, delay: 0.06, ease: 'easeOut' }}
          aria-label="Daily ML workflow snippet"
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
              <span className="font-mono-tech text-xs text-[var(--text-muted)]">
                yashwanth.py
              </span>
            </div>

            {/* Code Body — Fun, short lines, zero horizontal overflow */}
            <pre className="whitespace-pre-wrap break-words px-5 py-5 font-mono-tech text-[13px] leading-[1.7] text-[var(--text-primary)]">
              <code>
                <span className="font-medium text-[var(--accent-muted)]">import</span> coffee
                {'\n'}
                <span className="font-medium text-[var(--accent-muted)]">import</span> pandas{' '}
                <span className="font-medium text-[var(--accent-muted)]">as</span> pd
                {'\n\n'}
                df = pd.read_csv(
                <span className="text-[var(--accent-muted)]">"messy_data.csv"</span>)
                {'\n'}
                coffee.refill(cups=1)
                {'\n\n'}
                <span className="font-medium text-[var(--accent-muted)]">while</span>{' '}
                df.isna().sum().any():
                {'\n'}
                {'    '}df = clean_the_mess(df)
                {'\n\n'}
                model = train_baseline(df)
                {'\n'}
                <span className="font-medium text-[var(--accent-muted)]">if</span> model.score &lt; 0.85:
                {'\n'}
                {'    '}blame_features_not_model()
                {'\n\n'}
                <span className="text-[var(--text-muted)]"># TODO: sleep before 2am</span>
                {'\n'}
                ship_it(model)
              </code>
            </pre>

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
