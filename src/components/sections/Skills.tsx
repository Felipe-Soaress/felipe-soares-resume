import { useRef, useState, type KeyboardEvent } from 'react';
import { motion } from 'motion/react';
import { useLanguage } from '../../context/LanguageContext';
import {
  SKILL_CATEGORIES,
  SOFT_SKILL_IDS,
  skillName,
  type SkillCategoryId,
} from '../../data/skills';
import { cn } from '../../utils/cn';
import { DURATION, EASE_OUT, SPRING_INDICATOR } from '../../utils/motion';
import { SkillIcon } from '../icons/SkillIcons';
import { SectionHeading } from '../ui/SectionHeading';

export function Skills() {
  const { locale, t } = useLanguage();
  const [activeId, setActiveId] = useState<SkillCategoryId>('core');
  const tabRefs = useRef<Array<HTMLButtonElement | null>>([]);

  const activeCategory =
    SKILL_CATEGORIES.find((category) => category.id === activeId) ?? SKILL_CATEGORIES[0];

  const handleTabKeyDown = (index: number) => (event: KeyboardEvent<HTMLButtonElement>) => {
    const count = SKILL_CATEGORIES.length;
    let nextIndex: number | null = null;

    switch (event.key) {
      case 'ArrowRight':
      case 'ArrowDown':
        nextIndex = (index + 1) % count;
        break;
      case 'ArrowLeft':
      case 'ArrowUp':
        nextIndex = (index - 1 + count) % count;
        break;
      case 'Home':
        nextIndex = 0;
        break;
      case 'End':
        nextIndex = count - 1;
        break;
      default:
        return;
    }

    event.preventDefault();
    const nextCategory = SKILL_CATEGORIES[nextIndex];
    setActiveId(nextCategory.id);
    tabRefs.current[nextIndex]?.focus();
  };

  return (
    <section id="skills" aria-labelledby="skills-heading" className="border-t border-line py-16 sm:py-20">
      <div className="container-page">
        <div className="grid gap-8 lg:grid-cols-12 lg:items-start lg:gap-10">
          <div className="lg:col-span-4">
            <SectionHeading
              id="skills-heading"
              eyebrow={t.skills.eyebrow}
              title={t.skills.title}
              description={t.skills.description}
            />

            <div
              role="tablist"
              aria-label={t.skills.tablistLabel}
              className="mt-6 flex flex-wrap gap-1.5"
            >
              {SKILL_CATEGORIES.map((category, index) => {
                const isSelected = category.id === activeCategory.id;
                return (
                  <button
                    key={category.id}
                    ref={(el) => {
                      tabRefs.current[index] = el;
                    }}
                    id={`skills-tab-${category.id}`}
                    type="button"
                    role="tab"
                    aria-selected={isSelected}
                    aria-controls={`skills-panel-${category.id}`}
                    tabIndex={isSelected ? 0 : -1}
                    onClick={() => setActiveId(category.id)}
                    onKeyDown={handleTabKeyDown(index)}
                    className={cn(
                      'pressable relative z-10 rounded-full border px-3.5 py-1.5 text-xs font-semibold transition-colors',
                      isSelected
                        ? 'border-transparent text-white'
                        : 'border-line bg-elevated text-fg-secondary hover:border-line-accent hover:bg-elevated-hover hover:text-fg',
                    )}
                  >
                    {isSelected ? (
                      <motion.span
                        layoutId="skills-active-tab"
                        transition={SPRING_INDICATOR}
                        aria-hidden="true"
                        className="bg-accent-gradient absolute inset-0 -z-10 rounded-full shadow-sm"
                      />
                    ) : null}
                    {t.skills.categories[category.id]}
                  </button>
                );
              })}
            </div>
          </div>

          {SKILL_CATEGORIES.map((category) => {
            const isSelected = category.id === activeCategory.id;
            return (
              <div
                key={category.id}
                id={`skills-panel-${category.id}`}
                role="tabpanel"
                aria-labelledby={`skills-tab-${category.id}`}
                hidden={!isSelected}
                tabIndex={isSelected ? 0 : -1}
                className="lg:col-span-8"
              >
                <motion.ul
                  key={isSelected ? `active-${category.id}` : `idle-${category.id}`}
                  initial={isSelected ? { opacity: 0.4, y: 4 } : false}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ duration: DURATION.fast, ease: EASE_OUT }}
                  className={cn(
                    'grid gap-2.5',
                    category.id === 'core'
                      ? 'grid-cols-2 sm:grid-cols-3 xl:grid-cols-4'
                      : 'grid-cols-1 sm:grid-cols-2 xl:grid-cols-3',
                  )}
                >
                  {category.skills.map((skill) => {
                    const label = skillName(skill, locale);
                    return (
                      <li
                        key={label}
                        className="surface-card flex items-center gap-3 rounded-xl px-4 py-3.5 hover:border-line-accent"
                      >
                        <SkillIcon id={skill.icon} className="h-5 w-5 shrink-0" />
                        <span className="text-sm font-medium text-fg">{label}</span>
                      </li>
                    );
                  })}
                </motion.ul>
              </div>
            );
          })}
        </div>

        <div className="mt-12 border-t border-line pt-8">
          <h3 className="font-mono text-[11px] font-medium tracking-[0.1em] uppercase text-fg-muted">
            {t.skills.softSkillsTitle}
          </h3>
          <ul className="mt-4 flex flex-wrap gap-2">
            {SOFT_SKILL_IDS.map((id) => (
              <li
                key={id}
                className="rounded-full border border-line bg-elevated px-3.5 py-1.5 text-xs font-medium text-fg-secondary"
              >
                {t.skills.softSkills[id]}
              </li>
            ))}
          </ul>
        </div>
      </div>
    </section>
  );
}
