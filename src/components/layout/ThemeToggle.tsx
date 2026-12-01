import { AnimatePresence, motion } from 'motion/react';
import { Moon, Sun } from 'lucide-react';
import { useLanguage } from '../../context/LanguageContext';
import { useTheme } from '../../context/ThemeContext';
import { DURATION, EASE_OUT, ICON_SWAP_VARIANTS } from '../../utils/motion';
import { IconButton } from '../ui/IconAction';

export function ThemeToggle() {
  const { theme, toggleTheme } = useTheme();
  const { t } = useLanguage();
  const isDark = theme === 'dark';
  const label = isDark ? t.a11y.switchToLight : t.a11y.switchToDark;

  return (
    <IconButton
      size="sm"
      onClick={toggleTheme}
      aria-label={label}
      title={label}
    >
      <AnimatePresence mode="wait" initial={false}>
        {isDark ? (
          <motion.span
            key="sun"
            variants={ICON_SWAP_VARIANTS}
            initial="initial"
            animate="animate"
            exit="exit"
            transition={{ duration: DURATION.fast, ease: EASE_OUT }}
            className="inline-flex"
          >
            <Sun aria-hidden="true" className="h-4 w-4 text-fg" />
          </motion.span>
        ) : (
          <motion.span
            key="moon"
            variants={ICON_SWAP_VARIANTS}
            initial="initial"
            animate="animate"
            exit="exit"
            transition={{ duration: DURATION.fast, ease: EASE_OUT }}
            className="inline-flex"
          >
            <Moon aria-hidden="true" className="h-4 w-4 text-fg" />
          </motion.span>
        )}
      </AnimatePresence>
    </IconButton>
  );
}
