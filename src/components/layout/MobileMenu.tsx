import { useEffect } from 'react';
import { ArrowUpRight, X } from 'lucide-react';
import { ACTIVE_NAV_ITEMS } from '../../data/navigation';
import { PROFILE } from '../../data/profile';
import { SOCIAL } from '../../data/social';
import { IconButton } from '../ui/IconButton';

interface MobileMenuProps {
  open: boolean;
  activeId: string;
  onClose: () => void;
  onNavigate: (href: string) => void;
}

export function MobileMenu({ open, activeId, onClose, onNavigate }: MobileMenuProps) {
  useEffect(() => {
    if (!open) return;
    const handleKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose();
    };
    document.addEventListener('keydown', handleKey);
    document.body.style.overflow = 'hidden';
    return () => {
      document.removeEventListener('keydown', handleKey);
      document.body.style.overflow = '';
    };
  }, [open, onClose]);

  if (!open) return null;

  return (
    <div
      id="mobile-navigation-drawer"
      role="dialog"
      aria-modal="true"
      aria-label="Mobile navigation"
      className="fixed inset-0 z-[var(--z-mobile-menu)] flex flex-col bg-[var(--color-bg)] md:hidden"
    >
      <div className="ds-container flex h-[var(--nav-height)] items-center justify-between border-b border-[var(--color-border)]">
        <a
          href="#top"
          onClick={(e) => {
            e.preventDefault();
            onClose();
            window.scrollTo({ top: 0, behavior: 'smooth' });
          }}
          className="font-[var(--font-display)] text-xl font-semibold tracking-[-0.04em] text-[var(--color-text)]"
        >
          {PROFILE.monogram}
          <span className="text-[var(--color-accent)]">.</span>
        </a>
        <IconButton label="Close menu" onClick={onClose}>
          <X className="h-5 w-5" strokeWidth={1.6} aria-hidden="true" />
        </IconButton>
      </div>

      <nav aria-label="Mobile primary" className="ds-container flex flex-1 flex-col justify-between py-10">
        <ul className="space-y-6">
          {ACTIVE_NAV_ITEMS.map((item) => {
            const isActive = activeId === item.id;
            return (
              <li key={item.id}>
                <button
                  type="button"
                  onClick={() => onNavigate(item.href)}
                  className={`block w-full text-left font-[var(--font-display)] text-4xl tracking-[-0.03em] transition-colors ${
                    isActive
                      ? 'text-[var(--color-accent)]'
                      : 'text-[var(--color-text)] hover:text-[var(--color-accent)]'
                  }`}
                >
                  {item.label}
                </button>
              </li>
            );
          })}
        </ul>

        <div className="space-y-6 border-t border-[var(--color-border)] pt-6">
          <a
            href={SOCIAL.resumePdfPath}
            download={SOCIAL.resumeFileName}
            onClick={onClose}
            className="group inline-flex min-h-[44px] items-center gap-2 font-[var(--font-mono)] text-sm text-[var(--color-text)] transition-colors hover:text-[var(--color-accent)]"
          >
            <span>Resume</span>
            <ArrowUpRight className="ds-icon-shift-ur h-4 w-4 text-[var(--color-accent)]" aria-hidden="true" />
          </a>

          <div className="flex flex-wrap gap-6 font-[var(--font-mono)] text-xs text-[var(--color-text-muted)]">
            <a href={SOCIAL.github} target="_blank" rel="noopener noreferrer" className="hover:text-[var(--color-text)]">
              GitHub
            </a>
            <a href={SOCIAL.linkedin} target="_blank" rel="noopener noreferrer" className="hover:text-[var(--color-text)]">
              LinkedIn
            </a>
            <a href={`mailto:${SOCIAL.email}`} className="hover:text-[var(--color-text)]">
              {SOCIAL.email}
            </a>
          </div>
        </div>
      </nav>
    </div>
  );
}
