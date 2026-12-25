import type { AnchorHTMLAttributes, ButtonHTMLAttributes, ReactNode } from 'react';

type ButtonVariant = 'primary' | 'secondary';

interface BaseProps {
  variant?: ButtonVariant;
  children: ReactNode;
  className?: string;
}

const VARIANT_CLASSES: Record<ButtonVariant, string> = {
  primary:
    'border border-[var(--color-text)] bg-[var(--color-text)] text-[var(--color-bg)] hover:border-[var(--color-accent)] hover:bg-[var(--color-accent)] hover:text-[#FFFFFF]',
  secondary:
    'border border-[var(--color-border)] bg-transparent text-[var(--color-text)] hover:border-[var(--color-accent)] hover:text-[var(--color-accent)]',
};

const BASE_CLASSES =
  'group inline-flex min-h-[44px] items-center justify-center gap-2 rounded-[var(--radius-sm)] px-5 py-2.5 text-[0.9375rem] font-medium transition-[background-color,border-color,color,transform] duration-[var(--duration-hover)] [transition-timing-function:var(--ease-editorial)] active:scale-[0.98]';

export type ButtonProps = BaseProps &
  (
    | (ButtonHTMLAttributes<HTMLButtonElement> & { href?: undefined })
    | (AnchorHTMLAttributes<HTMLAnchorElement> & { href: string })
  );

export function Button({
  variant = 'primary',
  className = '',
  children,
  ...props
}: ButtonProps) {
  const classes = `${BASE_CLASSES} ${VARIANT_CLASSES[variant]} ${className}`;

  if ('href' in props && props.href !== undefined) {
    return (
      <a className={classes} {...(props as AnchorHTMLAttributes<HTMLAnchorElement>)}>
        {children}
      </a>
    );
  }

  return (
    <button
      type="button"
      className={classes}
      {...(props as ButtonHTMLAttributes<HTMLButtonElement>)}
    >
      {children}
    </button>
  );
}
