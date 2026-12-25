import { PROFILE } from '../../data/profile';
import { Container } from './Container';

const CURRENT_YEAR = new Date().getFullYear();

export function Footer() {
  return (
    <footer className="no-print border-t border-[var(--color-border)] bg-[var(--color-bg)]">
      <Container className="flex flex-col justify-between gap-4 py-10 sm:flex-row sm:items-center">
        <div>
          <p className="font-[var(--font-display)] text-sm font-medium text-[var(--color-text)]">
            {PROFILE.fullName}
          </p>
          <p className="type-mono-label mt-1 text-[var(--color-text-muted)]">
            {PROFILE.degree}, {PROFILE.university}
          </p>
        </div>
        <p className="type-mono-label text-[var(--color-text-muted)]">
          {PROFILE.location}, {CURRENT_YEAR}
        </p>
      </Container>
    </footer>
  );
}
