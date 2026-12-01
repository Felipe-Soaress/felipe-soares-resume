import { useState } from 'react';
import { AnimatePresence, motion } from 'motion/react';
import { Boxes, Cpu, Globe2, Layers } from 'lucide-react';
import { useLanguage } from '../../context/LanguageContext';
import { PROFILE } from '../../data/profile';
import { cn } from '../../utils/cn';
import { DURATION, EASE_OUT, SPRING_INDICATOR } from '../../utils/motion';

type InspectorModuleId = 'microfrontends' | 'design-system' | 'headless-cms' | 'ai-workflow';

interface InspectorModule {
  id: InspectorModuleId;
  Icon: typeof Boxes;
  label: { 'en-US': string; 'pt-BR': string };
  badge: string;
  lines: { 'en-US': readonly string[]; 'pt-BR': readonly string[] };
}

const MODULES: readonly InspectorModule[] = [
  {
    id: 'microfrontends',
    Icon: Boxes,
    label: { 'en-US': 'Microfrontends', 'pt-BR': 'Microfrontends' },
    badge: 'single-spa · Nx',
    lines: {
      'en-US': [
        'shell.host   → shared auth & RBAC policy layer',
        'mfe.registry → independent team apps & ops tools',
        'monorepo     → Nx / Turborepo workspace builds',
        'scope        → 30+ repositories in production',
      ],
      'pt-BR': [
        'shell.host   → autenticação compartilhada e RBAC',
        'mfe.registry → apps independentes e ferramentas ops',
        'monorepo     → builds em workspace Nx / Turborepo',
        'escala       → 30+ repositórios em produção',
      ],
    },
  },
  {
    id: 'design-system',
    Icon: Layers,
    label: { 'en-US': 'Design Systems', 'pt-BR': 'Design Systems' },
    badge: 'npm · Storybook',
    lines: {
      'en-US': [
        'packages.ui  → versioned npm component libraries',
        'a11y.gate    → WCAG 2.1 AA + keyboard navigation',
        'docs.studio  → Storybook + Changesets releases',
        'styling      → Tailwind CSS + design tokens',
      ],
      'pt-BR': [
        'packages.ui  → bibliotecas npm versionadas',
        'a11y.gate    → WCAG 2.1 AA + navegação por teclado',
        'docs.studio  → Storybook + releases com Changesets',
        'estilos      → Tailwind CSS + design tokens',
      ],
    },
  },
  {
    id: 'headless-cms',
    Icon: Globe2,
    label: { 'en-US': 'Sanity CMS', 'pt-BR': 'Sanity CMS' },
    badge: 'i18n · Geo',
    lines: {
      'en-US': [
        'cms.dataset  → dynamic document types & schemas',
        'locale.edge  → multi-language + geolocation rules',
        'integrations → Greenhouse jobs + game pages',
        'ownership    → sole FE dev for ~80% of platform',
      ],
      'pt-BR': [
        'cms.dataset  → schemas e renderizadores dinâmicos',
        'locale.edge  → multi-idioma + geolocalização',
        'integrações  → vagas Greenhouse + páginas de jogos',
        'liderança    → único dev FE em ~80% da plataforma',
      ],
    },
  },
  {
    id: 'ai-workflow',
    Icon: Cpu,
    label: { 'en-US': 'AI & MCP', 'pt-BR': 'IA e MCP' },
    badge: 'Claude Code',
    lines: {
      'en-US': [
        'mcp.tools    → QA & Producers query live game data',
        'sbom.skill   → Unibom dependency policy classifier',
        'compliance   → automated legal flags → Sanity CMS',
        'velocity     → AI-assisted workflows & code review',
      ],
      'pt-BR': [
        'mcp.tools    → QA e Producers consultam dados live',
        'sbom.skill   → classificador de licenças via Unibom',
        'compliance   → revisão jurídica → publicação Sanity',
        'velocidade   → fluxos assistidos por IA em produção',
      ],
    },
  },
];

export function HeroArtwork() {
  const { locale } = useLanguage();
  const [activeModuleId, setActiveModuleId] = useState<InspectorModuleId>('microfrontends');
  const activeModule = MODULES.find((m) => m.id === activeModuleId) ?? MODULES[0];

  const formattedCommits = `${PROFILE.commitsCount.toLocaleString(locale)}+`;
  const formattedRepos = `${PROFILE.reposCount}+`;

  return (
    <div className="relative pt-4 pb-10 sm:pb-12">
      {/* Floating top-right credentials pill */}
      <div className="mb-3 flex justify-end sm:absolute sm:top-0 sm:right-2 sm:z-20 sm:mb-0">
        <div className="inline-flex items-center gap-2 rounded-full border border-line-accent bg-[var(--bg-header)] px-3.5 py-1.5 font-mono text-[11px] font-medium text-fg shadow-[var(--card-shadow)] backdrop-blur-xl tabular-nums">
          <span className="h-1.5 w-1.5 rounded-full bg-status" aria-hidden="true" />
          <span>
            {formattedCommits} Commits · {formattedRepos} Repos · Fortis Games
          </span>
        </div>
      </div>

      {/* Main frosted glass Architecture Inspector window */}
      <div className="gradient-border surface-card overflow-hidden rounded-2xl">
        {/* Window bar */}
        <div className="flex items-center justify-between gap-2 border-b border-line px-4 py-3">
          <div className="flex items-center gap-2">
            <span className="flex items-center gap-1.5" aria-hidden="true">
              <span className="h-2.5 w-2.5 rounded-full bg-line-strong" />
              <span className="h-2.5 w-2.5 rounded-full bg-line-strong" />
              <span className="h-2.5 w-2.5 rounded-full bg-line-strong" />
            </span>
            <span className="ml-2 font-mono text-[11px] font-medium text-fg">
              Frontend Architecture Inspector
            </span>
          </div>

          <span className="rounded-md border border-line-accent bg-subtle px-2 py-0.5 font-mono text-[10px] font-medium text-accent">
            {activeModule.badge}
          </span>
        </div>

        {/* Interactive split pane */}
        <div className="grid sm:grid-cols-12">
          <div className="border-b border-line p-2.5 sm:col-span-5 sm:border-r sm:border-b-0 sm:p-3">
            <p className="mb-2 px-2 font-mono text-[10px] tracking-[0.1em] uppercase text-fg-muted">
              {locale === 'pt-BR' ? 'Domínios' : 'Core Systems'}
            </p>
            <div className="grid grid-cols-2 gap-1 sm:grid-cols-1">
              {MODULES.map(({ id, Icon, label }) => {
                const isSelected = id === activeModule.id;
                return (
                  <button
                    key={id}
                    type="button"
                    aria-pressed={isSelected}
                    onClick={() => setActiveModuleId(id)}
                    className={cn(
                      'pressable relative z-10 flex items-center gap-2 rounded-lg px-2.5 py-2 text-left text-xs font-medium transition-colors',
                      isSelected ? 'text-fg' : 'text-fg-secondary hover:text-fg',
                    )}
                  >
                    {isSelected ? (
                      <motion.span
                        layoutId="hero-inspector-active"
                        transition={SPRING_INDICATOR}
                        aria-hidden="true"
                        className="absolute inset-0 -z-10 rounded-lg border border-line-accent bg-elevated-hover"
                      />
                    ) : null}
                    <Icon
                      aria-hidden="true"
                      className={cn('h-3.5 w-3.5 shrink-0', isSelected ? 'text-accent' : 'text-fg-muted')}
                    />
                    <span className="truncate">{label[locale]}</span>
                  </button>
                );
              })}
            </div>
          </div>

          <div className="min-h-[168px] p-4 sm:col-span-7 sm:p-4">
            <p className="mb-2.5 font-mono text-[10px] tracking-[0.1em] uppercase text-fg-muted">
              {locale === 'pt-BR' ? 'Arquitetura em Produção' : 'Production Architecture'}
            </p>
            <AnimatePresence mode="wait" initial={false}>
              <motion.ul
                key={`${activeModule.id}-${locale}`}
                initial={{ opacity: 0, y: 4 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -4 }}
                transition={{ duration: DURATION.fast, ease: EASE_OUT }}
                className="space-y-2 font-mono text-[11px] leading-relaxed text-fg-secondary"
              >
                {activeModule.lines[locale].map((line, idx) => (
                  <li key={idx} className="flex items-start gap-2">
                    <span aria-hidden="true" className="mt-1.5 h-1 w-1 shrink-0 rounded-full bg-accent" />
                    <span>{line}</span>
                  </li>
                ))}
              </motion.ul>
            </AnimatePresence>
          </div>
        </div>
      </div>

      {/* Overlapping lower-right Design System & Engineering Craft mini-card (replaces PixiJS preview) */}
      <div className="mt-3 sm:absolute sm:right-3 sm:bottom-0 sm:z-20 sm:mt-0 sm:w-[270px]">
        <div className="surface-card rounded-xl border-line-strong p-3.5 shadow-2xl">
          <div className="flex items-center justify-between gap-2">
            <span className="font-mono text-[10px] font-medium tracking-[0.08em] uppercase text-accent">
              UI Craft & Tokens
            </span>
            <span className="font-mono text-[10px] text-fg-muted tabular-nums">WCAG 2.1 AA</span>
          </div>

          <div className="mt-2.5 grid grid-cols-3 gap-1.5 font-mono text-[10px] tabular-nums">
            <div className="rounded-md border border-line bg-subtle px-2 py-1.5">
              <span className="block text-fg-muted">Stack</span>
              <span className="font-semibold text-fg">React 19</span>
            </div>
            <div className="rounded-md border border-line bg-subtle px-2 py-1.5">
              <span className="block text-fg-muted">Types</span>
              <span className="font-semibold text-fg">Strict TS</span>
            </div>
            <div className="rounded-md border border-line-accent bg-subtle px-2 py-1.5">
              <span className="block text-fg-muted">Motion</span>
              <span className="font-semibold text-accent">160ms</span>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
