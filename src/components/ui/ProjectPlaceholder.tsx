import type { ProjectPlaceholderVariant } from '../../data/projects';

interface ProjectPlaceholderProps {
  variant: ProjectPlaceholderVariant;
}

/**
 * Architectural vector blueprint shown when a project has `image: null`.
 * Designed in editorial monochrome with a single surgical cobalt focal marker.
 */
export function ProjectPlaceholder({ variant }: ProjectPlaceholderProps) {
  return (
    <svg
      viewBox="0 0 480 270"
      fill="none"
      aria-hidden="true"
      focusable="false"
      className="h-full w-full object-cover"
      preserveAspectRatio="xMidYMid slice"
    >
      <rect width="480" height="270" fill="var(--bg-subtle)" />

      {/* Subtle architectural coordinate grid */}
      <g stroke="var(--border-subtle)" strokeWidth="1">
        <path d="M0 54h480M0 108h480M0 162h480M0 216h480" />
        <path d="M96 0v270M192 0v270M288 0v270M384 0v270" />
      </g>

      {variant === 'game-ops' && (
        <g>
          <rect
            x="48"
            y="34"
            width="384"
            height="202"
            rx="10"
            fill="var(--bg-elevated)"
            stroke="var(--border-strong)"
          />
          <line x1="48" y1="62" x2="432" y2="62" stroke="var(--border-subtle)" />
          <circle cx="66" cy="48" r="3" fill="var(--border-strong)" />
          <circle cx="78" cy="48" r="3" fill="var(--border-strong)" />
          <circle cx="90" cy="48" r="3" fill="var(--border-strong)" />
          <rect x="356" y="43" width="60" height="10" rx="5" fill="var(--bg-subtle)" stroke="var(--border-subtle)" />
          <circle cx="366" cy="48" r="2.5" fill="var(--status-dot)" />

          {/* Sidebar */}
          <rect x="64" y="76" width="94" height="144" rx="6" fill="var(--bg-subtle)" stroke="var(--border-subtle)" />
          <rect x="76" y="92" width="52" height="6" rx="3" fill="var(--text-primary)" opacity="0.8" />
          <rect x="76" y="110" width="66" height="5" rx="2.5" fill="var(--text-muted)" opacity="0.45" />
          <rect x="76" y="124" width="48" height="5" rx="2.5" fill="var(--text-muted)" opacity="0.3" />
          <rect x="76" y="138" width="60" height="5" rx="2.5" fill="var(--text-muted)" opacity="0.3" />
          <rect x="76" y="152" width="42" height="5" rx="2.5" fill="var(--text-muted)" opacity="0.3" />

          {/* Main operations panel */}
          <rect x="172" y="76" width="244" height="66" rx="6" fill="var(--bg-subtle)" stroke="var(--border-accent)" />
          <circle cx="188" cy="94" r="3.5" fill="var(--accent-indigo)" />
          <rect x="200" y="90" width="112" height="7" rx="3.5" fill="var(--text-primary)" opacity="0.85" />
          <rect x="184" y="112" width="214" height="6" rx="3" fill="var(--border-strong)" />
          <rect x="184" y="112" width="142" height="6" rx="3" fill="var(--accent-indigo)" opacity="0.75" />

          <rect x="172" y="154" width="116" height="66" rx="6" fill="var(--bg-subtle)" stroke="var(--border-subtle)" />
          <rect x="186" y="170" width="48" height="6" rx="3" fill="var(--text-muted)" opacity="0.6" />
          <rect x="186" y="186" width="84" height="18" rx="4" fill="var(--bg-elevated)" stroke="var(--border-subtle)" />

          <rect x="300" y="154" width="116" height="66" rx="6" fill="var(--bg-subtle)" stroke="var(--border-subtle)" />
          <rect x="314" y="170" width="56" height="6" rx="3" fill="var(--text-muted)" opacity="0.6" />
          <rect x="314" y="186" width="84" height="18" rx="4" fill="var(--bg-elevated)" stroke="var(--border-subtle)" />
        </g>
      )}

      {variant === 'analytics-moderation' && (
        <g>
          <rect
            x="44"
            y="34"
            width="392"
            height="202"
            rx="10"
            fill="var(--bg-elevated)"
            stroke="var(--border-strong)"
          />
          {/* KPI strip */}
          {[60, 184, 308].map((x, idx) => (
            <g key={x}>
              <rect
                x={x}
                y="50"
                width="112"
                height="44"
                rx="6"
                fill="var(--bg-subtle)"
                stroke={idx === 0 ? 'var(--border-accent)' : 'var(--border-subtle)'}
              />
              <rect x={x + 12} y="62" width="40" height="5" rx="2.5" fill="var(--text-muted)" opacity="0.5" />
              <rect
                x={x + 12}
                y="74"
                width={58 - idx * 6}
                height="8"
                rx="4"
                fill={idx === 0 ? 'var(--accent-indigo)' : 'var(--text-primary)'}
                opacity={idx === 0 ? 0.9 : 0.7}
              />
            </g>
          ))}

          {/* Telemetry & moderation throughput chart */}
          <rect x="60" y="108" width="360" height="112" rx="6" fill="var(--bg-subtle)" stroke="var(--border-subtle)" />
          {[32, 48, 40, 66, 54, 74, 62, 82].map((h, i) => (
            <rect
              key={i}
              x={84 + i * 40}
              y={204 - h}
              width="20"
              height={h}
              rx="3"
              fill={i === 7 ? 'var(--accent-indigo)' : 'var(--border-strong)'}
              opacity={i === 7 ? 0.9 : 0.55 + i * 0.05}
            />
          ))}
          <path
            d="M94 168 L134 152 L174 160 L214 134 L254 146 L294 126 L334 138 L374 118"
            stroke="var(--text-primary)"
            strokeWidth="1.75"
            strokeLinecap="round"
            strokeLinejoin="round"
            opacity="0.85"
          />
          <circle cx="374" cy="118" r="4" fill="var(--accent-indigo)" />
        </g>
      )}

      {variant === 'web-game-lab' && (
        <g>
          <rect
            x="48"
            y="34"
            width="384"
            height="202"
            rx="10"
            fill="var(--bg-elevated)"
            stroke="var(--border-strong)"
          />
          {/* Schema / CMS document graph */}
          <rect x="66" y="54" width="126" height="162" rx="6" fill="var(--bg-subtle)" stroke="var(--border-subtle)" />
          <rect x="80" y="70" width="64" height="7" rx="3.5" fill="var(--text-primary)" opacity="0.85" />
          <rect x="80" y="90" width="96" height="24" rx="4" fill="var(--bg-elevated)" stroke="var(--border-accent)" />
          <circle cx="92" cy="102" r="3" fill="var(--accent-indigo)" />
          <rect x="102" y="99" width="56" height="5" rx="2.5" fill="var(--text-primary)" opacity="0.7" />
          <rect x="80" y="124" width="96" height="24" rx="4" fill="var(--bg-elevated)" stroke="var(--border-subtle)" />
          <rect x="92" y="133" width="60" height="5" rx="2.5" fill="var(--text-muted)" opacity="0.55" />
          <rect x="80" y="158" width="96" height="24" rx="4" fill="var(--bg-elevated)" stroke="var(--border-subtle)" />
          <rect x="92" y="167" width="48" height="5" rx="2.5" fill="var(--text-muted)" opacity="0.45" />

          {/* Multi-locale preview canvas */}
          <rect x="208" y="54" width="206" height="162" rx="6" fill="var(--bg-subtle)" stroke="var(--border-subtle)" />
          <rect x="224" y="70" width="42" height="14" rx="7" fill="var(--bg-elevated)" stroke="var(--border-strong)" />
          <rect x="272" y="70" width="42" height="14" rx="7" fill="var(--bg-elevated)" stroke="var(--border-accent)" />
          <rect x="224" y="100" width="154" height="10" rx="4" fill="var(--text-primary)" opacity="0.8" />
          <rect x="224" y="118" width="118" height="6" rx="3" fill="var(--text-muted)" opacity="0.45" />
          <rect x="224" y="140" width="80" height="58" rx="6" fill="var(--bg-elevated)" stroke="var(--border-subtle)" />
          <rect x="314" y="140" width="84" height="58" rx="6" fill="var(--bg-elevated)" stroke="var(--border-subtle)" />
        </g>
      )}
    </svg>
  );
}
