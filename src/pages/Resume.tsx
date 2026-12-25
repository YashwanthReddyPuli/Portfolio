import { useEffect } from 'react';
import { ArrowLeft, ArrowUpRight, Download, Printer } from 'lucide-react';
import { Link } from 'react-router-dom';
import { Container } from '../components/layout/Container';
import { EDUCATION_TIMELINE } from '../data/education';
import { EXPERIENCE } from '../data/experience';
import { PROFILE } from '../data/profile';
import { PROJECTS } from '../data/projects';
import { SOCIAL } from '../data/social';

const RESUME_SKILLS = [
  {
    category: 'Programming Languages',
    items: 'Python, SQL, C, Java, JavaScript, TypeScript, HTML, CSS',
  },
  {
    category: 'Machine Learning & Data Science',
    items:
      'Scikit-learn, XGBoost, Random Forest, SVM, Pandas, NumPy, EDA, Feature Engineering, Model Evaluation',
  },
  {
    category: 'Deep Learning & AI',
    items: 'TensorFlow, Keras, ANN, LSTM/RNN, MobileNetV2, OpenCV, LIME, Computer Vision, LLMs',
  },
  {
    category: 'Frameworks & Development',
    items: 'FastAPI, Flask, React, Node.js, Express, REST APIs',
  },
  {
    category: 'Databases & Tools',
    items: 'MySQL, MongoDB, PostgreSQL, Qdrant, Docker, Git, Linux, Prometheus, Grafana',
  },
];

const RESUME_PROJECTS = PROJECTS.filter((p) => p.resumeBullets && p.resumeBullets.length > 0);

export function Resume() {
  useEffect(() => {
    window.scrollTo(0, 0);
  }, []);

  return (
    <main id="main-content" className="pb-20 pt-[calc(var(--nav-height)+2rem)]">
      <Container className="max-w-4xl">
        <div className="no-print mb-8 flex flex-wrap items-center justify-between gap-4">
          <Link
            to="/"
            className="ds-underline-link type-mono-label text-[var(--color-text-secondary)] hover:text-[var(--color-text)]"
          >
            <ArrowLeft className="h-3.5 w-3.5" aria-hidden="true" />
            <span>Back to Portfolio</span>
          </Link>
          <div className="flex flex-wrap items-center gap-3">
            <a
              href={SOCIAL.resumePdfPath}
              download={SOCIAL.resumeFileName}
              className="inline-flex min-h-[40px] items-center gap-2 rounded-[var(--radius-sm)] border border-[var(--color-accent)] bg-[var(--color-accent)] px-4 py-2 font-[var(--font-mono)] text-xs text-[#FFFFFF] transition-colors hover:bg-[var(--color-accent-hover)]"
            >
              <Download className="h-3.5 w-3.5" aria-hidden="true" />
              <span>Download PDF</span>
            </a>
            <button
              type="button"
              onClick={() => window.print()}
              className="inline-flex min-h-[40px] items-center gap-2 rounded-[var(--radius-sm)] border border-[var(--color-border)] px-4 py-2 font-[var(--font-mono)] text-xs text-[var(--color-text)] transition-colors hover:border-[var(--color-text)]"
            >
              <Printer className="h-3.5 w-3.5" aria-hidden="true" />
              <span>Print</span>
            </button>
          </div>
        </div>

        <article className="rounded-[var(--radius-lg)] border border-[var(--color-border)] bg-[var(--color-surface)] p-6 sm:p-10">
          <header className="border-b border-[var(--color-border)] pb-6">
            <h1 className="font-[var(--font-display)] text-3xl font-medium tracking-[-0.03em] text-[var(--color-text)] sm:text-4xl">
              {PROFILE.fullName}
            </h1>
            <p className="type-mono-label mt-1.5 text-[var(--color-accent)]">
              Machine Learning Engineering | Computer Vision | Applied AI
            </p>
            <div className="type-mono-label mt-4 flex flex-wrap gap-x-4 gap-y-1 text-[var(--color-text-muted)]">
              <span>{PROFILE.location}</span>
              <span>{SOCIAL.phone}</span>
              <a
                href={`mailto:${SOCIAL.email}`}
                className="ds-underline-link text-[var(--color-text)]"
              >
                {SOCIAL.email}
              </a>
              <a
                href={SOCIAL.linkedin}
                target="_blank"
                rel="noopener noreferrer"
                className="ds-underline-link"
              >
                LinkedIn
              </a>
              <a
                href={SOCIAL.github}
                target="_blank"
                rel="noopener noreferrer"
                className="ds-underline-link"
              >
                GitHub
              </a>
              <Link to="/" className="ds-underline-link">
                Portfolio
              </Link>
            </div>
          </header>

          <section className="mt-6 border-b border-[var(--color-border)] pb-6">
            <h2 className="type-mono-label text-[var(--color-accent)]">
              Professional Summary
            </h2>
            <p className="mt-2.5 text-sm leading-relaxed text-[var(--color-text-secondary)]">
              {PROFILE.resumeSummary}
            </p>
          </section>

          <section className="mt-6 border-b border-[var(--color-border)] pb-6">
            <h2 className="type-mono-label text-[var(--color-accent)]">Education</h2>
            <div className="mt-3 space-y-4">
              {EDUCATION_TIMELINE.map((edu) => (
                <div
                  key={edu.id}
                  className="flex flex-col justify-between gap-1 sm:flex-row"
                >
                  <div>
                    <h3 className="font-[var(--font-display)] text-lg font-medium text-[var(--color-text)]">
                      {edu.institution}
                    </h3>
                    <p className="text-sm text-[var(--color-text-secondary)]">
                      {edu.qualification}
                    </p>
                  </div>
                  <div className="type-mono-label sm:text-right">
                    <p className="text-[var(--color-text-muted)]">{edu.period}</p>
                    <p className="text-[var(--color-accent)]">{edu.metric}</p>
                  </div>
                </div>
              ))}
            </div>
          </section>

          <section className="mt-6 border-b border-[var(--color-border)] pb-6">
            <h2 className="type-mono-label text-[var(--color-accent)]">Experience</h2>
            <div className="mt-3 space-y-4">
              {EXPERIENCE.map((exp) => (
                <div key={exp.id}>
                  <div className="flex flex-col justify-between gap-1 sm:flex-row sm:items-baseline">
                    <h3 className="font-[var(--font-display)] text-lg font-medium text-[var(--color-text)]">
                      {exp.role} — {exp.company}
                    </h3>
                    <span className="type-mono-label text-[var(--color-text-muted)]">
                      {exp.period}
                    </span>
                  </div>
                  <ul className="mt-2 list-disc space-y-1.5 pl-5 text-sm leading-relaxed text-[var(--color-text-secondary)]">
                    {exp.bullets.map((b, i) => (
                      <li key={i}>{b}</li>
                    ))}
                  </ul>
                </div>
              ))}
            </div>
          </section>

          <section className="mt-6 border-b border-[var(--color-border)] pb-6">
            <h2 className="type-mono-label text-[var(--color-accent)]">
              Technical Skills
            </h2>
            <div className="mt-3 space-y-2.5 text-sm">
              {RESUME_SKILLS.map((skill) => (
                <div key={skill.category}>
                  <p className="type-mono-label font-medium text-[var(--color-text)]">
                    {skill.category}:
                  </p>
                  <p className="mt-0.5 text-[var(--color-text-secondary)]">
                    {skill.items}
                  </p>
                </div>
              ))}
            </div>
          </section>

          <section className="mt-6">
            <h2 className="type-mono-label text-[var(--color-accent)]">Projects</h2>
            <div className="mt-3 space-y-6 text-sm">
              {RESUME_PROJECTS.map((proj) => (
                <div key={proj.slug}>
                  <div className="flex flex-wrap items-baseline justify-between gap-2">
                    <h3 className="font-[var(--font-display)] text-lg font-medium text-[var(--color-text)]">
                      {proj.title}
                    </h3>
                    {proj.githubUrl && (
                      <a
                        href={proj.githubUrl}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="ds-underline-link type-mono-label text-[var(--color-accent)]"
                      >
                        <span>GitHub</span>
                        <ArrowUpRight className="h-3 w-3" aria-hidden="true" />
                      </a>
                    )}
                  </div>
                  <p className="type-mono-label mt-0.5 text-[var(--color-accent)]">
                    {proj.technologies.join(', ')}
                  </p>
                  <ul className="mt-2 list-disc space-y-1.5 pl-5 leading-relaxed text-[var(--color-text-secondary)]">
                    {proj.resumeBullets?.map((b, i) => (
                      <li key={i}>{b}</li>
                    ))}
                  </ul>
                </div>
              ))}
            </div>
          </section>
        </article>
      </Container>
    </main>
  );
}
