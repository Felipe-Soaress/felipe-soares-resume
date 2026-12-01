import { useId } from 'react';

interface BrandLogoProps {
  className?: string;
}

/** Tactile frosted "F" monogram in oceanic teal and crisp slate. */
export function BrandLogo({ className = 'h-7 w-7' }: BrandLogoProps) {
  const gradId = useId();

  return (
    <svg
      viewBox="0 0 32 32"
      fill="none"
      aria-hidden="true"
      focusable="false"
      className={className}
    >
      <defs>
        <linearGradient id={gradId} x1="4" y1="28" x2="28" y2="4" gradientUnits="userSpaceOnUse">
          <stop offset="0" stopColor="var(--accent-cyan)" />
          <stop offset="1" stopColor="var(--accent-violet)" />
        </linearGradient>
      </defs>
      <rect
        x="1"
        y="1"
        width="30"
        height="30"
        rx="8"
        fill="var(--bg-elevated)"
        stroke="var(--border-accent)"
        strokeWidth="1.2"
      />
      <path
        d="M11 8.5h11.5l-1.4 3.4h-6.6v3.2h5.8l-1.3 3.2h-4.5V24H11V8.5Z"
        fill={`url(#${gradId})`}
      />
    </svg>
  );
}
