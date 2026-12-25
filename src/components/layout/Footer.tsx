import { ArrowUp } from 'lucide-react';
import { PROFILE } from '../../data/profile';
import { Container } from './Container';

export function Footer() {
  function backToTop() {
    document.querySelector<HTMLElement>('#site-header a')?.focus({ preventScroll: true });
    window.scrollTo({ top: 0 });
  }

  return (
    <footer className="no-print border-t border-[var(--color-border)]">
      <Container className="flex items-center justify-between gap-3 py-6 text-sm text-[var(--color-text-secondary)]">
        <div className="flex flex-col gap-1 sm:flex-row sm:gap-6">
          <p>© {new Date().getFullYear()} {PROFILE.shortName}</p>
          <p>{PROFILE.location}</p>
        </div>
        <button type="button" onClick={backToTop}
          className="group inline-flex min-h-11 cursor-pointer items-center gap-2 whitespace-nowrap transition-colors hover:text-[var(--color-text)]">
          Back to top
          <ArrowUp size={16} aria-hidden className="text-[var(--color-accent)] motion-safe:transition-transform motion-safe:group-hover:-translate-y-1" />
        </button>
      </Container>
    </footer>
  );
}
