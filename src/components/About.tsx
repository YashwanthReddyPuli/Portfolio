import { motion } from 'framer-motion';
import { PROFILE } from '../data/profile';
import { SectionHeader } from './SectionHeader';

export function About() {
  return (
    <section id="about" className="editorial-rule mx-auto max-w-6xl px-5 py-20 sm:px-8">
      <SectionHeader label="01 / ABOUT" heading="A little about my approach." />

      <div className="grid grid-cols-1 gap-12 lg:grid-cols-12">
        {/* LEFT COLUMN — Narrative */}
        <motion.div
          initial={{ opacity: 0, y: 12 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.25 }}
          transition={{ duration: 0.45 }}
          className="space-y-5 lg:col-span-7"
        >
          {PROFILE.aboutParagraphs.map((paragraph, index) => (
            <p
              key={index}
              className="text-base leading-[1.78] text-[var(--text-primary)]"
            >
              {paragraph}
            </p>
          ))}

          <div className="border-l-2 border-[var(--accent-muted)] pl-4 pt-1">
            <p className="font-mono-tech text-xs uppercase tracking-[0.14em] text-[var(--accent-muted)]">
              Guiding Principle
            </p>
            <p className="mt-1.5 text-sm leading-relaxed text-[var(--text-muted)]">
              Understand the data distribution first, choose the simplest model that respects the
              problem constraints, and measure system behavior honestly.
            </p>
          </div>
        </motion.div>

        {/* RIGHT COLUMN — Technical Metadata & Focus */}
        <motion.aside
          initial={{ opacity: 0, y: 12 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.25 }}
          transition={{ duration: 0.45, delay: 0.06 }}
          className="space-y-6 lg:col-span-5"
        >
          <div className="editorial-panel p-5">
            <h3 className="font-mono-tech text-[11px] uppercase tracking-[0.16em] text-[var(--accent-muted)]">
              Profile Metadata
            </h3>
            <dl className="mt-3 divide-y divide-[var(--border-hairline)]">
              {PROFILE.metadataNotes.map((item) => (
                <div key={item.label} className="flex flex-col gap-0.5 py-2.5 sm:flex-row sm:justify-between">
                  <dt className="font-mono-tech text-[11px] text-[var(--text-muted)]">{item.label}</dt>
                  <dd className="font-mono-tech text-xs font-medium text-[var(--text-primary)] sm:text-right">
                    {item.value}
                  </dd>
                </div>
              ))}
            </dl>
          </div>

          <div className="grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-1">
            <div className="border-t border-[var(--border-hairline)] pt-4">
              <h3 className="font-mono-tech text-[11px] uppercase tracking-[0.16em] text-[var(--accent-muted)]">
                Areas of Interest
              </h3>
              <ul className="mt-2.5 flex flex-wrap gap-x-4 gap-y-1.5 text-sm text-[var(--text-primary)]">
                {PROFILE.areasOfInterest.map((area) => (
                  <li key={area} className="font-mono-tech text-xs">
                    · {area}
                  </li>
                ))}
              </ul>
            </div>

            <div className="border-t border-[var(--border-hairline)] pt-4">
              <h3 className="font-mono-tech text-[11px] uppercase tracking-[0.16em] text-[var(--accent-muted)]">
                Current Learning Focus
              </h3>
              <ul className="mt-2.5 space-y-1.5 text-sm text-[var(--text-muted)]">
                {PROFILE.currentFocus.map((focus) => (
                  <li key={focus} className="flex items-start gap-2">
                    <span className="font-mono-tech text-xs text-[var(--accent-muted)]">-&gt;</span>
                    <span>{focus}</span>
                  </li>
                ))}
              </ul>
            </div>
          </div>
        </motion.aside>
      </div>
    </section>
  );
}
