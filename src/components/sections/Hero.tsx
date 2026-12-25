import { ArrowDownRight, ArrowUpRight } from 'lucide-react';
import { PROFILE } from '../../data/profile';
import { SOCIAL } from '../../data/social';
import { Container } from '../layout/Container';
import { Button } from '../ui/Button';
import { TextLink } from '../ui/TextLink';
import { LatentSpace } from '../visualization/LatentSpace';

export function Hero() {
  const scrollToWork = () => {
    document.querySelector('#projects')?.scrollIntoView({ behavior: 'smooth' });
  };

  return (
    <section
      id="top"
      aria-label="Introduction"
      className="relative flex min-h-[100svh] items-start pb-14 pt-[calc(var(--nav-height)+1rem)] md:pb-20 md:pt-[calc(var(--nav-height)+2rem)] lg:items-center"
    >
      <Container>
        <div className="ds-grid items-center">
          {/* TEXTUAL CONTENT (~50% desktop width) */}
          <div className="col-span-4 min-w-0 md:col-span-8 lg:col-span-6">
            {/* Availability Indicator */}
            <div className="animate-hero-enter mb-5 inline-flex items-center gap-2.5 md:mb-7">
              <span
                aria-hidden="true"
                className="h-1.5 w-1.5 rounded-full bg-[var(--color-accent)]"
              />
              <span className="type-mono-label text-[var(--color-text-secondary)]">
                {PROFILE.availability}
              </span>
            </div>

            {/* Oversized Display Heading */}
            <h1 className="type-hero animate-hero-enter animate-hero-delay-1">
              {PROFILE.firstName}
              <br />
              {PROFILE.lastName}
              <span className="text-[var(--color-accent)]">.</span>
            </h1>

            {/* Designation — improved contrast */}
            <p className="animate-hero-enter animate-hero-delay-2 mt-5 font-[var(--font-mono)] text-sm text-[var(--color-text-secondary)] md:mt-7 md:text-[0.9375rem]">
              {PROFILE.designation}
            </p>

            {/* Core Positioning Description */}
            <p className="type-body animate-hero-enter animate-hero-delay-2 mt-3 max-w-[34rem] md:mt-4">
              {PROFILE.heroDescription}
            </p>

            {/* Supporting Academic Line */}
            <div className="animate-hero-enter animate-hero-delay-3 mt-5 flex flex-col gap-0.5 font-[var(--font-mono)] text-xs text-[var(--color-text-muted)] sm:flex-row sm:items-center sm:gap-3 md:mt-6 md:text-[0.8125rem]">
              <span>{PROFILE.degreeShort}</span>
              <span className="hidden text-[var(--color-border)] sm:inline" aria-hidden="true">
                /
              </span>
              <span>{PROFILE.university}</span>
            </div>

            {/* Primary & Secondary CTAs */}
            <div className="animate-hero-enter animate-hero-delay-3 mt-7 flex flex-wrap items-center gap-4 md:mt-9">
              <Button variant="primary" onClick={scrollToWork}>
                <span>Explore work</span>
                <ArrowDownRight
                  className="ds-icon-shift-dr h-4 w-4"
                  strokeWidth={1.75}
                  aria-hidden="true"
                />
              </Button>

              <Button
                variant="secondary"
                href={SOCIAL.resumePdfPath}
                download={SOCIAL.resumeFileName}
              >
                <span>Resume</span>
                <ArrowUpRight
                  className="ds-icon-shift-ur h-4 w-4 text-[var(--color-accent)]"
                  strokeWidth={1.75}
                  aria-hidden="true"
                />
              </Button>
            </div>

            {/* Social Links (Desktop position, aligned with content width) */}
            <div className="animate-hero-enter animate-hero-delay-4 mt-10 hidden max-w-[34rem] flex-wrap items-center gap-x-7 gap-y-3 border-t border-[var(--color-border)] pt-6 font-[var(--font-mono)] text-[0.8125rem] lg:flex">
              <TextLink
                href={SOCIAL.github}
                target="_blank"
                rel="noopener noreferrer"
              >
                <span>GitHub</span>
                <ArrowUpRight
                  className="ds-icon-shift-ur h-3.5 w-3.5"
                  strokeWidth={1.6}
                  aria-hidden="true"
                />
              </TextLink>

              <TextLink
                href={SOCIAL.linkedin}
                target="_blank"
                rel="noopener noreferrer"
              >
                <span>LinkedIn</span>
                <ArrowUpRight
                  className="ds-icon-shift-ur h-3.5 w-3.5"
                  strokeWidth={1.6}
                  aria-hidden="true"
                />
              </TextLink>

              <TextLink href={`mailto:${SOCIAL.email}`} muted>
                <span>Email</span>
                <ArrowUpRight
                  className="ds-icon-shift-ur h-3.5 w-3.5"
                  strokeWidth={1.6}
                  aria-hidden="true"
                />
              </TextLink>
            </div>
          </div>

          {/* INTERACTIVE 3D LATENT SPACE (~50% desktop width, seamless in background) */}
          <div className="col-span-4 mt-6 min-w-0 md:col-span-8 lg:col-span-6 lg:mt-0">
            <LatentSpace />
          </div>

          {/* Social Links (Mobile/Tablet position: below visualization) */}
          <div className="col-span-4 mt-2 flex flex-wrap items-center gap-x-7 gap-y-3 border-t border-[var(--color-border)] pt-5 font-[var(--font-mono)] text-[0.8125rem] md:col-span-8 lg:hidden">
            <TextLink
              href={SOCIAL.github}
              target="_blank"
              rel="noopener noreferrer"
            >
              <span>GitHub</span>
              <ArrowUpRight
                className="ds-icon-shift-ur h-3.5 w-3.5"
                strokeWidth={1.6}
                aria-hidden="true"
              />
            </TextLink>

            <TextLink
              href={SOCIAL.linkedin}
              target="_blank"
              rel="noopener noreferrer"
            >
              <span>LinkedIn</span>
              <ArrowUpRight
                className="ds-icon-shift-ur h-3.5 w-3.5"
                strokeWidth={1.6}
                aria-hidden="true"
              />
            </TextLink>

            <TextLink href={`mailto:${SOCIAL.email}`} muted>
              <span>Email</span>
              <ArrowUpRight
                className="ds-icon-shift-ur h-3.5 w-3.5"
                strokeWidth={1.6}
                aria-hidden="true"
              />
            </TextLink>
          </div>
        </div>
      </Container>
    </section>
  );
}
