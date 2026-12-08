import { motion } from 'framer-motion';

interface SectionHeaderProps {
  heading: string;
}

export function SectionHeader({ heading }: SectionHeaderProps) {
  return (
    <motion.div
      initial={{ opacity: 0, y: 12 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, amount: 0.3 }}
      transition={{ duration: 0.45, ease: 'easeOut' }}
      className="mb-10 border-b border-[var(--border-hairline)] pb-6"
    >
      <h2 className="font-serif-editorial text-3xl leading-tight text-[var(--text-primary)] sm:text-4xl">
        {heading}
      </h2>
    </motion.div>
  );
}
