import { motion } from 'framer-motion';
import { BarChart2, Cloud, Code2, Database, LayoutGrid } from 'lucide-react';
import { SKILL_GROUPS, type SkillGroup } from '../data/skills';

const GROUP_ICONS: Record<SkillGroup['iconName'], React.ReactNode> = {
  code: <Code2 className="h-4 w-4 text-[var(--text-primary)]" aria-hidden="true" />,
  chart: <BarChart2 className="h-4 w-4 text-[var(--text-primary)]" aria-hidden="true" />,
  database: <Database className="h-4 w-4 text-[var(--text-primary)]" aria-hidden="true" />,
  cloud: <Cloud className="h-4 w-4 text-[var(--text-primary)]" aria-hidden="true" />,
  grid: <LayoutGrid className="h-4 w-4 text-[var(--text-primary)]" aria-hidden="true" />,
};

export function Skills() {
  return (
    <section id="expertise" className="editorial-rule mx-auto max-w-6xl px-6 py-20 sm:px-8">
      {/* Section Header */}
      <motion.div
        initial={{ opacity: 0, y: 12 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true, amount: 0.25 }}
        transition={{ duration: 0.45, ease: 'easeOut' }}
        className="mb-10 border-b border-[var(--border-hairline)] pb-6"
      >
        <div className="flex flex-col justify-between gap-4 sm:flex-row sm:items-end">
          <div>
            <h2 className="font-serif-editorial text-3xl leading-tight text-[var(--text-primary)] sm:text-4xl">
              Tools &amp; Technologies
            </h2>
            <p className="mt-2 text-sm text-[var(--text-muted)] sm:text-base">
              A glimpse into the technologies I work with and explore.
            </p>
          </div>
          <span className="font-mono-tech text-xs text-[var(--accent-muted)]">
            Tech Stack
          </span>
        </div>
      </motion.div>

      {/* 3 cards on first row, 2 cards on second row (lg:grid-cols-6) */}
      <div className="grid grid-cols-1 gap-6 md:grid-cols-2 lg:grid-cols-6">
        {SKILL_GROUPS.map((group, idx) => {
          const spanClass = idx < 3 ? 'lg:col-span-2' : 'lg:col-span-3';
          return (
            <motion.article
              key={group.id}
              initial={{ opacity: 0, y: 12 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.15 }}
              transition={{ duration: 0.4, delay: idx * 0.04 }}
              className={`group relative flex flex-col justify-between rounded-xl border border-[var(--border-hairline)] bg-[var(--bg-elevated)] p-6 transition-colors duration-200 hover:border-[var(--accent-secondary)] ${spanClass}`}
            >
              <div>
                {/* Card Top Row: Icon Container + Heading + Number */}
                <div className="flex items-start justify-between gap-4">
                  <div className="flex items-start gap-3">
                    <div className="flex h-9 w-9 shrink-0 items-center justify-center rounded-lg border border-[var(--border-hairline)] bg-[var(--bg-code)]">
                      {GROUP_ICONS[group.iconName]}
                    </div>
                    <div className="min-w-0">
                      <h3 className="font-serif-editorial text-lg leading-snug text-[var(--text-primary)]">
                        {group.category}
                      </h3>
                      <p className="mt-1 text-xs leading-relaxed text-[var(--text-muted)]">
                        {group.subtitle}
                      </p>
                    </div>
                  </div>
                  <span className="shrink-0 font-mono-tech text-xs text-[var(--text-muted)]">
                    {group.number}
                  </span>
                </div>

                {/* Technology Grid */}
                <ul className="mt-6 grid grid-cols-2 gap-2.5 sm:grid-cols-3">
                  {group.items.map((item) => (
                    <li
                      key={item.name}
                      className="flex items-center gap-2.5 rounded-md px-2 py-1.5 transition-colors hover:bg-[var(--bg-code)]"
                    >
                      <img
                        src={item.iconUrl}
                        alt=""
                        width={24}
                        height={24}
                        loading="lazy"
                        aria-hidden="true"
                        className={`h-6 w-6 shrink-0 object-contain ${
                          item.invertOnDark ? 'dark:invert' : ''
                        }`}
                        onError={(e) => {
                          e.currentTarget.style.display = 'none';
                        }}
                      />
                      <span className="truncate text-xs font-medium text-[var(--text-primary)]">
                        {item.name}
                      </span>
                    </li>
                  ))}
                </ul>
              </div>

              {/* Subtle Swiss Lab corner mark */}
              <span
                aria-hidden="true"
                className="pointer-events-none absolute bottom-0 right-0 h-3 w-3 rounded-br-xl border-b-2 border-r-2 border-[var(--accent-muted)] opacity-60 transition-opacity group-hover:opacity-100"
              />
            </motion.article>
          );
        })}
      </div>
    </section>
  );
}
