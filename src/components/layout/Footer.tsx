import { PROFILE } from '../../data/profile';
import { Container } from './Container';

const CURRENT_YEAR = new Date().getFullYear();

export function Footer() {
  return (
    <footer className="no-print border-t border-[var(--color-border)] bg-[var(--color-bg)]">
      <Container className="flex flex-col justify-between gap-2 py-8 sm:flex-row sm:items-center">
        <p className="text-sm text-[var(--color-text-secondary)]">
          {PROFILE.fullName}
        </p>
        <p className="text-[13px] text-[var(--color-text-muted)]">
          {PROFILE.location} · {CURRENT_YEAR}
        </p>
      </Container>
    </footer>
  );
}
