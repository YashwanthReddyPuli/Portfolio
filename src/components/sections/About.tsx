import { motion } from 'framer-motion';
import { Link } from 'react-router-dom';
import { EXPERIENCE } from '../../data/experience';
import { Container } from '../layout/Container';

const REVEAL = {
  initial: { opacity: 0, y: 12 },
  whileInView: { opacity: 1, y: 0 },
  viewport: { once: true, amount: 0.15 },
  transition: { duration: 0.42, ease: [0.22, 1, 0.36, 1] as const },
};

export function About() {
  return (
    <section
      id="about"
      aria-labelledby="about-heading"
      className="py-16 md:py-24 lg:py-[120px]"
    >
      <Container>
        {/* 1. ABOUT */}
        <motion.div
          {...REVEAL}
          className="grid grid-cols-1 gap-8 lg:grid-cols-[minmax(0,38%)_minmax(0,1fr)] lg:gap-x-12"
        >
          <div className="min-w-0">
            <p className="font-[var(--font-mono)] text-[13px] tracking-[0.04em] text-[var(--color-text-muted)]">
              02 / ABOUT
            </p>
            <h2
              id="about-heading"
              className="mt-4 font-[var(--font-display)] text-[clamp(2.5rem,5.8vw,4.75rem)] font-medium leading-[0.98] tracking-[-0.04em] text-[var(--color-text)]"
            >
              About me<span className="text-[var(--color-accent)]">.</span>
            </h2>
            <div className="mt-10 hidden max-w-[320px] lg:block">
              <svg viewBox="0 0 320 126" aria-hidden="true" className="w-full">
                <defs>
                  <pattern id="about-grid" width="10" height="10" patternUnits="userSpaceOnUse">
                    <circle cx="5" cy="5" r=".8" fill="#555" />
                  </pattern>
                </defs>
                <rect width="320" height="126" fill="url(#about-grid)" />
                <g fill="none" stroke="currentColor" strokeWidth="1.4" strokeLinejoin="round">
                  <path opacity=".35" d="M0 100h319M25 110h269M18 93h28V70h13v23h9V58h16v35h12V69h11m97 24V63h12v30h9V49h14v44h7V65h22v28h30"/>
                  <path d="M68 100V87h29V67h14V54h10v13h13V51h6q15-29 30 0h6v16h13V54h10v13h14v20h29v13M108 100V77h94v23M155 27v10M131 100V84h48v16M147 100q8-21 16 0M111 54q5-14 10 0m68 0q5-14 10 0"/>
                  <path strokeDasharray="2 4" d="M102 73h106M113 89h15m54 0h16M139 60h32"/>
                </g>
                <circle cx="239" cy="29" r="10" fill="var(--color-accent)" />
              </svg>
              <p className="mt-3 flex justify-between font-[var(--font-mono)] text-xs text-[var(--color-text-secondary)]">
                Bengaluru, India <span>IST · UTC+5:30</span>
              </p>
            </div>
          </div>

          <div className="min-w-0 max-w-[64ch] space-y-6 text-base leading-[1.7] text-[var(--color-text-secondary)] sm:text-[18px] lg:text-[19px]">
            <p>
              I&apos;m <strong className="font-medium text-[var(--color-text)]">Yashwanth</strong>,
              a Computer Science student specialising in AI and Machine Learning at CHRIST
              University, Bengaluru.
            </p>

            <p>
              Two questions I’ve been working on
              <Link
                to="/work/tapeye"
                className="mt-3 flex items-center justify-between gap-4 border-b border-[var(--color-border)] pb-3 text-[var(--color-text)] transition-colors after:text-[var(--color-accent)] after:content-['↗'] hover:text-[var(--color-accent)]"
              >
                Can you tell if a fruit is good by tapping it?
              </Link>{' '}
              <Link
                to="/work/sentinelcache"
                className="mt-3 flex items-center justify-between gap-4 border-b border-[var(--color-border)] pb-3 text-[var(--color-text)] transition-colors after:text-[var(--color-accent)] after:content-['↗'] hover:text-[var(--color-accent)]"
              >
                When is it safe for an AI system to reuse an answer?
              </Link>
            </p>

            <p>
              Away from my laptop, I&apos;m usually watching anime or films, playing
              badminton, or occasionally attempting to sketch.
            </p>
          </div>
        </motion.div>

        {/* 2. EXPERIENCE */}
        <motion.div {...REVEAL} className="mt-20 md:mt-24">
          <h3 className="font-[var(--font-display)] text-[clamp(1.625rem,2.6vw,2.125rem)] font-medium tracking-[-0.025em] text-[var(--color-text)]">
            Experience
          </h3>

          <div className="mt-6 border-t border-[var(--color-border)]">
            {EXPERIENCE.map((item) => (
              <article
                key={item.id}
                className="grid grid-cols-1 gap-3 border-b border-[var(--color-border)] py-8 lg:grid-cols-[minmax(0,38%)_minmax(0,1fr)] lg:gap-x-12 lg:py-10"
              >
                <p className="font-[var(--font-mono)] text-sm text-[var(--color-text-muted)] lg:pt-1">
                  {item.period}
                </p>

                <div className="min-w-0 max-w-[64ch]">
                  <h4 className="font-[var(--font-display)] text-xl font-medium tracking-[-0.015em] text-[var(--color-text)] sm:text-2xl">
                    {item.role}
                  </h4>
                  <p className="mt-1 text-base text-[var(--color-text-secondary)]">
                    {item.company}
                  </p>

                  <p className="mt-5 text-base leading-[1.68] text-[var(--color-text-secondary)] sm:text-[17px]">
                    {item.description}
                  </p>

                  <ul className="mt-4 list-disc space-y-2 pl-5 text-[15px] leading-[1.65] text-[var(--color-text-secondary)] sm:text-base">
                    {item.contributions.map((point) => (
                      <li key={point}>{point}</li>
                    ))}
                  </ul>

                  <p className="mt-6 text-[13px] text-[var(--color-text-muted)]">
                    {item.technologies.join(' · ')}
                  </p>
                </div>
              </article>
            ))}
          </div>
        </motion.div>

        {/* 3. EDUCATION */}
        <motion.div {...REVEAL} className="mt-20 md:mt-24">
          <h3 className="font-[var(--font-display)] text-[clamp(1.625rem,2.6vw,2.125rem)] font-medium tracking-[-0.025em] text-[var(--color-text)]">
            Education
          </h3>

          <div className="mt-6 border-t border-[var(--color-border)]">
            <article className="grid grid-cols-1 gap-3 border-b border-[var(--color-border)] py-8 lg:grid-cols-[minmax(0,38%)_minmax(0,1fr)] lg:gap-x-12 lg:py-10">
              <p className="font-[var(--font-mono)] text-sm text-[var(--color-text-muted)] lg:pt-1">
                2024 — 2028
              </p>

              <div className="min-w-0 max-w-[64ch]">
                <h4 className="font-[var(--font-display)] text-xl font-medium tracking-[-0.015em] text-[var(--color-text)] sm:text-2xl">
                  CHRIST University, Bengaluru
                </h4>
                <p className="mt-1.5 text-base leading-[1.6] text-[var(--color-text-secondary)] sm:text-[17px]">
                  B.Tech in Computer Science and Engineering
                </p>
                <p className="mt-0.5 text-[15px] text-[var(--color-text-muted)] sm:text-base">
                  Artificial Intelligence and Machine Learning
                </p>
              </div>
            </article>
          </div>
        </motion.div>
      </Container>
    </section>
  );
}
