import { useEffect } from 'react';
import { ArrowLeft, Printer } from 'lucide-react';
import { Link } from 'react-router-dom';
import { CERTIFICATIONS, EDUCATION_TIMELINE } from '../data/education';
import { PROFILE } from '../data/profile';
import { SKILL_GROUPS } from '../data/skills';

export function Resume() {
  useEffect(() => {
    window.scrollTo(0, 0);
  }, []);

  return (
    <main className="mx-auto max-w-4xl px-5 pb-20 pt-10 sm:px-8">
      <div className="no-print mb-8 flex flex-wrap items-center justify-between gap-4">
        <Link
          to="/"
          className="editorial-link inline-flex items-center gap-1.5 font-mono-tech text-xs text-[var(--text-muted)]"
        >
          <ArrowLeft className="h-3.5 w-3.5" />
          <span>Back to Portfolio</span>
        </Link>
        <button
          type="button"
          onClick={() => window.print()}
          className="inline-flex items-center gap-2 border border-[var(--text-primary)] px-4 py-2 font-mono-tech text-xs uppercase tracking-wider text-[var(--text-primary)] transition-colors hover:bg-[var(--text-primary)] hover:text-[var(--bg-primary)]"
        >
          <Printer className="h-3.5 w-3.5" />
          <span>Print / Save PDF</span>
        </button>
      </div>

      <article className="editorial-panel p-6 sm:p-10">
        <header className="border-b border-[var(--border-hairline)] pb-6">
          <h1 className="font-serif-editorial text-3xl text-[var(--text-primary)] sm:text-4xl">
            {PROFILE.fullName}
          </h1>
          <p className="mt-1 font-mono-tech text-xs uppercase tracking-wider text-[var(--accent-muted)]">
            Aspiring AI/ML Engineer | Backend &amp; Full-Stack Development · {PROFILE.degree}
          </p>
          <div className="mt-3 flex flex-wrap gap-x-4 gap-y-1 font-mono-tech text-xs text-[var(--text-muted)]">
            <span>{PROFILE.location}</span>
            <span>{PROFILE.phone}</span>
            <a href={`mailto:${PROFILE.email}`} className="editorial-link text-[var(--text-primary)]">
              {PROFILE.email}
            </a>
            <a href={PROFILE.githubUrl} target="_blank" rel="noreferrer" className="editorial-link">
              GitHub
            </a>
            <a href={PROFILE.linkedinUrl} target="_blank" rel="noreferrer" className="editorial-link">
              LinkedIn
            </a>
          </div>
        </header>

        <section className="mt-6 border-b border-[var(--border-hairline)] pb-6">
          <h2 className="font-mono-tech text-xs uppercase tracking-[0.16em] text-[var(--accent-muted)]">
            Professional Summary
          </h2>
          <p className="mt-2 text-sm leading-relaxed text-[var(--text-primary)]">
            B.Tech CSE (AIML) student specializing in backend systems and applied machine learning.
            Experienced in building AI API gateways, sensor-fusion ML pipelines, and full-stack ERP
            platforms using Python, Node.js, and React. Focused on system design, LLM infrastructure,
            and scalable, data-driven applications.
          </p>
        </section>

        <section className="mt-6 border-b border-[var(--border-hairline)] pb-6">
          <h2 className="font-mono-tech text-xs uppercase tracking-[0.16em] text-[var(--accent-muted)]">
            Education
          </h2>
          <div className="mt-3 space-y-4">
            {EDUCATION_TIMELINE.map((edu) => (
              <div key={edu.id} className="flex flex-col justify-between gap-1 sm:flex-row">
                <div>
                  <h3 className="font-serif-editorial text-lg text-[var(--text-primary)]">
                    {edu.institution}
                  </h3>
                  <p className="text-sm text-[var(--text-primary)]">{edu.qualification}</p>
                  <p className="font-mono-tech text-xs text-[var(--accent-muted)]">{edu.metric}</p>
                </div>
                <div className="font-mono-tech text-xs text-[var(--text-muted)] sm:text-right">
                  <p>{edu.location}</p>
                  <p>{edu.period}</p>
                </div>
              </div>
            ))}
          </div>
        </section>

        <section className="mt-6 border-b border-[var(--border-hairline)] pb-6">
          <h2 className="font-mono-tech text-xs uppercase tracking-[0.16em] text-[var(--accent-muted)]">
            Technical Skills
          </h2>
          <div className="mt-3 space-y-2 text-sm">
            {SKILL_GROUPS.map((g) => (
              <p key={g.id}>
                <span className="font-mono-tech text-xs font-medium text-[var(--text-primary)]">
                  {g.category}:{' '}
                </span>
                <span className="text-[var(--text-muted)]">
                  {g.items.map((item) => item.name).join(', ')}
                </span>
              </p>
            ))}
          </div>
        </section>

        <section className="mt-6 border-b border-[var(--border-hairline)] pb-6">
          <h2 className="font-mono-tech text-xs uppercase tracking-[0.16em] text-[var(--accent-muted)]">
            Selected Projects
          </h2>
          <div className="mt-3 space-y-4 text-sm">
            <div>
              <h3 className="font-serif-editorial text-lg text-[var(--text-primary)]">
                SentinelCache — Complexity-Aware AI API Gateway
              </h3>
              <p className="font-mono-tech text-[11px] text-[var(--accent-muted)]">
                Python, FastAPI, Qdrant, Groq, Prometheus/Grafana
              </p>
              <p className="mt-1 text-[var(--text-muted)]">
                Semantic caching gateway with adaptive Qdrant similarity thresholding and tiered Groq
                routing (~18x cost differential between lightweight and heavyweight tiers).
              </p>
            </div>
            <div>
              <h3 className="font-serif-editorial text-lg text-[var(--text-primary)]">
                TapEye (Proprietary) — Dual-Modal Produce Quality Scanner
              </h3>
              <p className="font-mono-tech text-[11px] text-[var(--accent-muted)]">
                Python, TensorFlow, OpenCV, librosa, ESP32
              </p>
              <p className="mt-1 text-[var(--text-muted)]">
                Sensor-fusion pipeline combining acoustic impact-sensing (MFCCs + SVM/Random Forest)
                and MobileNetV2 visual analysis via late fusion for Good / Borderline / Reject verdicts.
              </p>
            </div>
            <div>
              <h3 className="font-serif-editorial text-lg text-[var(--text-primary)]">
                EduBase — Enterprise Academic Management Portal (ERP)
              </h3>
              <p className="font-mono-tech text-[11px] text-[var(--accent-muted)]">
                React, TypeScript, Node.js, MongoDB, Docker, Jest + Supertest
              </p>
              <p className="mt-1 text-[var(--text-muted)]">
                Full-stack ERP with dual-token JWT auth, MongoDB aggregations, SSE real-time
                analytics, and 100% endpoint integration test coverage.
              </p>
            </div>
            <div>
              <h3 className="font-serif-editorial text-lg text-[var(--text-primary)]">
                RagnirBot — Full-Stack Discord Server Management Bot
              </h3>
              <p className="font-mono-tech text-[11px] text-[var(--accent-muted)]">
                Discord.js v14, Node.js, PostgreSQL
              </p>
              <p className="mt-1 text-[var(--text-muted)]">
                Extended Discord bot with moderation, economy, ticketing, leveling/XP, companion web
                dashboard, and partial-name argument resolution.
              </p>
            </div>
          </div>
        </section>

        <section className="mt-6">
          <h2 className="font-mono-tech text-xs uppercase tracking-[0.16em] text-[var(--accent-muted)]">
            Certifications &amp; Training
          </h2>
          <ul className="mt-3 space-y-1.5 text-sm text-[var(--text-primary)]">
            {CERTIFICATIONS.map((c) => (
              <li key={c.id}>
                {c.title} — <span className="text-[var(--text-muted)]">{c.issuer}</span>{' '}
                <span className="font-mono-tech text-[11px] text-[var(--accent-muted)]">
                  ({c.status})
                </span>
              </li>
            ))}
          </ul>
        </section>
      </article>
    </main>
  );
}
