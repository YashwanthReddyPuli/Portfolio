import type { ReactNode } from 'react';
import { BarChart2, Cloud, Code2, Database, LayoutGrid } from 'lucide-react';
import { SKILL_GROUPS, type SkillGroup } from '../../data/skills';
import { Container } from '../layout/Container';
import { SectionHeading } from '../ui/SectionHeading';
import { SectionLabel } from '../ui/SectionLabel';

const GROUP_ICONS: Record<SkillGroup['iconName'], ReactNode> = {
  code: <Code2 className="h-4 w-4 text-[var(--color-text)]" strokeWidth={1.6} aria-hidden="true" />,
  chart: <BarChart2 className="h-4 w-4 text-[var(--color-text)]" strokeWidth={1.6} aria-hidden="true" />,
  database: <Database className="h-4 w-4 text-[var(--color-text)]" strokeWidth={1.6} aria-hidden="true" />,
  cloud: <Cloud className="h-4 w-4 text-[var(--color-text)]" strokeWidth={1.6} aria-hidden="true" />,
  grid: <LayoutGrid className="h-4 w-4 text-[var(--color-text)]" strokeWidth={1.6} aria-hidden="true" />,
};

export function Expertise() {
  return (
    <section id="expertise" className="ds-section">
      <Container>
        <div className="mb-12 flex flex-col justify-between gap-4 border-b border-[var(--color-border)] pb-8 sm:flex-row sm:items-end md:mb-16">
          <div>
            <SectionLabel index="03" label="Tech stack" />
            <SectionHeading>Tools &amp; Technologies</SectionHeading>
            <p className="type-body mt-4">
              A glimpse into the technologies I work with and explore.
            </p>
          </div>
        </div>

        {/* 3 cards on first row, 2 cards on second row (12-column grid) */}
        <div className="grid grid-cols-1 gap-6 md:grid-cols-2 lg:grid-cols-12">
          {SKILL_GROUPS.map((group, idx) => {
            const spanClass = idx < 3 ? 'lg:col-span-4' : 'lg:col-span-6';
            return (
              <article
                key={group.id}
                className={`group relative flex flex-col justify-between rounded-[var(--radius-lg)] border border-[var(--color-border)] bg-[var(--color-surface)] p-6 transition-colors duration-[var(--duration-hover)] hover:border-[var(--color-text-muted)] ${spanClass}`}
              >
                <div>
                  <div className="flex items-start justify-between gap-4">
                    <div className="flex items-start gap-3">
                      <div className="flex h-9 w-9 shrink-0 items-center justify-center rounded-[var(--radius-md)] border border-[var(--color-border)] bg-[var(--color-bg-secondary)]">
                        {GROUP_ICONS[group.iconName]}
                      </div>
                      <div className="min-w-0">
                        <h3 className="font-[var(--font-display)] text-lg font-medium leading-snug text-[var(--color-text)]">
                          {group.category}
                        </h3>
                        <p className="mt-1 text-xs leading-relaxed text-[var(--color-text-muted)]">
                          {group.subtitle}
                        </p>
                      </div>
                    </div>
                    <span className="type-mono-label shrink-0 text-[var(--color-text-muted)]">
                      {group.number}
                    </span>
                  </div>

                  <ul className="mt-6 grid grid-cols-2 gap-2.5 sm:grid-cols-3">
                    {group.items.map((item) => (
                      <li
                        key={item.name}
                        className="flex items-center gap-2.5 rounded-[var(--radius-sm)] px-2 py-1.5 transition-colors duration-[var(--duration-micro)] hover:bg-[var(--color-bg-secondary)]"
                      >
                        <img
                          src={item.iconUrl}
                          alt=""
                          width={22}
                          height={22}
                          loading="lazy"
                          aria-hidden="true"
                          className={`h-[22px] w-[22px] shrink-0 object-contain ${
                            item.invertOnDark ? 'invert' : ''
                          }`}
                          onError={(e) => {
                            e.currentTarget.style.display = 'none';
                          }}
                        />
                        <span className="truncate text-xs font-medium text-[var(--color-text)]">
                          {item.name}
                        </span>
                      </li>
                    ))}
                  </ul>
                </div>

                <span
                  aria-hidden="true"
                  className="pointer-events-none absolute bottom-0 right-0 h-2.5 w-2.5 rounded-br-[var(--radius-lg)] border-b-2 border-r-2 border-[var(--color-accent)] opacity-70 transition-opacity duration-[var(--duration-micro)] group-hover:opacity-100"
                />
              </article>
            );
          })}
        </div>
      </Container>
    </section>
  );
}
