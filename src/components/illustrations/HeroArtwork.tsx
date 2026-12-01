import { useLanguage } from '../../context/LanguageContext';
import { PROFILE } from '../../data/profile';

const CORE_STACK = ['React', 'TypeScript', 'Remix', 'Microfrontends', 'Sanity CMS', 'Design Systems'] as const;

export function HeroArtwork() {
  const { locale, t } = useLanguage();
  const formattedCommits = `${PROFILE.commitsCount.toLocaleString(locale)}+`;
  const formattedRepos = `${PROFILE.reposCount}+`;

  return (
    <div className="surface-card rounded-2xl p-2">
      <div className="rounded-[10px] border border-line bg-canvas/70">
        {/* Top metrics strip */}
        <div className="grid grid-cols-2 divide-x divide-line border-b border-line">
          <div className="p-4 sm:p-5">
            <p className="font-display text-2xl font-bold tracking-tight text-fg tabular-nums sm:text-3xl">
              {formattedCommits}
            </p>
            <p className="mt-1 font-mono text-[11px] text-fg-muted">{t.hero.metricsCommitsLabel}</p>
          </div>

          <div className="relative p-4 sm:p-5">
            <span
              aria-hidden="true"
              className="absolute top-4 right-4 inline-flex h-1.5 w-6 rounded-full bg-indigo/80"
            />
            <p className="font-display text-2xl font-bold tracking-tight text-fg tabular-nums sm:text-3xl">
              {formattedRepos}
            </p>
            <p className="mt-1 font-mono text-[11px] text-fg-muted">{t.hero.metricsOrgCaption}</p>
          </div>
        </div>

        {/* Core stack pills */}
        <div className="border-b border-line p-4 sm:p-5">
          <p className="mb-3 font-mono text-[10px] font-medium tracking-[0.12em] uppercase text-fg-muted">
            {t.hero.stackLabel}
          </p>
          <ul className="flex flex-wrap gap-1.5" aria-label={t.hero.stackLabel}>
            {CORE_STACK.map((item) => (
              <li
                key={item}
                className="rounded-full border border-line bg-elevated px-2.5 py-1 font-mono text-[11px] font-medium text-fg-secondary"
              >
                {item}
              </li>
            ))}
          </ul>
        </div>

        {/* Minimalist microfrontend / design system topology diagram */}
        <div className="p-4 sm:p-5">
          <p className="mb-3 font-mono text-[10px] font-medium tracking-[0.12em] uppercase text-fg-muted">
            {t.hero.systemLabel}
          </p>
          <svg
            viewBox="0 0 360 112"
            fill="none"
            aria-hidden="true"
            focusable="false"
            className="h-auto w-full"
          >
            {/* Connectors */}
            <g stroke="var(--border-strong)" strokeWidth="1">
              <path d="M84 56H122" />
              <path d="M122 22V90" />
              <path d="M122 22H144" />
              <path d="M122 56H144" />
              <path d="M122 90H144" />
              <path d="M216 22H238" />
              <path d="M216 56H238" />
              <path d="M216 90H238" />
              <path d="M238 22V90" />
              <path d="M238 56H276" />
            </g>

            {/* Left Host Shell node */}
            <rect
              x="16"
              y="38"
              width="68"
              height="36"
              rx="6"
              fill="var(--bg-elevated)"
              stroke="var(--border-strong)"
            />
            <line x1="24" y1="47" x2="76" y2="47" stroke="var(--border-subtle)" />
            <circle cx="26" cy="43" r="1.5" fill="var(--text-muted)" />
            <circle cx="32" cy="43" r="1.5" fill="var(--text-muted)" />
            <rect x="26" y="54" width="32" height="4" rx="2" fill="var(--text-muted)" opacity="0.55" />
            <rect x="26" y="62" width="22" height="3" rx="1.5" fill="var(--text-muted)" opacity="0.3" />

            {/* Middle 3 Microfrontend / CMS / DS nodes */}
            {[8, 42, 76].map((y, idx) => (
              <g key={y}>
                <rect
                  x="144"
                  y={y}
                  width="72"
                  height="28"
                  rx="6"
                  fill="var(--bg-elevated)"
                  stroke={idx === 1 ? 'var(--border-accent)' : 'var(--border-strong)'}
                />
                <line x1="152" y1={y + 9} x2="208" y2={y + 9} stroke="var(--border-subtle)" />
                <rect
                  x="154"
                  y={y + 15}
                  width={idx === 1 ? 36 : 28}
                  height="4"
                  rx="2"
                  fill={idx === 1 ? 'var(--text-primary)' : 'var(--text-muted)'}
                  opacity={idx === 1 ? 0.85 : 0.45}
                />
                {idx === 1 ? (
                  <circle cx="212" cy={y + 4} r="3.5" fill="var(--accent-indigo)" />
                ) : null}
              </g>
            ))}

            {/* Right Production Edge node */}
            <rect
              x="276"
              y="38"
              width="68"
              height="36"
              rx="6"
              fill="var(--bg-elevated)"
              stroke="var(--border-strong)"
            />
            <line x1="284" y1="47" x2="336" y2="47" stroke="var(--border-subtle)" />
            <circle cx="286" cy="43" r="1.5" fill="var(--status-dot)" />
            <rect x="286" y="54" width="36" height="4" rx="2" fill="var(--text-muted)" opacity="0.55" />
            <rect x="286" y="62" width="24" height="3" rx="1.5" fill="var(--text-muted)" opacity="0.3" />
          </svg>
        </div>
      </div>
    </div>
  );
}
