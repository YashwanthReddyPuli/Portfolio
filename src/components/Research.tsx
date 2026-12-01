import { motion } from 'framer-motion';
import { ArrowRight, BookOpen } from 'lucide-react';
import { Link } from 'react-router-dom';
import { RESEARCH_NOTES } from '../data/research';
import { SectionHeader } from './SectionHeader';

export function Research() {
  return (
    <section id="research" className="editorial-rule mx-auto max-w-6xl px-5 py-20 sm:px-8">
      <SectionHeader
        label="04 / RESEARCH NOTES"
        heading="Curiosity beyond the classroom."
        description="Working technical notes, experimental observations, and open engineering questions."
      />

      <div className="divide-y divide-[var(--border-hairline)] border-y border-[var(--border-hairline)]">
        {RESEARCH_NOTES.map((note, idx) => (
          <motion.article
            key={note.slug}
            initial={{ opacity: 0, y: 12 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.2 }}
            transition={{ duration: 0.4, delay: idx * 0.05 }}
            className="grid grid-cols-1 gap-6 py-8 lg:grid-cols-12 lg:gap-10"
          >
            {/* Left metadata margin */}
            <div className="space-y-1.5 font-mono-tech text-[11px] lg:col-span-3">
              <p className="font-medium uppercase tracking-[0.16em] text-[var(--accent-muted)]">
                {note.index}
              </p>
              <p className="text-[var(--text-muted)]">{note.date}</p>
              <p className="text-[var(--text-primary)]">{note.topic}</p>
              <span className="mt-1 inline-block border border-[var(--border-hairline)] bg-[var(--bg-code)] px-2 py-0.5 text-[10px] uppercase tracking-wider text-[var(--text-muted)]">
                {note.status}
              </span>
            </div>

            {/* Main notebook entry */}
            <div className="lg:col-span-6">
              <h3 className="font-serif-editorial text-2xl leading-snug text-[var(--text-primary)]">
                <Link
                  to={`/research/${note.slug}`}
                  className="transition-colors hover:text-[var(--accent-muted)]"
                >
                  {note.title}
                </Link>
              </h3>
              <p className="mt-3 text-sm leading-relaxed text-[var(--text-muted)]">
                {note.abstract}
              </p>
              <div className="mt-4">
                <Link
                  to={`/research/${note.slug}`}
                  className="editorial-link inline-flex items-center gap-1.5 font-mono-tech text-xs text-[var(--text-primary)]"
                >
                  <BookOpen className="h-3.5 w-3.5" />
                  <span>Open Notebook Entry</span>
                  <ArrowRight className="h-3.5 w-3.5" />
                </Link>
              </div>
            </div>

            {/* Right margin annotation */}
            <div className="lg:col-span-3">
              <div className="editorial-panel p-3.5">
                <p className="font-mono-tech text-[10px] uppercase tracking-wider text-[var(--text-muted)]">
                  Technologies
                </p>
                <p className="mt-1.5 font-mono-tech text-xs leading-relaxed text-[var(--text-primary)]">
                  {note.technologies.join(' · ')}
                </p>
                {note.equation && (
                  <p className="mt-3 border-t border-[var(--border-hairline)] pt-2 font-mono-tech text-[11px] text-[var(--accent-muted)]">
                    {note.equation}
                  </p>
                )}
              </div>
            </div>
          </motion.article>
        ))}
      </div>
    </section>
  );
}
