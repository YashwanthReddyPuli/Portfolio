import { motion } from 'framer-motion';
import { PROFILE } from '../data/profile';
import { SectionHeader } from './SectionHeader';

const ABOUT_DOSSIER = [
  { label: 'Degree', value: 'B.Tech CSE (AI & ML), 2024–2028' },
  { label: 'Institution', value: 'CHRIST University, Bengaluru' },
  { label: 'Focus', value: 'ML, Applied Systems & Data Science' },
  { label: 'Core stack', value: 'Python, FastAPI, TensorFlow, React' },
  { label: 'Interests', value: PROFILE.areasOfInterest.join(', ') },
  { label: 'Exploring', value: PROFILE.currentFocus.join(', ') },
];

export function About() {
  return (
    <section id="about" className="editorial-rule mx-auto max-w-6xl px-6 py-20 sm:px-8">
      <SectionHeader heading="A little about my approach" />

      {/* Editorial Lead Statement */}
      <motion.p
        initial={{ opacity: 0, y: 12 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true, amount: 0.25 }}
        transition={{ duration: 0.45 }}
        className="max-w-3xl font-serif-editorial text-2xl leading-[1.35] text-[var(--text-primary)] sm:text-3xl"
      >
        Understand the data distribution first, choose the simplest model that respects the
        constraints, and build systems that hold up in production.
      </motion.p>

      {/* Balanced 6 / 6 Two-Column Grid */}
      <div className="mt-10 grid grid-cols-1 items-start gap-12 border-t border-[var(--border-hairline)] pt-10 lg:grid-cols-12">
        {/* LEFT COLUMN — Narrative Prose */}
        <motion.div
          initial={{ opacity: 0, y: 12 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.25 }}
          transition={{ duration: 0.45 }}
          className="min-w-0 space-y-5 lg:col-span-6"
        >
          {PROFILE.aboutParagraphs.map((paragraph, index) => (
            <p
              key={index}
              className="max-w-[60ch] text-base leading-[1.75] text-[var(--text-primary)]"
            >
              {paragraph}
            </p>
          ))}
        </motion.div>

        {/* RIGHT COLUMN — Uniform Hairlined Dossier */}
        <motion.aside
          initial={{ opacity: 0, y: 12 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.25 }}
          transition={{ duration: 0.45, delay: 0.06 }}
          className="min-w-0 lg:col-span-6"
        >
          <dl className="divide-y divide-[var(--border-hairline)] border-b border-[var(--border-hairline)]">
            {ABOUT_DOSSIER.map((row) => (
              <div
                key={row.label}
                className="grid grid-cols-1 gap-1 py-3 first:pt-0 sm:grid-cols-12 sm:gap-4"
              >
                <dt className="font-mono-tech text-xs text-[var(--text-muted)] sm:col-span-4">
                  {row.label}
                </dt>
                <dd className="text-sm leading-relaxed text-[var(--text-primary)] sm:col-span-8">
                  {row.value}
                </dd>
              </div>
            ))}
          </dl>
        </motion.aside>
      </div>
    </section>
  );
}
