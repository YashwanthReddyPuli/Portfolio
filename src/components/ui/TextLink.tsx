import type { AnchorHTMLAttributes, ReactNode } from 'react';

interface TextLinkProps extends AnchorHTMLAttributes<HTMLAnchorElement> {
  children: ReactNode;
  active?: boolean;
  muted?: boolean;
}

export function TextLink({
  children,
  active = false,
  muted = false,
  className = '',
  ...props
}: TextLinkProps) {
  const tone = muted
    ? 'text-[var(--color-text-muted)] hover:text-[var(--color-text)]'
    : 'text-[var(--color-text-secondary)] hover:text-[var(--color-text)]';

  return (
    <a
      data-active={active ? 'true' : undefined}
      className={`ds-underline-link group ${tone} ${className}`}
      {...props}
    >
      {children}
    </a>
  );
}
