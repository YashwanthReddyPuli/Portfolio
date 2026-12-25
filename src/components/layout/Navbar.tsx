import { useCallback, useEffect, useState } from 'react';
import { Link, useLocation, useNavigate } from 'react-router-dom';
import { ArrowUpRight, Menu } from 'lucide-react';
import { ACTIVE_NAV_ITEMS } from '../../data/navigation';
import { PROFILE } from '../../data/profile';
import { SOCIAL } from '../../data/social';
import { IconButton } from '../ui/IconButton';
import { TextLink } from '../ui/TextLink';
import { Container } from './Container';
import { MobileMenu } from './MobileMenu';

export function Navbar() {
  const [scrolled, setScrolled] = useState(false);
  const [mobileOpen, setMobileOpen] = useState(false);
  const [activeId, setActiveId] = useState('');
  const location = useLocation();
  const navigate = useNavigate();

  useEffect(() => {
    const onScroll = () => {
      setScrolled(window.scrollY > 16);
    };
    onScroll();
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  useEffect(() => {
    if (location.pathname !== '/') return;

    const sectionIds = ACTIVE_NAV_ITEMS.map((item) => item.id);
    let rafId = 0;

    const updateActiveSection = () => {
      rafId = 0;
      const hero = document.getElementById('top');
      const heroThreshold = hero ? hero.offsetHeight * 0.55 : window.innerHeight * 0.55;

      // Never highlight a section while the hero dominates the viewport
      if (window.scrollY < heroThreshold * 0.65) {
        setActiveId('');
        return;
      }

      const probeY = window.scrollY + window.innerHeight * 0.35;
      let matched = '';

      for (const id of sectionIds) {
        const el = document.getElementById(id);
        if (!el) continue;
        const top = el.offsetTop;
        const bottom = top + el.offsetHeight;
        if (probeY >= top && probeY < bottom) {
          matched = id;
          break;
        }
      }

      // If scrolled near the very bottom, activate the last visible section
      if (
        !matched &&
        window.innerHeight + window.scrollY >= document.documentElement.scrollHeight - 48
      ) {
        matched = sectionIds[sectionIds.length - 1] ?? '';
      }

      setActiveId(matched);
    };

    const scheduleUpdate = () => {
      if (!rafId) {
        rafId = window.requestAnimationFrame(updateActiveSection);
      }
    };

    updateActiveSection();
    window.addEventListener('scroll', scheduleUpdate, { passive: true });
    window.addEventListener('resize', scheduleUpdate, { passive: true });
    return () => {
      if (rafId) window.cancelAnimationFrame(rafId);
      window.removeEventListener('scroll', scheduleUpdate);
      window.removeEventListener('resize', scheduleUpdate);
    };
  }, [location.pathname]);

  const currentActiveId = location.pathname === '/' ? activeId : '';

  const handleNavigate = useCallback(
    (href: string) => {
      setMobileOpen(false);
      if (location.pathname !== '/') {
        navigate(`/${href}`);
        window.setTimeout(() => {
          document.querySelector(href)?.scrollIntoView({ behavior: 'smooth' });
        }, 80);
        return;
      }
      document.querySelector(href)?.scrollIntoView({ behavior: 'smooth' });
    },
    [location.pathname, navigate]
  );

  const handleLogoClick = (e: React.MouseEvent<HTMLAnchorElement>) => {
    setMobileOpen(false);
    if (location.pathname === '/') {
      e.preventDefault();
      window.scrollTo({ top: 0, behavior: 'smooth' });
    }
  };

  return (
    <>
      <header
        className={`no-print fixed inset-x-0 top-0 z-[var(--z-nav)] h-[var(--nav-height)] transition-[background-color,border-color,backdrop-filter] duration-[var(--duration-hover)] [transition-timing-function:var(--ease-editorial)] ${
          scrolled
            ? 'border-b border-[var(--color-border)] bg-[var(--color-nav-scrolled)] backdrop-blur-md'
            : 'border-b border-transparent bg-transparent'
        }`}
      >
        <Container className="flex h-full items-center justify-between gap-4">
          {/* LEFT: Custom Typographic Monogram */}
          <Link
            to="/"
            onClick={handleLogoClick}
            aria-label={`${PROFILE.fullName} — Home`}
            className="shrink-0 font-[var(--font-display)] text-xl font-semibold tracking-[-0.04em] text-[var(--color-text)] transition-opacity duration-[var(--duration-micro)] hover:opacity-80"
          >
            {PROFILE.monogram}
            <span className="text-[var(--color-accent)]">.</span>
          </Link>

          {/* CENTRE: Active Navigation Links */}
          <nav aria-label="Primary navigation" className="hidden md:block">
            <ul className="flex items-center gap-8">
              {ACTIVE_NAV_ITEMS.map((item) => (
                <li key={item.id}>
                  <a
                    href={item.href}
                    data-active={currentActiveId === item.id ? 'true' : undefined}
                    onClick={(e) => {
                      e.preventDefault();
                      handleNavigate(item.href);
                    }}
                    className={`ds-underline-link type-nav ${
                      currentActiveId === item.id
                        ? 'text-[var(--color-text)]'
                        : 'text-[var(--color-text-secondary)] hover:text-[var(--color-text)]'
                    }`}
                  >
                    {item.label}
                  </a>
                </li>
              ))}
            </ul>
          </nav>

          {/* RIGHT: Resume */}
          <div className="flex shrink-0 items-center gap-2 sm:gap-4">
            <TextLink
              href={SOCIAL.resumePdfPath}
              download={SOCIAL.resumeFileName}
              className="type-nav hidden text-[var(--color-text)] md:inline-flex"
            >
              <span>Resume</span>
              <ArrowUpRight
                className="ds-icon-shift-ur h-3.5 w-3.5 text-[var(--color-accent)]"
                strokeWidth={1.8}
                aria-hidden="true"
              />
            </TextLink>

            <div className="md:hidden">
              <IconButton
                label="Open navigation menu"
                aria-expanded={mobileOpen}
                aria-controls="mobile-navigation-drawer"
                onClick={() => setMobileOpen(true)}
              >
                <Menu className="h-5 w-5" strokeWidth={1.6} aria-hidden="true" />
              </IconButton>
            </div>
          </div>
        </Container>
      </header>

      <MobileMenu
        open={mobileOpen}
        activeId={currentActiveId}
        onClose={() => setMobileOpen(false)}
        onNavigate={handleNavigate}
      />
    </>
  );
}
