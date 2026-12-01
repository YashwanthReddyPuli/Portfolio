import { useEffect } from 'react';
import { ArrowLeft } from 'lucide-react';
import { Link, useParams } from 'react-router-dom';
import { CodePanel } from '../components/CodePanel';
import { RESEARCH_NOTES } from '../data/research';

export function ResearchDetails() {
  const { slug } = useParams<{ slug: string }>();
  const note = RESEARCH_NOTES.find((n) => n.slug === slug);

  useEffect(() => {
    window.scrollTo(0, 0);
  }, [slug]);

  if (!note) {
    return (
      <main className="mx-auto max-w-4xl px-5 py-24 sm:px-8">
        <h1 className="font-serif-editorial text-4xl text-[var(--text-primary)]">
          Research note not found.
        </h1>
        <Link
          to="/#research"
          className="editorial-link mt-6 inline-flex items-center gap-2 font-mono-tech text-xs text-[var(--text-primary)]"
        >
          <ArrowLeft className="h-3.5 w-3.5" />
          <span>Back to Research Notes</span>
        </Link>
      </main>
    );
  }

  return (
    <main className="mx-auto max-w-5xl px-5 pb-24 pt-10 sm:px-8">
      <div className="mb-8">
        <Link
          to="/#research"
          className="editorial-link inline-flex items-center gap-1.5 font-mono-tech text-xs text-[var(--text-muted)]"
        >
          <ArrowLeft className="h-3.5 w-3.5" />
          <span>Back to Research Notes</span>
        </Link>
      </div>

      <header className="border-b border-[var(--border-hairline)] pb-8">
        <div className="flex flex-wrap items-center gap-3 font-mono-tech text-[11px] uppercase tracking-[0.16em]">
          <span className="text-[var(--accent-muted)]">{note.index}</span>
          <span className="text-[var(--border-hairline)]">/</span>
          <span className="text-[var(--text-muted)]">{note.date}</span>
          <span className="text-[var(--border-hairline)]">/</span>
          <span className="text-[var(--text-muted)]">{note.topic}</span>
        </div>
        <h1 className="mt-3 font-serif-editorial text-3xl leading-tight text-[var(--text-primary)] sm:text-4xl">
          {note.title}
        </h1>
        <p className="mt-4 max-w-3xl text-base leading-relaxed text-[var(--text-muted)]">
          {note.abstract}
        </p>
      </header>

      <div className="mt-10 grid grid-cols-1 gap-10 lg:grid-cols-12">
        <div className="space-y-8 lg:col-span-8">
          {note.sections.map((section) => (
            <section key={section.heading} className="space-y-3">
              <h2 className="font-serif-editorial text-2xl text-[var(--text-primary)]">
                {section.heading}
              </h2>
              {section.body.map((p, idx) => (
                <p key={idx} className="text-base leading-relaxed text-[var(--text-primary)]">
                  {p}
                </p>
              ))}
            </section>
          ))}
        </div>

        <aside className="space-y-5 lg:col-span-4">
          {note.equation && (
            <div className="editorial-panel p-4">
              <p className="font-mono-tech text-[10px] uppercase tracking-wider text-[var(--accent-muted)]">
                Expression
              </p>
              <p className="mt-2 font-mono-tech text-xs text-[var(--text-primary)]">
                {note.equation}
              </p>
            </div>
          )}

          {note.codeSnippet && (
            <CodePanel
              filename={note.codeSnippet.filename}
              code={note.codeSnippet.code}
              language="python"
            />
          )}
        </aside>
      </div>
    </main>
  );
}
