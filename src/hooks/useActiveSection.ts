import { useEffect, useState } from 'react';

export function useActiveSection<T extends string>(sectionIds: readonly T[]): T | null {
  const [activeId, setActiveId] = useState<T | null>(null);

  useEffect(() => {
    if (typeof window === 'undefined' || typeof IntersectionObserver === 'undefined') {
      return;
    }

    const elements = sectionIds
      .map((id) => document.getElementById(id))
      .filter((el): el is HTMLElement => el !== null);

    if (elements.length === 0) return;

    const visibleMap = new Map<T, number>();

    const observer = new IntersectionObserver(
      (entries) => {
        for (const entry of entries) {
          const id = entry.target.id as T;
          if (entry.isIntersecting) {
            visibleMap.set(id, entry.intersectionRatio);
          } else {
            visibleMap.delete(id);
          }
        }

        if (visibleMap.size === 0) {
          if (window.scrollY < 160) {
            setActiveId(null);
          }
          return;
        }

        // Prefer the earliest visible section in document order with meaningful intersection
        let bestId: T | null = null;
        let bestRatio = -1;
        for (const id of sectionIds) {
          const ratio = visibleMap.get(id);
          if (ratio !== undefined && ratio > bestRatio) {
            bestRatio = ratio;
            bestId = id;
          }
        }
        if (bestId !== null) {
          setActiveId(bestId);
        }
      },
      {
        rootMargin: '-24% 0px -58% 0px',
        threshold: [0, 0.25, 0.5, 0.75, 1],
      },
    );

    elements.forEach((el) => observer.observe(el));

    const handleTopScroll = () => {
      if (window.scrollY < 140) {
        setActiveId(null);
      }
    };

    window.addEventListener('scroll', handleTopScroll, { passive: true });

    return () => {
      observer.disconnect();
      window.removeEventListener('scroll', handleTopScroll);
    };
  }, [sectionIds]);

  return activeId;
}
