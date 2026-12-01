import { useId } from 'react';

export function ContactBackdrop() {
  const uid = useId();
  const glowGrad = `${uid}-glow`;

  return (
    <svg
      viewBox="0 0 1120 300"
      fill="none"
      aria-hidden="true"
      focusable="false"
      className="pointer-events-none absolute inset-0 h-full w-full"
      preserveAspectRatio="none"
    >
      <defs>
        <radialGradient id={glowGrad} cx="90%" cy="15%" r="55%">
          <stop offset="0%" stopColor="var(--glow-indigo)" />
          <stop offset="65%" stopColor="var(--glow-cyan)" />
          <stop offset="100%" stopColor="transparent" />
        </radialGradient>
      </defs>
      <rect width="1120" height="300" fill={`url(#${glowGrad})`} />
      <path d="M680 310 C770 155 910 40 1140 -10" stroke="var(--border-strong)" strokeWidth="1" />
    </svg>
  );
}
