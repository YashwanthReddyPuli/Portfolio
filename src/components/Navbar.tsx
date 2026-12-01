import { useState } from 'react';
import { Link, useLocation, useNavigate } from 'react-router-dom';
import { Menu, X } from 'lucide-react';
import { PROFILE } from '../data/profile';
import { ThemeToggle } from './ThemeToggle';

const NAV_ITEMS = [
  { label: 'About', hash: '#about' },
  { label: 'Projects', hash: '#projects' },
  { label: 'Expertise', hash: '#expertise' },
  { label: 'Research', hash: '#research' },
  { label: 'Education', hash: '#education' },
  { label: 'Contact', hash: '#contact' },
];

export function Navbar() {
  const [mobileOpen, setMobileOpen] = useState(false);
  const location = useLocation();
  const navigate = useNavigate();

  const handleAnchor = (hash: string) => {
    setMobileOpen(false);
    if (location.pathname !== '/') {
      navigate(`/${hash}`);
      setTimeout(() => {
        const el = document.querySelector(hash);
        el?.scrollIntoView({ behavior: 'smooth' });
      }, 80);
      return;
    }
    const el = document.querySelector(hash);
    el?.scrollIntoView({ behavior: 'smooth' });
  };

  return (
    <header className="no-print sticky top-0 z-40 border-b border-[var(--border-hairline)] bg-[var(--bg-primary)]/95 backdrop-blur-sm">
      <div className="mx-auto flex max-w-6xl items-center justify-between px-5 py-3.5 sm:px-8">
        <Link
          to="/"
          onClick={() => setMobileOpen(false)}
          className="font-mono-tech text-xs font-semibold uppercase tracking-[0.2em] text-[var(--text-primary)] transition-colors hover:text-[var(--accent-muted)]"
        >
          YASHWANTH REDDY
        </Link>

        {/* Desktop Nav */}
        <nav aria-label="Primary Navigation" className="hidden items-center gap-6 md:flex">
          <ul className="flex items-center gap-5 text-xs font-medium text-[var(--text-muted)]">
            {NAV_ITEMS.map((item) => (
              <li key={item.hash}>
                <button
                  type="button"
                  onClick={() => handleAnchor(item.hash)}
                  className="transition-colors hover:text-[var(--text-primary)]"
                >
                  {item.label}
                </button>
              </li>
            ))}
          </ul>

          <span className="h-3.5 w-px bg-[var(--border-hairline)]" aria-hidden="true" />

          <div className="flex items-center gap-4 font-mono-tech text-[11px] uppercase tracking-wider">
            <Link
              to={PROFILE.resumeRoute}
              className="text-[var(--text-primary)] underline decoration-[var(--accent-secondary)] underline-offset-4 transition-colors hover:text-[var(--accent-muted)]"
            >
              Resume
            </Link>
            <a
              href={PROFILE.githubUrl}
              target="_blank"
              rel="noreferrer"
              className="text-[var(--text-muted)] transition-colors hover:text-[var(--text-primary)]"
            >
              GitHub
            </a>
            <ThemeToggle />
          </div>
        </nav>

        {/* Mobile controls */}
        <div className="flex items-center gap-2.5 md:hidden">
          <ThemeToggle />
          <button
            type="button"
            onClick={() => setMobileOpen((prev) => !prev)}
            aria-label={mobileOpen ? 'Close navigation menu' : 'Open navigation menu'}
            aria-expanded={mobileOpen}
            className="border border-[var(--border-hairline)] p-1.5 text-[var(--text-primary)]"
          >
            {mobileOpen ? <X className="h-4 w-4" /> : <Menu className="h-4 w-4" />}
          </button>
        </div>
      </div>

      {/* Mobile Drawer */}
      {mobileOpen && (
        <div className="border-t border-[var(--border-hairline)] bg-[var(--bg-primary)] px-5 py-5 md:hidden">
          <ul className="space-y-3 text-sm">
            {NAV_ITEMS.map((item) => (
              <li key={item.hash}>
                <button
                  type="button"
                  onClick={() => handleAnchor(item.hash)}
                  className="block w-full text-left font-medium text-[var(--text-primary)]"
                >
                  {item.label}
                </button>
              </li>
            ))}
          </ul>
          <div className="mt-4 flex items-center gap-5 border-t border-[var(--border-hairline)] pt-4 font-mono-tech text-xs uppercase tracking-wider">
            <Link
              to={PROFILE.resumeRoute}
              onClick={() => setMobileOpen(false)}
              className="editorial-link text-[var(--text-primary)]"
            >
              Resume
            </Link>
            <a
              href={PROFILE.githubUrl}
              target="_blank"
              rel="noreferrer"
              className="editorial-link text-[var(--text-muted)]"
            >
              GitHub
            </a>
          </div>
        </div>
      )}
    </header>
  );
}
