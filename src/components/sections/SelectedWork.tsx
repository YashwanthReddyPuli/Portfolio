import { ArrowUpRight } from 'lucide-react';
import { PROJECTS } from '../../data/projects';
import { Container } from '../layout/Container';
import { SectionHeading } from '../ui/SectionHeading';
import { SectionLabel } from '../ui/SectionLabel';
import { TextLink } from '../ui/TextLink';

export function SelectedWork() {
  return (
    <section id="projects" className="ds-section">
      <Container>
        <div className="mb-12 border-b border-[var(--color-border)] pb-8 md:mb-16">
          <SectionLabel index="01" label="Selected work" />
          <SectionHeading>Selected work &amp; experiments</SectionHeading>
        </div>

        <div>
          {PROJECTS.map((project, index) => (
            <article
              key={project.slug}
              className={`py-8 md:py-10 ${
                index > 0 ? 'border-t border-[var(--color-border)]' : 'pt-0'
              }`}
            >
              <div className="ds-grid items-start">
                {/* Title Column */}
                <div className="col-span-4 min-w-0 md:col-span-3 lg:col-span-5">
                  <div className="flex items-baseline gap-4">
                    <span className="type-mono-label text-[var(--color-accent)]">
                      {project.number}
                    </span>
                    <h3 className="type-subhead">{project.title}</h3>
                  </div>
                </div>

                {/* Description, Stack & Repository Link */}
                <div className="col-span-4 min-w-0 md:col-span-5 lg:col-span-7">
                  <p className="type-body max-w-[65ch] text-[var(--color-text)]">
                    {project.shortDescription}
                  </p>

                  <ul className="type-mono-label mt-5 flex flex-wrap gap-x-4 gap-y-1.5 text-[var(--color-text-muted)]">
                    {project.technologies.map((tech) => (
                      <li key={tech}>{tech}</li>
                    ))}
                  </ul>

                  {project.githubUrl && (
                    <div className="type-mono-label mt-5">
                      <TextLink
                        href={project.githubUrl}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="font-medium text-[var(--color-text)]"
                      >
                        <span>GitHub repository</span>
                        <ArrowUpRight
                          className="ds-icon-shift-ur h-3.5 w-3.5 text-[var(--color-accent)]"
                          strokeWidth={1.7}
                          aria-hidden="true"
                        />
                      </TextLink>
                    </div>
                  )}
                </div>
              </div>
            </article>
          ))}
        </div>
      </Container>
    </section>
  );
}
