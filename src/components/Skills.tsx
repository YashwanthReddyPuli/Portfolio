import { motion } from 'framer-motion';
import { SKILL_GROUPS } from '../data/skills';
import { SectionHeader } from './SectionHeader';

export function Skills() {
  return (
    <section id="expertise" className="editorial-rule mx-auto max-w-6xl px-5 py-20 sm:px-8">
      <SectionHeader
        label="03 / EXPERTISE"
        heading="Tools, methods & technologies."
        description="A structured index of languages, statistical libraries, machine learning methods, and backend infrastructure."
      />

      <div className="grid grid-cols-1 gap-x-10 gap-y-8 md:grid-cols-2 lg:grid-cols-3">
        {SKILL_GROUPS.map((group, idx) => (
          <motion.div
            key={group.id}
            initial={{ opacity: 0, y: 12 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.2 }}
            transition={{ duration: 0.4, delay: idx * 0.04 }}
            className="border-t border-[var(--border-hairline)] pt-4"
          >
            <p className="font-mono-tech text-[10px] uppercase tracking-[0.18em] text-[var(--accent-muted)]">
              {group.annotation}
            </p>
            <h3 className="mt-1.5 font-serif-editorial text-xl text-[var(--text-primary)]">
              {group.category}
            </h3>
            <ul className="mt-4 space-y-1.5 border-l border-[var(--border-hairline)] pl-3.5">
              {group.items.map((item) => (
                <li
                  key={item}
                  className="font-mono-tech text-xs leading-relaxed text-[var(--text-primary)]"
                >
                  {item}
                </li>
              ))}
            </ul>
          </motion.div>
        ))}
      </div>
    </section>
  );
}
