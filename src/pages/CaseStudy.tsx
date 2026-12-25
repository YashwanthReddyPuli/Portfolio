import { lazy, Suspense, useEffect } from 'react';
import { Link, useLocation, useParams } from 'react-router-dom';
import { ArrowLeft, ArrowRight, ArrowUpRight } from 'lucide-react';
import { Container } from '../components/layout/Container';
import { GitHubMark } from '../components/projects/ProjectLinks';
import { TextLink } from '../components/ui/TextLink';
import { getCaseStudyBySlug } from '../data/caseStudies';
import type { ProjectPreviewId } from '../data/projects';

const TapEyePreview = lazy(() =>
  import('../components/projects/previews/TapEyePreview').then((m) => ({
    default: m.TapEyePreview,
  }))
);
const SentinelCachePreview = lazy(() =>
  import('../components/projects/previews/SentinelCachePreview').then((m) => ({
    default: m.SentinelCachePreview,
  }))
);
const VernacularPreview = lazy(() =>
  import('../components/projects/previews/VernacularPreview').then((m) => ({
    default: m.VernacularPreview,
  }))
);
const EduBasePreview = lazy(() =>
  import('../components/projects/previews/EduBasePreview').then((m) => ({
    default: m.EduBasePreview,
  }))
);

function renderPreview(previewId: ProjectPreviewId) {
  switch (previewId) {
    case 'tapeye':
      return <TapEyePreview />;
    case 'sentinelcache':
      return <SentinelCachePreview />;
    case 'vernacular':
      return <VernacularPreview />;
    case 'edubase':
      return <EduBasePreview />;
  }
}

export function CaseStudy() {
  const { state } = useLocation();
  const { slug } = useParams<{ slug: string }>();
  const study = slug ? getCaseStudyBySlug(slug) : undefined;
  const nextStudy = study ? getCaseStudyBySlug(study.nextSlug) : undefined;

  useEffect(() => {
    window.scrollTo({ top: 0, behavior: 'instant' });
  }, [slug]);

  if (!study) {
    return (
      <main id="main-content" className="pb-24 pt-[calc(var(--nav-height)+4rem)]">
        <Container className="max-w-3xl">
          <p className="text-sm text-[var(--color-text-muted)]">Project not found.</p>
          <div className="mt-6">
            <Link
              to="/#projects" state={{ restoreKey: state?.originKey }}
              className="inline-flex items-center gap-2 text-sm text-[var(--color-text)] hover:text-[var(--color-accent)]"
            >
              <ArrowLeft className="h-4 w-4" aria-hidden="true" />
              <span>Back to work</span>
            </Link>
          </div>
        </Container>
      </main>
    );
  }

  return (
    <main
      id="main-content"
      className="pb-24 pt-[calc(var(--nav-height)+2.5rem)] md:pb-32 md:pt-[calc(var(--nav-height)+3.5rem)]"
    >
      <Container className="max-w-[54rem]">
        {/* 1. Back to work */}
        <Link
          to="/#projects" state={{ restoreKey: state?.originKey }}
          className="inline-flex items-center gap-2 text-sm text-[var(--color-text-secondary)] transition-colors duration-[var(--duration-micro)] hover:text-[var(--color-text)]"
        >
          <ArrowLeft className="h-4 w-4" strokeWidth={1.6} aria-hidden="true" />
          <span>Back to work</span>
        </Link>

        {/* 2. Project title + 3. Concise description + 4. Verified links */}
        <header className="mt-10">
          <p className="text-sm text-[var(--color-text-muted)]">{study.category}</p>
          <h1 className="mt-3 font-[var(--font-display)] text-[clamp(2.5rem,5.5vw,4rem)] font-medium leading-[1.02] tracking-[-0.035em] text-[var(--color-text)]">
            {study.title}
          </h1>
          <p className="mt-5 max-w-[40rem] text-lg leading-relaxed text-[var(--color-text-secondary)]">
            {study.summary}
          </p>

          {study.githubUrl && (
            <div className="mt-6">
              <TextLink
                href={study.githubUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="text-sm font-medium text-[var(--color-text)] hover:text-[var(--color-accent)]"
              >
                <GitHubMark className="h-4 w-4 shrink-0 text-[var(--color-text-secondary)] transition-colors duration-[var(--duration-micro)] group-hover:text-[var(--color-accent)]" />
                <span>View on GitHub</span>
                <ArrowUpRight
                  className="ds-icon-shift-ur h-4 w-4 text-[var(--color-accent)]"
                  strokeWidth={1.8}
                  aria-hidden="true"
                />
              </TextLink>
            </div>
          )}
        </header>

        {/* 5. One prominent visual */}
        <section aria-label={`${study.title} interactive visual`} className="mt-12 md:mt-14">
          <Suspense
            fallback={
              <div
                aria-hidden="true"
                className="min-h-[340px] w-full rounded-[10px] border border-[var(--color-border)] bg-[#101010]"
              />
            }
          >
            {renderPreview(study.previewId)}
          </Suspense>
        </section>

        {/* Narrative body */}
        <div className="mt-14 space-y-12 md:mt-16 md:space-y-14">
          {/* 6. The problem */}
          <section>
            <h2 className="font-[var(--font-display)] text-2xl font-medium tracking-[-0.02em] text-[var(--color-text)]">
              The problem
            </h2>
            <p className="mt-4 max-w-[65ch] text-base leading-[1.7] text-[var(--color-text-secondary)] sm:text-[17px]">
              {study.problem}
            </p>
          </section>

          {/* 7. How it works */}
          <section>
            <h2 className="font-[var(--font-display)] text-2xl font-medium tracking-[-0.02em] text-[var(--color-text)]">
              How it works
            </h2>
            <p className="mt-4 max-w-[65ch] text-base leading-[1.7] text-[var(--color-text-secondary)] sm:text-[17px]">
              {study.howItWorks}
            </p>
          </section>

          {/* 8. Key decisions */}
          <section>
            <h2 className="font-[var(--font-display)] text-2xl font-medium tracking-[-0.02em] text-[var(--color-text)]">
              Key decisions
            </h2>
            <ul className="mt-5 space-y-6">
              {study.decisions.map((item) => (
                <li
                  key={item.title}
                  className="border-l border-[var(--color-border)] pl-5"
                >
                  <h3 className="text-base font-medium text-[var(--color-text)]">
                    {item.title}
                  </h3>
                  <p className="mt-1.5 max-w-[62ch] text-base leading-[1.65] text-[var(--color-text-secondary)]">
                    {item.detail}
                  </p>
                </li>
              ))}
            </ul>
          </section>

          {/* 9. Results and limitations */}
          <section>
            <h2 className="font-[var(--font-display)] text-2xl font-medium tracking-[-0.02em] text-[var(--color-text)]">
              Results and limitations
            </h2>
            <p className="mt-4 max-w-[65ch] text-base leading-[1.7] text-[var(--color-text-secondary)] sm:text-[17px]">
              {study.results}
            </p>

            {study.benchmark && (
              <div className="mt-6 overflow-x-auto rounded-[8px] border border-[var(--color-border)] bg-[#0E0E0E]">
                <table className="w-full border-collapse text-left text-sm">
                  <caption className="sr-only">{study.benchmark.caption}</caption>
                  <thead>
                    <tr className="border-b border-[var(--color-border)] text-[13px] text-[var(--color-text-muted)]">
                      <th className="px-4 py-3 font-normal">Policy</th>
                      <th className="px-4 py-3 font-normal">False matches</th>
                      <th className="px-4 py-3 font-normal">Precision</th>
                      <th className="px-4 py-3 font-normal">Hit rate</th>
                    </tr>
                  </thead>
                  <tbody className="divide-y divide-[var(--color-border)]/70">
                    {study.benchmark.rows.map((row) => (
                      <tr key={row.policy}>
                        <td
                          className={`px-4 py-3 ${
                            row.highlight
                              ? 'font-medium text-[var(--color-text)]'
                              : 'text-[var(--color-text-secondary)]'
                          }`}
                        >
                          {row.policy}
                        </td>
                        <td
                          className={`px-4 py-3 tabular-nums ${
                            row.highlight
                              ? 'font-medium text-[var(--color-accent)]'
                              : 'text-[var(--color-text-secondary)]'
                          }`}
                        >
                          {row.falseMatches}
                        </td>
                        <td className="px-4 py-3 tabular-nums text-[var(--color-text-secondary)]">
                          {row.precision}
                        </td>
                        <td className="px-4 py-3 tabular-nums text-[var(--color-text-secondary)]">
                          {row.hitRate}
                        </td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            )}

            <p className="mt-5 max-w-[65ch] text-base leading-[1.7] text-[var(--color-text-muted)] sm:text-[17px]">
              {study.limitations}
            </p>
            {study.evidence && (
              <a href={study.evidence} target="_blank" rel="noopener noreferrer"
                className="mt-4 inline-flex items-center gap-1 text-sm hover:text-[var(--color-accent)]">
                View evaluation data <ArrowUpRight size={15} aria-hidden="true" />
              </a>
            )}
          </section>
        </div>

        {/* 10. Next project */}
        {nextStudy && (
          <nav
            aria-label="Next project"
            className="mt-16 border-t border-[var(--color-border)] pt-8 md:mt-20"
          >
            <p className="text-[13px] text-[var(--color-text-muted)]">Next project</p>
            <Link
              to={nextStudy.route} state={{ originKey: state?.originKey }}
              className="group mt-2 inline-flex items-center gap-3 font-[var(--font-display)] text-2xl font-medium tracking-[-0.02em] text-[var(--color-text)] transition-colors duration-[var(--duration-micro)] hover:text-[var(--color-accent)] sm:text-3xl"
            >
              <span>{nextStudy.title}</span>
              <ArrowRight
                className="h-5 w-5 transition-transform duration-[var(--duration-micro)] group-hover:translate-x-1"
                strokeWidth={1.7}
                aria-hidden="true"
              />
            </Link>
          </nav>
        )}
      </Container>
    </main>
  );
}
