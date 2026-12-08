import { ArrowUpRight, FileText, Mail } from 'lucide-react';
import { Link } from 'react-router-dom';
import { PROFILE } from '../data/profile';
import { SectionHeader } from './SectionHeader';

export function Contact() {
  return (
    <section id="contact" className="editorial-rule mx-auto max-w-6xl px-6 py-20 sm:px-8">
      <SectionHeader heading="Let's work on something interesting" />

      <div className="grid grid-cols-1 gap-10 lg:grid-cols-12">
        <div className="min-w-0 lg:col-span-7">
          <p className="max-w-xl text-base leading-relaxed text-[var(--text-primary)]">
            I am open to Machine Learning, Data Science, and Backend Engineering internships,
            research collaborations, and technically grounded software projects.
          </p>
          <div className="mt-6">
            <a
              href={`mailto:${PROFILE.email}`}
              className="editorial-link inline-flex items-center gap-2 font-serif-editorial text-2xl text-[var(--text-primary)] sm:text-3xl"
            >
              <Mail className="h-5 w-5 text-[var(--accent-muted)]" aria-hidden="true" />
              <span>{PROFILE.email}</span>
            </a>
          </div>
        </div>

        <div className="min-w-0 lg:col-span-5">
          <div className="editorial-panel divide-y divide-[var(--border-hairline)] rounded-lg">
            <a
              href={PROFILE.githubUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="flex items-center justify-between px-4 py-4 font-mono-tech text-xs text-[var(--text-primary)] transition-colors hover:bg-[var(--bg-primary)]"
            >
              <span>GitHub</span>
              <span className="inline-flex items-center gap-1 text-[var(--accent-muted)]">
                View repositories <ArrowUpRight className="h-3.5 w-3.5" aria-hidden="true" />
              </span>
            </a>

            <a
              href={PROFILE.linkedinUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="flex items-center justify-between px-4 py-4 font-mono-tech text-xs text-[var(--text-primary)] transition-colors hover:bg-[var(--bg-primary)]"
            >
              <span>LinkedIn</span>
              <span className="inline-flex items-center gap-1 text-[var(--accent-muted)]">
                Connect <ArrowUpRight className="h-3.5 w-3.5" aria-hidden="true" />
              </span>
            </a>

            <Link
              to={PROFILE.resumeRoute}
              className="flex items-center justify-between px-4 py-4 font-mono-tech text-xs text-[var(--text-primary)] transition-colors hover:bg-[var(--bg-primary)]"
            >
              <span>Curriculum vitae</span>
              <span className="inline-flex items-center gap-1 text-[var(--accent-muted)]">
                View / Print resume <FileText className="h-3.5 w-3.5" aria-hidden="true" />
              </span>
            </Link>
          </div>
        </div>
      </div>
    </section>
  );
}
