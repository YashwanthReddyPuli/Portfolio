import { motion } from 'framer-motion';
import { ArrowRight, ArrowUpRight, Lock } from 'lucide-react';
import { Link } from 'react-router-dom';
import type { ProjectCaseStudy } from '../data/projects';

interface ProjectCardProps {
  project: ProjectCaseStudy;
}

export function ProjectCard({ project }: ProjectCardProps) {
  return (
    <motion.article
      initial={{ opacity: 0, y: 14 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, amount: 0.15 }}
      transition={{ duration: 0.45 }}
      className="border-t border-[var(--border-hairline)] py-9 first:border-t-0 first:pt-2"
    >
      <div className="grid grid-cols-1 items-start gap-6 lg:grid-cols-12 lg:gap-10">
        {/* LEFT COLUMN — Index, Title & Metadata */}
        <div className="lg:col-span-5">
          <div className="flex flex-wrap items-center gap-3 font-mono-tech text-[11px] uppercase tracking-[0.16em]">
            <span className="font-medium text-[var(--accent-muted)]">
              PROJECT {project.number}
            </span>
            <span className="text-[var(--border-hairline)]">/</span>
            <span className="text-[var(--text-muted)]">{project.year}</span>
          </div>

          <h3 className="mt-2.5 font-serif-editorial text-2xl text-[var(--text-primary)] sm:text-3xl">
            <Link
              to={`/projects/${project.slug}`}
              className="transition-colors hover:text-[var(--accent-muted)]"
            >
              {project.title}
            </Link>
          </h3>

          <p className="mt-1 font-mono-tech text-xs text-[var(--text-muted)]">
            {project.subtitle}
          </p>

          <p className="mt-3 inline-block border border-[var(--border-hairline)] bg-[var(--bg-code)] px-2.5 py-0.5 font-mono-tech text-[10px] uppercase tracking-wider text-[var(--accent-muted)]">
            {project.category}
          </p>
        </div>

        {/* RIGHT COLUMN — Editorial Description, Technologies & Links */}
        <div className="lg:col-span-7">
          <p className="text-sm leading-relaxed text-[var(--text-primary)] sm:text-base">
            {project.shortDescription}
          </p>

          <ul className="mt-4 flex flex-wrap gap-2">
            {project.technologies.map((tech) => (
              <li
                key={tech}
                className="border border-[var(--border-hairline)] bg-[var(--bg-code)] px-2.5 py-0.5 font-mono-tech text-[11px] text-[var(--text-primary)]"
              >
                {tech}
              </li>
            ))}
          </ul>

          <div className="mt-5 flex flex-wrap items-center gap-6 font-mono-tech text-xs">
            <Link
              to={`/projects/${project.slug}`}
              className="editorial-link inline-flex items-center gap-1.5 font-medium text-[var(--text-primary)]"
            >
              <span>Read Case Study</span>
              <ArrowRight className="h-3.5 w-3.5" />
            </Link>

            {project.githubUrl ? (
              <a
                href={project.githubUrl}
                target="_blank"
                rel="noreferrer"
                className="editorial-link inline-flex items-center gap-1 text-[var(--text-muted)]"
              >
                <span>GitHub</span>
                <ArrowUpRight className="h-3.5 w-3.5" />
              </a>
            ) : project.isProprietary ? (
              <span className="inline-flex items-center gap-1.5 text-[11px] text-[var(--text-muted)]">
                <Lock className="h-3 w-3" />
                <span>Proprietary</span>
              </span>
            ) : null}

            <span className="text-[11px] text-[var(--text-muted)]">{project.status}</span>
          </div>
        </div>
      </div>
    </motion.article>
  );
}
