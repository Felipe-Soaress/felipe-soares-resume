import { motion } from 'motion/react';
import { useLanguage, type Locale } from '../../context/LanguageContext';
import { cn } from '../../utils/cn';
import { SPRING_INDICATOR } from '../../utils/motion';

const OPTIONS: readonly { locale: Locale; shortLabel: string }[] = [
  { locale: 'pt-BR', shortLabel: 'PT' },
  { locale: 'en-US', shortLabel: 'EN' },
];

export function LanguageSwitcher() {
  const { locale, setLocale, t } = useLanguage();

  return (
    <div
      role="group"
      aria-label={t.a11y.language}
      className="inline-flex items-center rounded-full border border-line-strong bg-[var(--bg-header)] p-0.5 font-mono text-[11px] font-medium backdrop-blur-md"
    >
      {OPTIONS.map((option) => {
        const active = locale === option.locale;
        return (
          <button
            key={option.locale}
            type="button"
            lang={option.locale}
            onClick={() => setLocale(option.locale)}
            aria-pressed={active}
            aria-label={t.a11y.languageNames[option.locale]}
            className={cn(
              'pressable relative z-10 rounded-full px-2.5 py-1 transition-colors',
              active ? 'text-fg' : 'text-fg-muted hover:text-fg',
            )}
          >
            {active ? (
              <motion.span
                layoutId="lang-switcher-pill"
                transition={SPRING_INDICATOR}
                aria-hidden="true"
                className="absolute inset-0 -z-10 rounded-full border border-line-accent bg-elevated-hover"
              />
            ) : null}
            {option.shortLabel}
          </button>
        );
      })}
    </div>
  );
}
