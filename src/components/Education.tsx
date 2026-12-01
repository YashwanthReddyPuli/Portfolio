import { motion } from 'framer-motion';
import { CERTIFICATIONS, EDUCATION_TIMELINE } from '../data/education';
import { SectionHeader } from './SectionHeader';

export function Education() {
  return (
    <section id="education" className="editorial-rule mx-auto max-w-6xl px-5 py-20 sm:px-8">
      <SectionHeader label="05 / BACKGROUND" heading="Academic foundation." />

      <div className="grid grid-cols-1 gap-12 lg:grid-cols-12">
        {/* LEFT COLUMN — Academic Timeline */}
        <div className="lg:col-span-7">
          <p className="mb-6 font-mono-tech text-[11px] uppercase tracking-[0.16em] text-[var(--accent-muted)]">
            Education Timeline
          </p>

          <div className="space-y-8 border-l border-[var(--border-hairline)] pl-6">
            {EDUCATION_TIMELINE.map((edu, idx) => (
              <motion.div
                key={edu.id}
                initial={{ opacity: 0, y: 12 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: 0.25 }}
                transition={{ duration: 0.4, delay: idx * 0.05 }}
                className="relative"
              >
                <span
                  aria-hidden="true"
                  className="absolute -left-[29px] top-1.5 h-2 w-2 rounded-full border border-[var(--accent-muted)] bg-[var(--bg-primary)]"
                />
                <div className="flex flex-wrap items-baseline justify-between gap-2">
                  <span className="font-mono-tech text-xs font-medium text-[var(--accent-muted)]">
                    {edu.period}
                  </span>
                  <span className="font-mono-tech text-[11px] text-[var(--text-muted)]">
                    {edu.location}
                  </span>
                </div>
                <h3 className="mt-1 font-serif-editorial text-xl text-[var(--text-primary)]">
                  {edu.institution}
                </h3>
                <p className="mt-0.5 text-sm font-medium text-[var(--text-primary)]">
                  {edu.qualification}
                </p>
                <p className="mt-1 font-mono-tech text-xs text-[var(--accent-muted)]">
                  {edu.metric}
                </p>
                <ul className="mt-2.5 space-y-1.5 text-sm leading-relaxed text-[var(--text-muted)]">
                  {edu.details.map((detail, i) => (
                    <li key={i}>{detail}</li>
                  ))}
                </ul>
              </motion.div>
            ))}
          </div>
        </div>

        {/* RIGHT COLUMN — Certifications & Training */}
        <aside className="lg:col-span-5">
          <p className="mb-6 font-mono-tech text-[11px] uppercase tracking-[0.16em] text-[var(--accent-muted)]">
            Certifications &amp; Training
          </p>

          <div className="editorial-panel divide-y divide-[var(--border-hairline)]">
            {CERTIFICATIONS.map((cert) => (
              <div key={cert.id} className="p-4 sm:p-5">
                <div className="flex items-center justify-between gap-2">
                  <span className="font-mono-tech text-[11px] text-[var(--text-muted)]">
                    {cert.issuer}
                  </span>
                  <span className="border border-[var(--border-hairline)] px-2 py-0.5 font-mono-tech text-[10px] uppercase tracking-wider text-[var(--accent-muted)]">
                    {cert.status}
                  </span>
                </div>
                <h4 className="mt-1.5 font-serif-editorial text-lg text-[var(--text-primary)]">
                  {cert.title}
                </h4>
                {cert.note && (
                  <p className="mt-1.5 text-xs leading-relaxed text-[var(--text-muted)]">
                    {cert.note}
                  </p>
                )}
              </div>
            ))}
          </div>
        </aside>
      </div>
    </section>
  );
}
