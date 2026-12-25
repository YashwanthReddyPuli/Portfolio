import type { ReactNode } from 'react';
import {
  BarChart3,
  Building2,
  GraduationCap,
  Layers,
  Lightbulb,
  Target,
} from 'lucide-react';
import { PROFILE } from '../../data/profile';
import { Container } from '../layout/Container';
import { SectionHeading } from '../ui/SectionHeading';
import { SectionLabel } from '../ui/SectionLabel';

interface DossierRow {
  label: string;
  value: ReactNode;
  icon: typeof GraduationCap;
  highlight?: boolean;
}

const ABOUT_DOSSIER: DossierRow[] = [
  {
    label: 'Degree',
    value: `${PROFILE.degree}, ${PROFILE.degreePeriod}`,
    icon: GraduationCap,
  },
  {
    label: 'Institution',
    value: PROFILE.university,
    icon: Building2,
  },
  {
    label: 'Focus',
    value: 'ML, Applied Systems & Data Science',
    icon: Target,
  },
  {
    label: 'Core Stack',
    icon: Layers,
    highlight: true,
    value: (
      <div className="space-y-3">
        {PROFILE.coreStackGroups.map((group) => (
          <div key={group.category}>
            <p className="type-mono-label font-medium text-[var(--color-accent)]">
              {group.category}
            </p>
            <p className="mt-1 text-sm leading-relaxed text-[var(--color-text)]">
              {group.items}
            </p>
          </div>
        ))}
      </div>
    ),
  },
  {
    label: 'Interests',
    value: PROFILE.interests,
    icon: BarChart3,
  },
  {
    label: 'Exploring',
    value: PROFILE.exploring,
    icon: Lightbulb,
  },
];

export function About() {
  return (
    <section id="about" className="ds-section">
      <Container>
        <div className="max-w-4xl">
          <SectionLabel index="02" label="About" />
          <SectionHeading>
            A little about my{' '}
            <span className="text-[var(--color-accent)]">approach</span>
          </SectionHeading>
          <p className="type-body mt-6 max-w-3xl text-[var(--color-text-secondary)]">
            {PROFILE.aboutPhilosophy}
          </p>
        </div>

        <div className="ds-grid mt-12 items-start md:mt-16">
          {/* Left Column: Swiss Artwork & Biography */}
          <div className="col-span-4 min-w-0 md:col-span-8 lg:col-span-5">
            <div className="relative overflow-hidden rounded-[var(--radius-lg)] border border-[var(--art-border)] bg-[var(--art-bg)]">
              <svg
                viewBox="0 0 500 350"
                className="block h-auto w-full"
                role="img"
                aria-label="Swiss modernist architectural composition"
              >
                <rect width="500" height="350" fill="var(--art-bg)" />
                <polygon
                  points="85,350 435,0 500,0 500,350"
                  fill="var(--art-primary)"
                />
                <polygon
                  points="260,175 435,0 500,0 500,175"
                  fill="var(--art-secondary)"
                />
                <polygon
                  points="0,350 85,350 260,175 140,175"
                  fill="var(--art-secondary)"
                />
                <path
                  d="M 260 60 A 115 115 0 0 0 260 290 Z"
                  fill="var(--art-primary)"
                  stroke="var(--art-border)"
                  strokeWidth="1"
                />
                <path
                  d="M 260 175 L 375 175 A 115 115 0 0 1 260 290 Z"
                  fill="var(--art-anchor)"
                />
                <path
                  d="M 260 175 L 260 60 A 115 115 0 0 1 375 175 Z"
                  fill="var(--color-accent)"
                />
                <polygon
                  points="260,175 260,290 198,290"
                  fill="var(--art-accent-secondary)"
                />
                <line
                  x1="260"
                  y1="0"
                  x2="260"
                  y2="350"
                  stroke="var(--art-border)"
                  strokeWidth="1"
                />
                <line
                  x1="0"
                  y1="175"
                  x2="500"
                  y2="175"
                  stroke="var(--art-border)"
                  strokeWidth="1"
                />
              </svg>
            </div>

            <div className="mt-8 h-0.5 w-8 bg-[var(--color-accent)]" aria-hidden="true" />

            <div className="mt-6 space-y-5">
              {PROFILE.aboutParagraphs.map((paragraph, index) => (
                <p
                  key={index}
                  className="text-base leading-[1.75] text-[var(--color-text-secondary)] md:text-[1.0625rem]"
                >
                  {paragraph}
                </p>
              ))}
            </div>

            <div className="mt-8 flex items-center gap-4 pt-2">
              <p className="type-mono-label flex items-center gap-2 text-[var(--color-text-muted)]">
                <span>LEARN</span>
                <span className="h-1 w-1 rounded-full bg-[var(--color-accent)]" aria-hidden="true" />
                <span className="font-medium text-[var(--color-text)]">BUILD</span>
                <span className="h-1 w-1 rounded-full bg-[var(--color-accent)]" aria-hidden="true" />
                <span>DEPLOY</span>
              </p>
              <span className="h-px flex-1 bg-[var(--color-border)]" aria-hidden="true" />
            </div>
          </div>

          {/* Right Column: Structured Information Panel */}
          <aside className="col-span-4 min-w-0 md:col-span-8 lg:col-span-7">
            <div className="overflow-hidden rounded-[var(--radius-lg)] border border-[var(--color-border)] bg-[var(--color-surface)]">
              <dl className="divide-y divide-[var(--color-border)]">
                {ABOUT_DOSSIER.map((row) => {
                  const Icon = row.icon;
                  return (
                    <div
                      key={row.label}
                      className={`flex flex-col gap-3 px-5 py-5 transition-colors duration-[var(--duration-micro)] hover:bg-[var(--color-bg-secondary)]/60 sm:flex-row sm:items-start sm:gap-5 sm:px-6 ${
                        row.highlight
                          ? 'border-l-2 border-l-[var(--color-accent)] bg-[var(--color-accent)]/[0.04]'
                          : ''
                      }`}
                    >
                      <div className="flex shrink-0 items-center gap-4 sm:w-44">
                        <div
                          className={`flex h-9 w-9 shrink-0 items-center justify-center rounded-[var(--radius-md)] border bg-[var(--color-bg-secondary)] ${
                            row.highlight
                              ? 'border-[var(--color-accent)]/50'
                              : 'border-[var(--color-border)]'
                          }`}
                        >
                          <Icon
                            className={`h-4 w-4 ${
                              row.highlight
                                ? 'text-[var(--color-accent)]'
                                : 'text-[var(--color-text)]'
                            }`}
                            strokeWidth={1.6}
                            aria-hidden="true"
                          />
                        </div>
                        <dt className="text-sm font-medium text-[var(--color-text)]">
                          {row.label}
                        </dt>
                      </div>
                      <dd className="min-w-0 flex-1 text-sm leading-relaxed text-[var(--color-text-secondary)] sm:pt-1.5">
                        {row.value}
                      </dd>
                    </div>
                  );
                })}
              </dl>
            </div>
          </aside>
        </div>
      </Container>
    </section>
  );
}
