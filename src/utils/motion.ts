/**
 * Motion tokens & transition presets grounded in Emil Kowalski's design engineering principles:
 * - Custom cubic-bezier curves (never generic `ease` or `ease-in` for UI)
 * - Fast durations (< 300ms for interactive UI; restrained above-the-fold entrance)
 * - Interruptible transitions & GPU-composited properties (`transform`, `opacity`)
 * - Never animate from `scale(0)` — start icon/surface transitions around `0.85–0.96`
 */

export const EASE_OUT = [0.23, 1, 0.32, 1] as const;
export const EASE_IN_OUT = [0.77, 0, 0.175, 1] as const;
export const EASE_DRAWER = [0.32, 0.72, 0, 1] as const;

export const DURATION = {
  press: 0.14,
  fast: 0.16,
  base: 0.22,
  drawer: 0.28,
  entrance: 0.38,
} as const;

export const SPRING_INDICATOR = {
  type: 'spring',
  stiffness: 520,
  damping: 38,
  mass: 0.8,
} as const;

export const ICON_SWAP_VARIANTS = {
  initial: { opacity: 0, scale: 0.85 },
  animate: { opacity: 1, scale: 1 },
  exit: { opacity: 0, scale: 0.85 },
} as const;

export const HERO_ITEM_VARIANTS = {
  hidden: { opacity: 0, y: 10 },
  visible: (delay = 0) => ({
    opacity: 1,
    y: 0,
    transition: {
      duration: DURATION.entrance,
      delay,
      ease: EASE_OUT,
    },
  }),
} as const;
