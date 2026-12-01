import { motion } from 'framer-motion';

interface SectionHeaderProps {
  label: string;
  heading: string;
  description?: string;
}

export function SectionHeader({ label, heading, description }: SectionHeaderProps) {
  return (
    <motion.div
      initial={{ opacity: 0, y: 12 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, amount: 0.3 }}
      transition={{ duration: 0.45, ease: 'easeOut' }}
      className="mb-10 border-b border-[var(--border-hairline)] pb-6"
    >
      <p className="font-mono-tech text-[11px] uppercase tracking-[0.18em] text-[var(--accent-muted)]">
        {label}
      </p>
      <div className="mt-2.5 flex flex-col justify-between gap-4 lg:flex-row lg:items-end">
        <h2 className="font-serif-editorial text-3xl leading-tight text-[var(--text-primary)] sm:text-4xl">
          {heading}
        </h2>
        {description && (
          <p className="max-w-md text-sm leading-relaxed text-[var(--text-muted)]">
            {description}
          </p>
        )}
      </div>
    </motion.div>
  );
}
