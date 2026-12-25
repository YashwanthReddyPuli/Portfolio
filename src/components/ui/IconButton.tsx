import type { ButtonHTMLAttributes, ReactNode } from 'react';

interface IconButtonProps extends ButtonHTMLAttributes<HTMLButtonElement> {
  label: string;
  children: ReactNode;
}

export function IconButton({
  label,
  className = '',
  children,
  ...props
}: IconButtonProps) {
  return (
    <button
      type="button"
      aria-label={label}
      title={label}
      className={`inline-flex h-10 w-10 items-center justify-center rounded-[var(--radius-sm)] border border-transparent text-[var(--color-text-secondary)] transition-[color,background-color,border-color,transform] duration-[var(--duration-micro)] [transition-timing-function:var(--ease-editorial)] hover:border-[var(--color-border)] hover:bg-[var(--color-surface)] hover:text-[var(--color-text)] active:scale-[0.96] ${className}`}
      {...props}
    >
      {children}
    </button>
  );
}
