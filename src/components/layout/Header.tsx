import { useCallback, useRef, useState } from 'react';
import { motion } from 'motion/react';
import { Menu, X } from 'lucide-react';
import { useLanguage } from '../../context/LanguageContext';
import { PROFILE } from '../../data/profile';
import { useActiveSection } from '../../hooks/useActiveSection';
import { DICTIONARIES } from '../../i18n';
import { LOCALES, type TranslationDictionary } from '../../i18n/types';
import { cn } from '../../utils/cn';
import { SPRING_INDICATOR } from '../../utils/motion';
import { BrandLogo } from '../icons/BrandLogo';
import { IconButton } from '../ui/IconAction';
import { LanguageSwitcher } from './LanguageSwitcher';
import { MobileMenu, type NavItem } from './MobileMenu';
import { ResumeDownloadLink } from './ResumeDownloadLink';
import { ThemeToggle } from './ThemeToggle';

type NavKey = keyof TranslationDictionary['nav'];
type SectionNavKey = Exclude<NavKey, 'resume'>;

function getLongestNavLabel(key: NavKey): string {
  return LOCALES.reduce((longest, loc) => {
    const candidate = DICTIONARIES[loc].nav[key];
    return candidate.length > longest.length ? candidate : longest;
  }, '');
}

const NAV_SIZERS: Record<NavKey, string> = {
  about: getLongestNavLabel('about'),
  projects: getLongestNavLabel('projects'),
  experience: getLongestNavLabel('experience'),
  skills: getLongestNavLabel('skills'),
  contact: getLongestNavLabel('contact'),
  resume: getLongestNavLabel('resume'),
};

const SECTION_IDS: readonly SectionNavKey[] = ['about', 'projects', 'experience', 'skills', 'contact'];

const NAV_CONFIG: readonly { key: SectionNavKey; href: string }[] = [
  { key: 'about', href: '#about' },
  { key: 'projects', href: '#projects' },
  { key: 'experience', href: '#experience' },
  { key: 'skills', href: '#skills' },
  { key: 'contact', href: '#contact' },
];

export function Header() {
  const { t } = useLanguage();
  const [mobileOpen, setMobileOpen] = useState(false);
  const triggerRef = useRef<HTMLButtonElement | null>(null);
  const activeSection = useActiveSection(SECTION_IDS);

  const closeMenu = useCallback(() => setMobileOpen(false), []);

  const navItems: readonly (NavItem & { key: SectionNavKey; sizer: string })[] = NAV_CONFIG.map(
    ({ key, href }) => ({
      key,
      href,
      label: t.nav[key],
      sizer: NAV_SIZERS[key],
    }),
  );

  return (
    <>
      <header className="sticky top-0 z-40 px-3 pt-3 sm:px-5 sm:pt-4">
        <div className="container-page px-0!">
          <div className="flex h-14 items-center justify-between gap-2 rounded-2xl border border-line bg-[var(--bg-header)] px-3.5 shadow-[var(--card-shadow)] backdrop-blur-md sm:px-4 xl:gap-3">
            <a
              href="#top"
              aria-label={t.a11y.home}
              className="pressable inline-flex shrink-0 items-center gap-2.5 text-sm font-semibold tracking-tight text-fg sm:text-[15px]"
            >
              <BrandLogo className="h-7 w-7" />
              <span className="font-display">{PROFILE.name}</span>
            </a>

            <nav aria-label={t.a11y.primaryNav} className="hidden shrink-0 items-center gap-1 lg:flex">
              {navItems.map((item) => {
                const isActive = activeSection === item.key;
                return (
                  <a
                    key={item.href}
                    href={item.href}
                    data-sizer={item.sizer}
                    aria-current={isActive ? 'location' : undefined}
                    className={cn(
                      'stable-label pressable relative rounded-full px-3 py-1.5 text-[13px] font-medium transition-colors',
                      isActive ? 'text-fg' : 'text-fg-secondary hover:text-fg',
                    )}
                  >
                    {isActive ? (
                      <motion.span
                        layoutId="header-active-nav"
                        transition={SPRING_INDICATOR}
                        aria-hidden="true"
                        className="absolute inset-0 -z-10 rounded-full border border-line bg-elevated-hover"
                      />
                    ) : null}
                    {item.label}
                  </a>
                );
              })}
            </nav>

            <div className="flex shrink-0 items-center gap-1.5 sm:gap-2">
              <LanguageSwitcher />
              <ThemeToggle />
              <ResumeDownloadLink variant="header" sizer={NAV_SIZERS.resume} />

              <IconButton
                ref={triggerRef}
                size="sm"
                onClick={() => setMobileOpen((open) => !open)}
                aria-expanded={mobileOpen}
                aria-controls="mobile-menu"
                aria-label={mobileOpen ? t.a11y.closeMenu : t.a11y.openMenu}
                className="lg:hidden"
              >
                {mobileOpen ? (
                  <X aria-hidden="true" className="h-4 w-4" />
                ) : (
                  <Menu aria-hidden="true" className="h-4 w-4" />
                )}
              </IconButton>
            </div>
          </div>
        </div>
      </header>

      <MobileMenu
        isOpen={mobileOpen}
        onClose={closeMenu}
        triggerRef={triggerRef}
        navItems={navItems}
      />
    </>
  );
}
