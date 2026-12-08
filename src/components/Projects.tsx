import { PROJECTS } from '../data/projects';
import { ProjectCard } from './ProjectCard';
import { SectionHeader } from './SectionHeader';

export function Projects() {
  return (
    <section id="projects" className="editorial-rule mx-auto max-w-6xl px-6 py-20 sm:px-8">
      <SectionHeader heading="Selected work & experiments" />

      <div>
        {PROJECTS.map((project) => (
          <ProjectCard key={project.slug} project={project} />
        ))}
      </div>
    </section>
  );
}
