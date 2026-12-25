import { lazy, Suspense } from 'react';
import { motion } from 'framer-motion';
import type { ProjectItem, ProjectPreviewId } from '../../data/projects';
import { ProjectLinks } from './ProjectLinks';
import { ProjectTechnologyList } from './ProjectTechnologyList';

const TapEyePreview = lazy(() =>
  import('./previews/TapEyePreview').then((m) => ({ default: m.TapEyePreview }))
);
const SentinelCachePreview = lazy(() =>
  import('./previews/SentinelCachePreview').then((m) => ({ default: m.SentinelCachePreview }))
);
const VernacularPreview = lazy(() =>
  import('./previews/VernacularPreview').then((m) => ({ default: m.VernacularPreview }))
);
const EduBasePreview = lazy(() =>
  import('./previews/EduBasePreview').then((m) => ({ default: m.EduBasePreview }))
);

function renderPreview(previewId?: ProjectPreviewId) {
  switch (previewId) {
    case 'tapeye':
      return <TapEyePreview />;
    case 'sentinelcache':
      return <SentinelCachePreview />;
    case 'vernacular':
      return <VernacularPreview />;
    case 'edubase':
      return <EduBasePreview />;
    default:
      return null;
  }
}

interface ProjectShowcaseProps {
  project: ProjectItem;
  index: number;
}

export function ProjectShowcase({ project, index }: ProjectShowcaseProps) {
  const isReversed = index % 2 === 1;

  return (
    <motion.article
      initial={{ opacity: 0, y: 14 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, amount: 0.12 }}
      transition={{ duration: 0.45, ease: [0.22, 1, 0.36, 1] }}
      className={
        index > 0
          ? 'border-t border-[var(--color-border)] pt-16 md:pt-20 lg:pt-24'
          : ''
      }
    >
      <div className="ds-grid items-center gap-y-8 lg:gap-x-12">
        {/* Project Details */}
        <div
          className={`col-span-4 min-w-0 md:col-span-8 lg:col-span-5 ${
            isReversed ? 'lg:order-2' : 'lg:order-1'
          }`}
        >
          <p className="text-[13px] text-[var(--color-text-muted)]">
            <span className="font-[var(--font-mono)] text-[var(--color-accent)]">
              {project.number}
            </span>
            <span className="mx-2 text-[var(--color-border)]" aria-hidden="true">
              /
            </span>
            <span>{project.category}</span>
          </p>

          <h3 className="mt-3 font-[var(--font-display)] text-[clamp(2.1rem,3.8vw,3.25rem)] font-medium leading-[1.04] tracking-[-0.03em] text-[var(--color-text)]">
            {project.title}
          </h3>

          <p className="mt-4 max-w-[42ch] text-base leading-[1.65] text-[var(--color-text-secondary)] sm:text-[17px]">
            {project.shortDescription}
          </p>

          <div className="mt-6 hidden space-y-5 lg:block">
            {project.engineeringHighlight && (
              <p className="border-l-2 border-[var(--color-accent)] pl-3.5 text-sm font-medium text-[var(--color-text)]">
                {project.engineeringHighlight}
              </p>
            )}

            <ProjectTechnologyList technologies={project.technologies} />

            <ProjectLinks
              caseStudyRoute={project.caseStudyRoute}
              githubUrl={project.githubUrl}
              liveDemoUrl={project.liveDemoUrl}
            />
          </div>
        </div>

        {/* Interactive Visual Demonstration */}
        <div
          className={`col-span-4 min-w-0 md:col-span-8 lg:col-span-7 ${
            isReversed ? 'lg:order-1' : 'lg:order-2'
          }`}
        >
          <Suspense
            fallback={
              <div
                aria-hidden="true"
                className="min-h-[340px] w-full rounded-[10px] border border-[var(--color-border)] bg-[#101010]"
              />
            }
          >
            {renderPreview(project.previewId)}
          </Suspense>
        </div>

        {/* Mobile/Tablet details below visual */}
        <div className="col-span-4 space-y-4 md:col-span-8 lg:hidden">
          {project.engineeringHighlight && (
            <p className="border-l-2 border-[var(--color-accent)] pl-3.5 text-sm font-medium text-[var(--color-text)]">
              {project.engineeringHighlight}
            </p>
          )}

          <ProjectTechnologyList technologies={project.technologies} />

          <ProjectLinks
            caseStudyRoute={project.caseStudyRoute}
            githubUrl={project.githubUrl}
            liveDemoUrl={project.liveDemoUrl}
          />
        </div>
      </div>
    </motion.article>
  );
}
