import { motion } from 'framer-motion';
import { ArrowUpRight } from 'lucide-react';
import type { ProjectItem } from '../data/projects';

interface ProjectCardProps {
  project: ProjectItem;
}

export function ProjectCard({ project }: ProjectCardProps) {
  return (
    <motion.article
      initial={{ opacity: 0, y: 12 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, amount: 0.15 }}
      transition={{ duration: 0.4 }}
      className="border-t border-[var(--border-hairline)] py-8 first:border-t-0 first:pt-2"
    >
      <div className="grid grid-cols-1 items-start gap-6 lg:grid-cols-12 lg:gap-10">
        {/* LEFT COLUMN — Clean Title Only */}
        <div className="min-w-0 lg:col-span-5">
          <div className="flex items-baseline gap-3">
            <span className="font-mono-tech text-xs text-[var(--accent-muted)]">
              {project.number}
            </span>
            <h3 className="font-serif-editorial text-2xl text-[var(--text-primary)] sm:text-3xl">
              {project.title}
            </h3>
          </div>
        </div>

        {/* RIGHT COLUMN — Description, Technologies & GitHub Link */}
        <div className="min-w-0 lg:col-span-7">
          <p className="text-sm leading-relaxed text-[var(--text-primary)] sm:text-base">
            {project.shortDescription}
          </p>

          <ul className="mt-4 flex flex-wrap gap-x-4 gap-y-1 font-mono-tech text-xs text-[var(--text-muted)]">
            {project.technologies.map((tech) => (
              <li key={tech}>{tech}</li>
            ))}
          </ul>

          {project.githubUrl && (
            <div className="mt-4 font-mono-tech text-xs">
              <a
                href={project.githubUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="editorial-link inline-flex items-center gap-1 font-medium text-[var(--text-primary)]"
              >
                <span>GitHub repository</span>
                <ArrowUpRight className="h-3.5 w-3.5" aria-hidden="true" />
              </a>
            </div>
          )}
        </div>
      </div>
    </motion.article>
  );
}
