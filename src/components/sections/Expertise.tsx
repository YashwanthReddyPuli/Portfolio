import { SKILL_CATEGORIES } from '../../data/skills';
import { Container } from '../layout/Container';

export function Expertise() {
  return (
    <section
      id="expertise"
      aria-labelledby="skills-heading"
      className="py-16 md:py-24 lg:py-[120px]"
    >
      <Container>
        <header className="mb-12 md:mb-16">
          <p className="font-[var(--font-mono)] text-[13px] tracking-[0.04em] text-[var(--color-text-muted)]">
            03 / SKILLS
          </p>
          <h2
            id="skills-heading"
            className="mt-4 font-[var(--font-display)] text-[clamp(2.5rem,5.8vw,4.75rem)] font-medium leading-[0.98] tracking-[-0.04em] text-[var(--color-text)]"
          >
            Technical skills<span className="text-[var(--color-accent)]">.</span>
          </h2>
        </header>

        <div className="border-t border-[var(--color-border)]">
          {SKILL_CATEGORIES.map((category) => (
            <div
              key={category.id}
              className="group grid grid-cols-1 gap-y-4 border-b border-[var(--color-border)] py-6 transition-colors duration-[220ms] hover:border-b-[#3D3D42] md:py-7 lg:grid-cols-[3.5rem_minmax(0,30%)_minmax(0,1fr)] lg:items-baseline lg:gap-x-6 lg:py-8"
            >
              {/* Mobile: number + name on first line; Desktop: separate 5% & 30% columns */}
              <div className="flex items-baseline gap-3 lg:contents">
                <span className="shrink-0 font-[var(--font-mono)] text-xs text-[var(--color-text-muted)] transition-colors duration-[220ms] group-hover:text-[var(--color-accent)] lg:text-[13px]">
                  {category.number}
                </span>
                <h3 className="font-[var(--font-display)] text-[17px] font-medium leading-snug tracking-[-0.015em] text-[var(--color-text)] transition-transform duration-[220ms] [transition-timing-function:var(--ease-editorial)] group-hover:translate-x-1 sm:text-[19px] lg:text-[21px]">
                  {category.name}
                </h3>
              </div>

              <ul
                aria-label={`${category.name} technologies`}
                className="flex flex-wrap gap-x-6 gap-y-2 text-[15px] leading-relaxed text-[#A1A1AA] transition-colors duration-[220ms] group-hover:text-[#E4E4E7] sm:text-base lg:gap-x-7 lg:text-[17px]"
              >
                {category.items.map((item) => (
                  <li key={item}>{item}</li>
                ))}
              </ul>
            </div>
          ))}
        </div>
      </Container>
    </section>
  );
}
