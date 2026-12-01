import { useEffect, useRef, type RefObject } from 'react';
import { AnimatePresence, motion } from 'motion/react';
import { useLanguage } from '../../context/LanguageContext';
import { DURATION, EASE_DRAWER } from '../../utils/motion';
import { ResumeDownloadLink } from './ResumeDownloadLink';

export interface NavItem {
  href: string;
  label: string;
}

interface MobileMenuProps {
  isOpen: boolean;
  onClose: () => void;
  triggerRef: RefObject<HTMLButtonElement | null>;
  navItems: readonly NavItem[];
}

export function MobileMenu({ isOpen, onClose, triggerRef, navItems }: MobileMenuProps) {
  const { t } = useLanguage();
  const firstLinkRef = useRef<HTMLAnchorElement | null>(null);
  const wasOpenRef = useRef(false);
  const skipFocusRestoreRef = useRef(false);

  useEffect(() => {
    if (!isOpen) {
      if (wasOpenRef.current) {
        wasOpenRef.current = false;
        if (!skipFocusRestoreRef.current) {
          triggerRef.current?.focus();
        }
        skipFocusRestoreRef.current = false;
      }
      return;
    }

    wasOpenRef.current = true;
    skipFocusRestoreRef.current = false;
    const previousOverflow = document.body.style.overflow;
    document.body.style.overflow = 'hidden';

    // Make obscured page landmarks inert so keyboard focus and screen readers stay out of background content.
    const backgroundLandmarks = Array.from(document.querySelectorAll<HTMLElement>('main, footer'));
    const previousInert = backgroundLandmarks.map((el) => el.hasAttribute('inert'));
    backgroundLandmarks.forEach((el) => el.setAttribute('inert', ''));

    firstLinkRef.current?.focus();

    const handleKeyDown = (event: KeyboardEvent) => {
      if (event.key === 'Escape') {
        event.preventDefault();
        onClose();
      }
    };

    const desktopMedia = window.matchMedia('(min-width: 1024px)');
    const handleViewportChange = (event: MediaQueryListEvent) => {
      if (event.matches) {
        skipFocusRestoreRef.current = true;
        onClose();
      }
    };

    document.addEventListener('keydown', handleKeyDown);
    desktopMedia.addEventListener?.('change', handleViewportChange);

    return () => {
      document.body.style.overflow = previousOverflow;
      backgroundLandmarks.forEach((el, index) => {
        if (!previousInert[index]) {
          el.removeAttribute('inert');
        }
      });
      document.removeEventListener('keydown', handleKeyDown);
      desktopMedia.removeEventListener?.('change', handleViewportChange);
    };
  }, [isOpen, onClose, triggerRef]);

  const closeWithoutFocusRestore = () => {
    skipFocusRestoreRef.current = true;
    onClose();
  };

  return (
    <AnimatePresence>
      {isOpen ? (
        <div id="mobile-menu" className="lg:hidden">
          <motion.div
            key="mobile-backdrop"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: DURATION.base, ease: EASE_DRAWER }}
            className="fixed inset-x-0 top-[4.5rem] bottom-0 z-30 bg-black/55 backdrop-blur-xs"
            aria-hidden="true"
            onClick={onClose}
          />
          <motion.nav
            key="mobile-drawer"
            aria-label={t.a11y.mobileNav}
            initial={{ opacity: 0, y: -12 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -8 }}
            transition={{ duration: DURATION.drawer, ease: EASE_DRAWER }}
            className="fixed inset-x-3 top-[4.75rem] z-40 max-h-[calc(100dvh-5.5rem)] overflow-y-auto overscroll-contain rounded-2xl border border-line-strong bg-elevated px-5 py-6 shadow-2xl sm:inset-x-5"
          >
            <div className="mx-auto flex max-w-md flex-col gap-4">
              <ResumeDownloadLink ref={firstLinkRef} variant="mobile" onClick={closeWithoutFocusRestore} />

              <ul className="flex flex-col divide-y divide-line">
                {navItems.map((item) => (
                  <li key={item.href}>
                    <a
                      href={item.href}
                      onClick={closeWithoutFocusRestore}
                      className="block py-3 text-base font-medium text-fg-secondary transition-colors hover:text-fg"
                    >
                      {item.label}
                    </a>
                  </li>
                ))}
              </ul>
            </div>
          </motion.nav>
        </div>
      ) : null}
    </AnimatePresence>
  );
}
