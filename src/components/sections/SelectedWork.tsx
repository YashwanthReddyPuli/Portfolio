import { FEATURED_PROJECTS } from '../../data/projects';
import { Container } from '../layout/Container';
import { ProjectShowcase } from '../projects/ProjectShowcase';

export function SelectedWork() {
  return (
    <section id="projects" className="ds-section">
      <Container>
        <header className="mb-14 border-b border-[var(--color-border)] pb-8 md:mb-20 md:pb-10">
          <h2 className="font-[var(--font-display)] text-[clamp(2.5rem,5.8vw,4.75rem)] font-medium leading-[0.98] tracking-[-0.04em] text-[var(--color-text)]">
            Selected Work<span className="text-[var(--color-accent)]">.</span>
          </h2>
        </header>

        <div className="space-y-16 md:space-y-24 lg:space-y-28">
          {FEATURED_PROJECTS.map((project, index) => (
            <ProjectShowcase key={project.slug} project={project} index={index} />
          ))}
        </div>
      </Container>
    </section>
  );
}
