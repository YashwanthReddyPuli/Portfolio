import { ArrowUpRight, FileText, Mail } from 'lucide-react';
import { Link } from 'react-router-dom';
import { PROFILE } from '../data/profile';
import { SectionHeader } from './SectionHeader';

export function Contact() {
  return (
    <section id="contact" className="editorial-rule mx-auto max-w-6xl px-5 py-20 sm:px-8">
      <SectionHeader
        label="06 / CONTACT"
        heading="Let's work on something interesting."
      />

      <div className="grid grid-cols-1 gap-10 lg:grid-cols-12">
        <div className="lg:col-span-7">
          <p className="max-w-xl text-base leading-relaxed text-[var(--text-primary)]">
            I am open to Machine Learning, Data Science, and Backend Engineering internships,
            research collaborations, and technically grounded software projects.
          </p>
          <div className="mt-6">
            <a
              href={`mailto:${PROFILE.email}`}
              className="editorial-link inline-flex items-center gap-2 font-serif-editorial text-2xl text-[var(--text-primary)] sm:text-3xl"
            >
              <Mail className="h-5 w-5 text-[var(--accent-muted)]" />
              <span>{PROFILE.email}</span>
            </a>
          </div>
        </div>

        <div className="lg:col-span-5">
          <div className="editorial-panel divide-y divide-[var(--border-hairline)]">
            <a
              href={PROFILE.githubUrl}
              target="_blank"
              rel="noreferrer"
              className="flex items-center justify-between px-4 py-3.5 font-mono-tech text-xs text-[var(--text-primary)] transition-colors hover:bg-[var(--bg-primary)]"
            >
              <span>GITHUB</span>
              <span className="inline-flex items-center gap-1 text-[var(--accent-muted)]">
                View Repositories <ArrowUpRight className="h-3.5 w-3.5" />
              </span>
            </a>

            <a
              href={PROFILE.linkedinUrl}
              target="_blank"
              rel="noreferrer"
              className="flex items-center justify-between px-4 py-3.5 font-mono-tech text-xs text-[var(--text-primary)] transition-colors hover:bg-[var(--bg-primary)]"
            >
              <span>LINKEDIN</span>
              <span className="inline-flex items-center gap-1 text-[var(--accent-muted)]">
                Connect <ArrowUpRight className="h-3.5 w-3.5" />
              </span>
            </a>

            <Link
              to={PROFILE.resumeRoute}
              className="flex items-center justify-between px-4 py-3.5 font-mono-tech text-xs text-[var(--text-primary)] transition-colors hover:bg-[var(--bg-primary)]"
            >
              <span>CURRICULUM VITAE</span>
              <span className="inline-flex items-center gap-1 text-[var(--accent-muted)]">
                View / Print Resume <FileText className="h-3.5 w-3.5" />
              </span>
            </Link>
          </div>
        </div>
      </div>
    </section>
  );
}
