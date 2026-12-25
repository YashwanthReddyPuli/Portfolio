import { ArrowUpRight, Download, Mail } from 'lucide-react';
import { SOCIAL } from '../../data/social';
import { Container } from '../layout/Container';
import { SectionHeading } from '../ui/SectionHeading';
import { SectionLabel } from '../ui/SectionLabel';
import { TextLink } from '../ui/TextLink';

export function Contact() {
  return (
    <section id="contact" className="ds-section">
      <Container>
        <div className="mb-12 border-b border-[var(--color-border)] pb-8 md:mb-14">
          <SectionLabel label="Contact" />
          <SectionHeading>Get in touch</SectionHeading>
        </div>

        <div className="ds-grid items-start">
          <div className="col-span-4 min-w-0 md:col-span-4 lg:col-span-7">
            <p className="type-body max-w-xl">
              Open to ML, data science, and applied AI internships or research
              collaborations.
            </p>
            <div className="mt-7">
              <TextLink
                href={`mailto:${SOCIAL.email}`}
                className="font-[var(--font-display)] text-2xl font-medium tracking-[-0.02em] text-[var(--color-text)] sm:text-3xl"
              >
                <Mail
                  className="h-5 w-5 shrink-0 text-[var(--color-accent)]"
                  strokeWidth={1.7}
                  aria-hidden="true"
                />
                <span>{SOCIAL.email}</span>
              </TextLink>
            </div>
          </div>

          <div className="col-span-4 min-w-0 md:col-span-4 lg:col-span-5">
            <div className="divide-y divide-[var(--color-border)] overflow-hidden rounded-[var(--radius-lg)] border border-[var(--color-border)] bg-[var(--color-surface)]">
              <a
                href={SOCIAL.github}
                target="_blank"
                rel="noopener noreferrer"
                className="group flex min-h-[54px] items-center justify-between px-5 py-3.5 text-sm text-[var(--color-text)] transition-colors duration-[var(--duration-micro)] hover:bg-[var(--color-bg-secondary)]"
              >
                <span>GitHub</span>
                <span className="inline-flex items-center gap-1.5 text-[var(--color-accent)]">
                  <span>Repositories</span>
                  <ArrowUpRight className="ds-icon-shift-ur h-4 w-4" aria-hidden="true" />
                </span>
              </a>

              <a
                href={SOCIAL.linkedin}
                target="_blank"
                rel="noopener noreferrer"
                className="group flex min-h-[54px] items-center justify-between px-5 py-3.5 text-sm text-[var(--color-text)] transition-colors duration-[var(--duration-micro)] hover:bg-[var(--color-bg-secondary)]"
              >
                <span>LinkedIn</span>
                <span className="inline-flex items-center gap-1.5 text-[var(--color-accent)]">
                  <span>Profile</span>
                  <ArrowUpRight className="ds-icon-shift-ur h-4 w-4" aria-hidden="true" />
                </span>
              </a>

              <a
                href={SOCIAL.resumePdfPath}
                download={SOCIAL.resumeFileName}
                className="group flex min-h-[54px] items-center justify-between px-5 py-3.5 text-sm text-[var(--color-text)] transition-colors duration-[var(--duration-micro)] hover:bg-[var(--color-bg-secondary)]"
              >
                <span>Resume</span>
                <span className="inline-flex items-center gap-1.5 text-[var(--color-accent)]">
                  <span>Download PDF</span>
                  <Download className="h-4 w-4" aria-hidden="true" />
                </span>
              </a>
            </div>
          </div>
        </div>
      </Container>
    </section>
  );
}
