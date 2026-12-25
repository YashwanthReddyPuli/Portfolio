interface SectionLabelProps {
  index?: string;
  label?: string;
  className?: string;
}

export function SectionLabel({ label, className = '' }: SectionLabelProps) {
  if (!label) return null;
  return (
    <p
      className={`mb-3 text-[13px] font-medium text-[var(--color-text-muted)] ${className}`}
    >
      {label}
    </p>
  );
}
