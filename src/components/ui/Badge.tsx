import type { ReactNode } from 'react';
import { cn } from '../../utils/cn';

interface BadgeProps {
  children: ReactNode;
  variant?: 'default' | 'accent' | 'status';
  className?: string;
}

const VARIANT_CLASSES: Record<NonNullable<BadgeProps['variant']>, string> = {
  default: 'border-line bg-subtle text-fg-secondary',
  accent: 'border-line-strong bg-elevated text-fg',
  status: 'border-line bg-elevated text-fg-secondary',
};

export function Badge({ children, variant = 'default', className }: BadgeProps) {
  return (
    <span
      className={cn(
        'inline-flex items-center gap-2 rounded-full border px-3 py-1 font-mono text-[11px] font-medium tracking-[0.04em] tabular-nums',
        VARIANT_CLASSES[variant],
        className,
      )}
    >
      {variant === 'status' ? (
        <span className="h-1.5 w-1.5 rounded-full bg-status" aria-hidden="true" />
      ) : null}
      {children}
    </span>
  );
}
