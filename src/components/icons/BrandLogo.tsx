interface BrandLogoProps {
  className?: string;
}

/** Geometric precision "F" monogram in editorial monochrome with a surgical cobalt marker. */
export function BrandLogo({ className = 'h-7 w-7' }: BrandLogoProps) {
  return (
    <svg
      viewBox="0 0 32 32"
      fill="none"
      aria-hidden="true"
      focusable="false"
      className={className}
    >
      <rect
        x="1"
        y="1"
        width="30"
        height="30"
        rx="7"
        fill="var(--bg-elevated)"
        stroke="var(--border-strong)"
        strokeWidth="1.2"
      />
      <path
        d="M11 8.5h11.5v3.4h-7.8v3.3h6.4v3.3h-6.4v5H11V8.5Z"
        fill="var(--text-primary)"
      />
      <rect x="20.2" y="20.3" width="3.2" height="3.2" rx="0.8" fill="var(--accent-indigo)" />
    </svg>
  );
}
