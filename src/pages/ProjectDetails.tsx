import { useEffect } from 'react';
import { ArrowLeft, ArrowUpRight, Lock } from 'lucide-react';
import { Link, useParams } from 'react-router-dom';
import { CodePanel } from '../components/CodePanel';
import { EditorialChart } from '../components/EditorialChart';
import { PROJECTS } from '../data/projects';

function CaseSectionHeading({ num, title }: { num: string; title: string }) {
  return (
    <div className="mb-4 border-b border-[var(--border-hairline)] pb-2.5">
      <span className="font-mono-tech text-[11px] uppercase tracking-[0.18em] text-[var(--accent-muted)]">
        {num}
      </span>
      <h2 className="mt-1 font-serif-editorial text-2xl text-[var(--text-primary)]">{title}</h2>
    </div>
  );
}

export function ProjectDetails() {
  const { slug } = useParams<{ slug: string }>();
  const project = PROJECTS.find((p) => p.slug === slug);

  useEffect(() => {
    window.scrollTo(0, 0);
  }, [slug]);

  if (!project) {
    return (
      <main className="mx-auto max-w-4xl px-5 py-24 sm:px-8">
        <p className="font-mono-tech text-xs uppercase tracking-widest text-[var(--accent-muted)]">
          404 / NOT FOUND
        </p>
        <h1 className="mt-2 font-serif-editorial text-4xl text-[var(--text-primary)]">
          Case study not found.
        </h1>
        <Link
          to="/"
          className="editorial-link mt-6 inline-flex items-center gap-2 font-mono-tech text-xs text-[var(--text-primary)]"
        >
          <ArrowLeft className="h-3.5 w-3.5" />
          <span>Return to Portfolio</span>
        </Link>
      </main>
    );
  }

  return (
    <main className="mx-auto max-w-6xl px-5 pb-24 pt-10 sm:px-8">
      <div className="mb-8">
        <Link
          to="/#projects"
          className="editorial-link inline-flex items-center gap-1.5 font-mono-tech text-xs text-[var(--text-muted)]"
        >
          <ArrowLeft className="h-3.5 w-3.5" />
          <span>Back to Selected Work</span>
        </Link>
      </div>

      {/* Case Study Header */}
      <header className="border-b border-[var(--border-hairline)] pb-8">
        <div className="flex flex-wrap items-center gap-3 font-mono-tech text-[11px] uppercase tracking-[0.16em]">
          <span className="font-medium text-[var(--accent-muted)]">
            CASE STUDY {project.number}
          </span>
          <span className="text-[var(--border-hairline)]">/</span>
          <span className="text-[var(--text-muted)]">{project.category}</span>
          <span className="text-[var(--border-hairline)]">/</span>
          <span className="text-[var(--text-muted)]">{project.year}</span>
        </div>

        <h1 className="mt-3 font-serif-editorial text-4xl leading-tight text-[var(--text-primary)] sm:text-5xl">
          {project.title}
        </h1>
        <p className="mt-2 font-mono-tech text-sm text-[var(--accent-muted)]">{project.subtitle}</p>
        <p className="mt-4 max-w-3xl text-base leading-relaxed text-[var(--text-primary)]">
          {project.shortDescription}
        </p>
      </header>

      {/* Desktop 68% Main Content / 32% Sticky Technical Sidebar */}
      <div className="mt-12 grid grid-cols-1 items-start gap-12 lg:grid-cols-12">
        <div className="space-y-12 lg:col-span-8">
          {/* 01. PROJECT OVERVIEW */}
          <section>
            <CaseSectionHeading num="01" title="Project Overview" />
            <div className="space-y-4 text-base leading-relaxed text-[var(--text-primary)]">
              {project.overview.map((p, i) => (
                <p key={i}>{p}</p>
              ))}
            </div>
          </section>

          {/* 02. PROBLEM STATEMENT */}
          <section>
            <CaseSectionHeading num="02" title="Problem Statement" />
            <div className="space-y-4 text-base leading-relaxed text-[var(--text-primary)]">
              {project.problemStatement.map((p, i) => (
                <p key={i}>{p}</p>
              ))}
            </div>
          </section>

          {/* 03. DATASET */}
          <section>
            <CaseSectionHeading num="03" title="Dataset" />
            <div className="editorial-panel p-5">
              <dl className="divide-y divide-[var(--border-hairline)] text-sm">
                <div className="grid grid-cols-1 gap-1 py-2.5 sm:grid-cols-3">
                  <dt className="font-mono-tech text-xs text-[var(--text-muted)]">SOURCE</dt>
                  <dd className="sm:col-span-2 text-[var(--text-primary)]">{project.dataset.source}</dd>
                </div>
                <div className="grid grid-cols-1 gap-1 py-2.5 sm:grid-cols-3">
                  <dt className="font-mono-tech text-xs text-[var(--text-muted)]">RECORDS</dt>
                  <dd className="sm:col-span-2 text-[var(--text-primary)]">{project.dataset.records}</dd>
                </div>
                <div className="grid grid-cols-1 gap-1 py-2.5 sm:grid-cols-3">
                  <dt className="font-mono-tech text-xs text-[var(--text-muted)]">FEATURES</dt>
                  <dd className="sm:col-span-2 text-[var(--text-primary)]">{project.dataset.features}</dd>
                </div>
                <div className="grid grid-cols-1 gap-1 py-2.5 sm:grid-cols-3">
                  <dt className="font-mono-tech text-xs text-[var(--text-muted)]">DATA TYPES</dt>
                  <dd className="sm:col-span-2 text-[var(--text-primary)]">{project.dataset.dataTypes}</dd>
                </div>
                <div className="grid grid-cols-1 gap-1 py-2.5 sm:grid-cols-3">
                  <dt className="font-mono-tech text-xs text-[var(--text-muted)]">MISSING VALUES</dt>
                  <dd className="sm:col-span-2 text-[var(--text-primary)]">{project.dataset.missingValues}</dd>
                </div>
              </dl>
              <div className="mt-4 border-t border-[var(--border-hairline)] pt-3">
                <p className="font-mono-tech text-[11px] uppercase tracking-wider text-[var(--accent-muted)]">
                  Characteristics
                </p>
                <ul className="mt-2 list-disc space-y-1 pl-5 text-sm text-[var(--text-muted)]">
                  {project.dataset.characteristics.map((c, i) => (
                    <li key={i}>{c}</li>
                  ))}
                </ul>
              </div>
            </div>
          </section>

          {/* 04. EXPLORATORY DATA ANALYSIS */}
          <section>
            <CaseSectionHeading num="04" title="Exploratory Data Analysis" />
            <div className="space-y-4 text-base leading-relaxed text-[var(--text-primary)]">
              {project.eda.summary.map((p, i) => (
                <p key={i}>{p}</p>
              ))}
            </div>
            {project.eda.charts.length > 0 && (
              <div className="mt-6 space-y-6">
                {project.eda.charts.map((chart) => (
                  <EditorialChart key={chart.id} spec={chart} />
                ))}
              </div>
            )}
          </section>

          {/* 05. DATA PREPROCESSING */}
          <section>
            <CaseSectionHeading num="05" title="Data Preprocessing" />
            <ul className="space-y-3 text-base leading-relaxed text-[var(--text-primary)]">
              {project.preprocessing.map((item, i) => (
                <li key={i} className="flex items-start gap-3">
                  <span className="mt-1 font-mono-tech text-xs text-[var(--accent-muted)]">
                    {String(i + 1).padStart(2, '0')}.
                  </span>
                  <span>{item}</span>
                </li>
              ))}
            </ul>
          </section>

          {/* 06. METHODOLOGY */}
          <section>
            <CaseSectionHeading num="06" title="Methodology" />
            <ul className="space-y-3 text-base leading-relaxed text-[var(--text-primary)]">
              {project.methodology.map((item, i) => (
                <li key={i} className="flex items-start gap-3">
                  <span className="mt-1 font-mono-tech text-xs text-[var(--accent-muted)]">-&gt;</span>
                  <span>{item}</span>
                </li>
              ))}
            </ul>
          </section>

          {/* 07. MODEL IMPLEMENTATION */}
          <section>
            <CaseSectionHeading num="07" title="Model Implementation" />
            <div className="space-y-6">
              {project.implementation.map((impl) => (
                <div key={impl.filename} className="space-y-2">
                  <p className="text-sm text-[var(--text-muted)]">{impl.description}</p>
                  <CodePanel filename={impl.filename} code={impl.code} language="python" />
                </div>
              ))}
            </div>
          </section>

          {/* 08. MODEL EVALUATION */}
          <section>
            <CaseSectionHeading num="08" title="Model Evaluation" />
            <p className="text-base leading-relaxed text-[var(--text-primary)]">
              {project.evaluation.summary}
            </p>
            <div className="mt-5 grid grid-cols-1 gap-4 sm:grid-cols-3">
              {project.evaluation.metrics.map((m) => (
                <div key={m.label} className="editorial-panel p-4">
                  <p className="font-mono-tech text-[10px] uppercase tracking-wider text-[var(--text-muted)]">
                    {m.label}
                  </p>
                  <p className="mt-1 font-serif-editorial text-2xl text-[var(--text-primary)]">
                    {m.value}
                  </p>
                  <p className="mt-1 font-mono-tech text-[11px] text-[var(--accent-muted)]">
                    {m.note}
                  </p>
                </div>
              ))}
            </div>
            {project.evaluation.charts.length > 0 && (
              <div className="mt-6 space-y-6">
                {project.evaluation.charts.map((chart) => (
                  <EditorialChart key={chart.id} spec={chart} />
                ))}
              </div>
            )}
          </section>

          {/* 09. RESULTS AND INSIGHTS */}
          <section>
            <CaseSectionHeading num="09" title="Results & Insights" />
            <ul className="space-y-3 text-base leading-relaxed text-[var(--text-primary)]">
              {project.resultsAndInsights.map((item, i) => (
                <li key={i} className="border-l-2 border-[var(--accent-secondary)] pl-4">
                  {item}
                </li>
              ))}
            </ul>
          </section>

          {/* 10. LIMITATIONS AND FUTURE WORK */}
          <section>
            <CaseSectionHeading num="10" title="Limitations & Future Work" />
            <ul className="space-y-2.5 text-base leading-relaxed text-[var(--text-muted)]">
              {project.limitationsAndFutureWork.map((item, i) => (
                <li key={i} className="flex items-start gap-2.5">
                  <span className="font-mono-tech text-xs text-[var(--accent-muted)]">·</span>
                  <span>{item}</span>
                </li>
              ))}
            </ul>
          </section>

          {/* 11. RESOURCES */}
          <section>
            <CaseSectionHeading num="11" title="Resources" />
            <div className="editorial-panel flex flex-wrap items-center gap-6 p-5 font-mono-tech text-xs">
              {project.githubUrl ? (
                <a
                  href={project.githubUrl}
                  target="_blank"
                  rel="noreferrer"
                  className="editorial-link inline-flex items-center gap-1 text-[var(--text-primary)]"
                >
                  <span>GitHub Repository</span>
                  <ArrowUpRight className="h-3.5 w-3.5" />
                </a>
              ) : project.isProprietary ? (
                <span className="inline-flex items-center gap-1.5 text-[var(--text-muted)]">
                  <Lock className="h-3.5 w-3.5" />
                  <span>Source Code &amp; Dataset: Proprietary (All rights reserved)</span>
                </span>
              ) : (
                <span className="text-[var(--text-muted)]">
                  Repository / Notebook links will be added upon release.
                </span>
              )}

              {project.notebookUrl && (
                <a
                  href={project.notebookUrl}
                  target="_blank"
                  rel="noreferrer"
                  className="editorial-link inline-flex items-center gap-1 text-[var(--text-primary)]"
                >
                  <span>Jupyter Notebook</span>
                  <ArrowUpRight className="h-3.5 w-3.5" />
                </a>
              )}
              {project.datasetUrl && (
                <a
                  href={project.datasetUrl}
                  target="_blank"
                  rel="noreferrer"
                  className="editorial-link inline-flex items-center gap-1 text-[var(--text-primary)]"
                >
                  <span>Dataset</span>
                  <ArrowUpRight className="h-3.5 w-3.5" />
                </a>
              )}
              {project.liveUrl && (
                <a
                  href={project.liveUrl}
                  target="_blank"
                  rel="noreferrer"
                  className="editorial-link inline-flex items-center gap-1 text-[var(--text-primary)]"
                >
                  <span>Live Demonstration</span>
                  <ArrowUpRight className="h-3.5 w-3.5" />
                </a>
              )}
            </div>
          </section>
        </div>

        {/* Sticky Technical Sidebar (~32%) */}
        <aside className="space-y-6 lg:sticky lg:top-20 lg:col-span-4">
          <div className="editorial-panel p-5">
            <h3 className="font-mono-tech text-[11px] uppercase tracking-[0.16em] text-[var(--accent-muted)]">
              Technical Dossier
            </h3>
            <dl className="mt-3 divide-y divide-[var(--border-hairline)]">
              {project.sidebarMeta.map((item) => (
                <div key={item.label} className="py-2.5">
                  <dt className="font-mono-tech text-[10px] uppercase tracking-wider text-[var(--text-muted)]">
                    {item.label}
                  </dt>
                  <dd className="mt-0.5 font-mono-tech text-xs text-[var(--text-primary)]">
                    {item.value}
                  </dd>
                </div>
              ))}
            </dl>
          </div>

          {project.sidebarEquation && (
            <div className="editorial-panel p-4">
              <p className="font-mono-tech text-[10px] uppercase tracking-wider text-[var(--accent-muted)]">
                Formulation
              </p>
              <p className="mt-2 font-mono-tech text-xs leading-relaxed text-[var(--text-primary)]">
                {project.sidebarEquation}
              </p>
            </div>
          )}

          <div className="editorial-panel p-4">
            <p className="font-mono-tech text-[10px] uppercase tracking-wider text-[var(--accent-muted)]">
              Libraries &amp; Stack
            </p>
            <div className="mt-2.5 flex flex-wrap gap-1.5">
              {project.technologies.map((tech) => (
                <span
                  key={tech}
                  className="border border-[var(--border-hairline)] bg-[var(--bg-primary)] px-2 py-0.5 font-mono-tech text-[11px] text-[var(--text-primary)]"
                >
                  {tech}
                </span>
              ))}
            </div>
          </div>

          <CodePanel
            filename={project.previewCode.filename}
            language={project.previewCode.language}
            code={project.previewCode.code}
            showLineNumbers={false}
          />
        </aside>
      </div>
    </main>
  );
}
