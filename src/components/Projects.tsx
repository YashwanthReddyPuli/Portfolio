import { PROJECTS } from '../data/projects';
import { ProjectCard } from './ProjectCard';
import { SectionHeader } from './SectionHeader';

export function Projects() {
  return (
    <section id="projects" className="editorial-rule mx-auto max-w-6xl px-5 py-20 sm:px-8">
      <SectionHeader
        label="02 / SELECTED WORK"
        heading="Selected work & experiments."
        description="Each entry pairs a written problem framing with an architectural or analytical preview. Select any project for its full case study."
      />

      <div>
        {PROJECTS.map((project) => (
          <ProjectCard key={project.slug} project={project} />
        ))}
      </div>
    </section>
  );
}
