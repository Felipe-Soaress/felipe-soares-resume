import { useEffect, useRef } from 'react';
import { createPortal } from 'react-dom';
import { AnimatePresence, motion } from 'motion/react';
import { Building2, Calendar, Lock, X } from 'lucide-react';
import { useLanguage } from '../../context/LanguageContext';
import type { ProjectItem } from '../../data/projects';
import { DURATION, EASE_DRAWER } from '../../utils/motion';
import { BulletList } from '../ui/BulletList';
import { IconButton } from '../ui/IconAction';
import { TagList } from '../ui/TagList';

interface ProjectCaseStudyDrawerProps {
  project: ProjectItem | null;
  onClose: () => void;
}

export function ProjectCaseStudyDrawer({ project, onClose }: ProjectCaseStudyDrawerProps) {
  const { t } = useLanguage();
  const closeButtonRef = useRef<HTMLButtonElement | null>(null);
  const previousFocusRef = useRef<HTMLElement | null>(null);

  useEffect(() => {
    if (!project) return;

    previousFocusRef.current = document.activeElement as HTMLElement | null;
    const previousOverflow = document.body.style.overflow;
    document.body.style.overflow = 'hidden';

    const backgroundLandmarks = Array.from(document.querySelectorAll<HTMLElement>('header, main, footer'));
    const previousInert = backgroundLandmarks.map((el) => el.hasAttribute('inert'));
    backgroundLandmarks.forEach((el) => el.setAttribute('inert', ''));

    closeButtonRef.current?.focus();

    const handleKeyDown = (event: KeyboardEvent) => {
      if (event.key === 'Escape') {
        event.preventDefault();
        onClose();
      }
    };

    document.addEventListener('keydown', handleKeyDown);

    return () => {
      document.body.style.overflow = previousOverflow;
      backgroundLandmarks.forEach((el, index) => {
        if (!previousInert[index]) {
          el.removeAttribute('inert');
        }
      });
      document.removeEventListener('keydown', handleKeyDown);
      previousFocusRef.current?.focus();
    };
  }, [project, onClose]);

  if (typeof document === 'undefined') {
    return null;
  }

  const copy = project ? t.projects.items[project.id] : null;

  return createPortal(
    <AnimatePresence>
      {project && copy ? (
        <div key={project.id} className="fixed inset-0 z-50 flex justify-end">
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: DURATION.base, ease: EASE_DRAWER }}
            className="fixed inset-0 bg-black/60 backdrop-blur-xs"
            aria-hidden="true"
            onClick={onClose}
          />

          <motion.aside
            role="dialog"
            aria-modal="true"
            aria-labelledby="case-study-title"
            initial={{ x: '100%' }}
            animate={{ x: 0 }}
            exit={{ x: '100%' }}
            transition={{ duration: DURATION.drawer, ease: EASE_DRAWER }}
            className="relative z-10 flex h-full w-full max-w-xl flex-col border-l border-line-strong bg-elevated shadow-2xl"
          >
            <div className="flex items-start justify-between gap-4 border-b border-line px-6 py-5 sm:px-7">
              <div className="min-w-0">
                <p className="font-mono text-[11px] font-medium tracking-[0.12em] uppercase text-accent">
                  {t.projects.caseStudyBadge}
                </p>
                <h2 id="case-study-title" className="mt-1.5 text-xl font-bold tracking-tight text-fg sm:text-2xl">
                  {copy.title}
                </h2>
                <div className="mt-2.5 flex flex-wrap items-center gap-x-4 gap-y-1 font-mono text-xs text-fg-muted tabular-nums">
                  <span className="inline-flex items-center gap-1.5">
                    <Building2 aria-hidden="true" className="h-3.5 w-3.5" />
                    <span>{copy.caseStudy.company}</span>
                  </span>
                  <span className="inline-flex items-center gap-1.5">
                    <Calendar aria-hidden="true" className="h-3.5 w-3.5" />
                    <span>{copy.caseStudy.period}</span>
                  </span>
                </div>
              </div>

              <IconButton
                ref={closeButtonRef}
                size="sm"
                onClick={onClose}
                aria-label={t.projects.closeCaseStudy}
                className="shrink-0"
              >
                <X aria-hidden="true" className="h-4 w-4" />
              </IconButton>
            </div>

            <div className="flex-1 space-y-6 overflow-y-auto overscroll-contain px-6 py-6 sm:px-7">
              <section>
                <h3 className="font-mono text-[11px] font-medium tracking-[0.12em] uppercase text-fg-muted">
                  {t.projects.caseStudySections.challenge}
                </h3>
                <p className="mt-2.5 text-sm leading-relaxed text-fg-secondary">{copy.caseStudy.challenge}</p>
              </section>

              <section className="border-t border-line pt-5">
                <h3 className="font-mono text-[11px] font-medium tracking-[0.12em] uppercase text-fg-muted">
                  {t.projects.caseStudySections.architecture}
                </h3>
                <BulletList items={copy.caseStudy.architecture} dotClassName="bg-accent" className="mt-3" />
              </section>

              <section className="border-t border-line pt-5">
                <h3 className="font-mono text-[11px] font-medium tracking-[0.12em] uppercase text-fg-muted">
                  {t.projects.caseStudySections.impact}
                </h3>
                <BulletList items={copy.caseStudy.impact} dotClassName="bg-status" className="mt-3" />
              </section>

              <section className="border-t border-line pt-5">
                <h3 className="font-mono text-[11px] font-medium tracking-[0.12em] uppercase text-fg-muted">
                  {t.projects.caseStudySections.stack}
                </h3>
                <TagList items={project.tags} className="mt-3" />
              </section>

              <div className="flex items-start gap-2.5 rounded-xl border border-line bg-subtle p-3.5 text-xs leading-relaxed text-fg-muted">
                <Lock aria-hidden="true" className="mt-0.5 h-3.5 w-3.5 shrink-0 text-fg-secondary" />
                <p>{t.projects.privateProjectNote}</p>
              </div>
            </div>
          </motion.aside>
        </div>
      ) : null}
    </AnimatePresence>,
    document.body,
  );
}
