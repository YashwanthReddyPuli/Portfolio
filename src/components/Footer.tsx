import { PROFILE } from '../data/profile';

const CURRENT_YEAR = new Date().getFullYear();

export function Footer() {
  return (
    <footer className="no-print border-t border-[var(--border-hairline)] bg-[var(--bg-primary)]">
      <div className="mx-auto flex max-w-6xl flex-col justify-between gap-4 px-5 py-8 sm:flex-row sm:items-center sm:px-8">
        <div>
          <p className="font-mono-tech text-xs uppercase tracking-[0.16em] text-[var(--text-primary)]">
            {PROFILE.fullName}
          </p>
          <p className="mt-1 font-mono-tech text-[11px] text-[var(--text-muted)]">
            {PROFILE.degree} · {PROFILE.university}
          </p>
        </div>
        <div className="font-mono-tech text-[11px] text-[var(--text-muted)]">
          {PROFILE.location} · {CURRENT_YEAR}
        </div>
      </div>
    </footer>
  );
}
