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
          </div>

          <div className="min-w-0 max-w-[64ch] space-y-6 text-base leading-[1.7] text-[var(--color-text-secondary)] sm:text-[18px] lg:text-[19px]">
            <p>
              I&apos;m <strong className="font-medium text-[var(--color-text)]">Yashwanth</strong>,
              a Computer Science student specialising in AI and Machine Learning at CHRIST
              University, Bengaluru.
            </p>

            <p>
              Most of my projects start with a question.{' '}
              <Link
                to="/work/tapeye"
                className="ds-underline-link text-[var(--color-text)] transition-colors duration-[var(--duration-micro)] hover:text-[var(--color-accent)]"
              >
                Can you tell if a fruit is good by tapping it?
              </Link>{' '}
              <Link
                to="/work/sentinelcache"
                className="ds-underline-link text-[var(--color-text)] transition-colors duration-[var(--duration-micro)] hover:text-[var(--color-accent)]"
              >
                When is it safe for an AI system to reuse an answer?
              </Link>
            </p>

            <p>
              I enjoy taking questions like these, building something around them and
              figuring out where it breaks.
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
