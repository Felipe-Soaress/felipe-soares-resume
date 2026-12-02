import type { MouseEvent } from 'react';
import { ArrowUpRight, BarChart3, Boxes, Layers } from 'lucide-react';
import { useLanguage } from '../../context/LanguageContext';
import type { ProjectIconId, ProjectItem } from '../../data/projects';
import { isSafeExternalUrl, resolveAssetUrl } from '../../utils/assets';
import { ProjectPlaceholder } from '../ui/ProjectPlaceholder';
import { TagList } from '../ui/TagList';

function ProjectBadgeIcon({ icon }: { icon: ProjectIconId }) {
  switch (icon) {
    case 'gamepad':
      return <Boxes aria-hidden="true" className="h-4 w-4 text-accent" />;
    case 'chart':
      return <BarChart3 aria-hidden="true" className="h-4 w-4 text-violet" />;
    case 'sparkles':
      return <Layers aria-hidden="true" className="h-4 w-4 text-accent" />;
  }
}

interface ProjectCardProps {
  project: ProjectItem;
  onOpenCaseStudy: (project: ProjectItem, event: MouseEvent<HTMLAnchorElement>) => void;
}

export function ProjectCard({ project, onOpenCaseStudy }: ProjectCardProps) {
  const { t } = useLanguage();
  const copy = t.projects.items[project.id];
  const isPlaceholder = project.url === '#' || !isSafeExternalUrl(project.url);
  const href = isPlaceholder ? '#' : project.url;

  return (
    <article className="gradient-border surface-card group relative flex h-full flex-col overflow-hidden rounded-2xl p-2 focus-within:ring-2 focus-within:ring-[var(--focus-ring)] focus-within:ring-offset-2 focus-within:ring-offset-canvas hover:border-line-accent">
      {/* Concentric inner preview frame: outer 16px - 8px padding = 8px (rounded-lg) */}
      <div className="relative aspect-[16/9] overflow-hidden rounded-lg border border-line bg-subtle">
        {project.image ? (
          <img
            src={resolveAssetUrl(project.image)}
            alt={copy.imageAlt}
            loading="lazy"
            className="h-full w-full object-cover transition-transform duration-200 ease-[var(--ease-out)] group-hover:scale-[1.02]"
          />
        ) : (
          <ProjectPlaceholder variant={project.placeholderVariant} />
        )}

        <span className="absolute top-2.5 left-2.5 inline-flex h-8 w-8 items-center justify-center rounded-md border border-line-strong bg-[var(--bg-header)] backdrop-blur-md">
          <ProjectBadgeIcon icon={project.icon} />
        </span>
      </div>

      <div className="flex flex-1 flex-col px-3.5 pt-4 pb-3">
        <p className="font-mono text-[11px] font-medium tracking-[0.04em] text-fg-muted tabular-nums">
          <span>{copy.caseStudy.period}</span>
          <span aria-hidden="true" className="mx-1.5 text-line-strong">
            ·
          </span>
          <span>{copy.caseStudy.company}</span>
        </p>

        <div className="mt-2 flex items-start justify-between gap-3">
          <h3 className="text-base font-bold tracking-tight text-fg sm:text-[17px]">
            <a
              href={href}
              onClick={isPlaceholder ? (event) => onOpenCaseStudy(project, event) : undefined}
              target={isPlaceholder ? undefined : '_blank'}
              rel={isPlaceholder ? undefined : 'noopener noreferrer'}
              title={isPlaceholder ? t.projects.readCaseStudy : undefined}
              className="after:absolute after:inset-0 after:content-[''] focus-visible:outline-none"
            >
              {copy.title}
              {isPlaceholder ? (
                <span className="sr-only"> ({t.projects.comingSoon})</span>
              ) : (
                <span className="sr-only"> {t.a11y.opensInNewTab}</span>
              )}
            </a>
          </h3>

          <span
            aria-hidden="true"
            className="inline-flex h-8 w-8 shrink-0 items-center justify-center rounded-full border border-line bg-subtle text-fg-secondary transition-all duration-150 ease-[var(--ease-out)] group-hover:border-line-accent group-hover:text-accent"
          >
            <ArrowUpRight className="h-3.5 w-3.5 transition-transform duration-150 ease-[var(--ease-out)] group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
          </span>
        </div>

        <p className="mt-2 flex-1 text-sm leading-relaxed text-fg-secondary">{copy.description}</p>

        <TagList items={project.tags} ariaLabel={t.projects.techLabel} className="mt-4" />
      </div>
    </article>
  );
}
