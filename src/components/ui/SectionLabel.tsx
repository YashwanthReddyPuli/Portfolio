interface SectionLabelProps {
  index: string;
  label?: string;
  className?: string;
}

export function SectionLabel({ index, label, className = '' }: SectionLabelProps) {
  return (
    <div className={`mb-5 flex items-center gap-3 ${className}`}>
      <span
        aria-hidden="true"
        className="h-1.5 w-1.5 bg-[var(--color-accent)]"
      />
      <span className="h-px w-8 bg-[var(--color-border)]" aria-hidden="true" />
      <span className="type-mono-label text-[var(--color-text-muted)]">
        {index}
        {label ? ` — ${label}` : ''}
      </span>
    </div>
  );
}
