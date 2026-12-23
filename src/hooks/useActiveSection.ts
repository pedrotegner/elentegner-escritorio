import { useCallback, useEffect, useRef, useState } from 'react';
import { getHeaderOffset, scrollToSection } from '../utils/navigation';

export function useActiveSection(sectionIds: string[]) {
  const [activeId, setActiveId] = useState<string>('');
  const lockedTargetRef = useRef<{ id: string; until: number } | null>(null);

  const navigateTo = useCallback((sectionId: string) => {
    const normalizedId = sectionId === 'inicio' ? '' : sectionId;
    setActiveId(normalizedId);
    lockedTargetRef.current = {
      id: normalizedId,
      until: performance.now() + 900,
    };
    scrollToSection(sectionId);
  }, []);

  useEffect(() => {
    if (typeof window === 'undefined' || sectionIds.length === 0) {
      return;
    }

    let frameId = 0;

    const releaseLock = () => {
      lockedTargetRef.current = null;
    };

    const computeActiveSection = () => {
      frameId = 0;

      const lock = lockedTargetRef.current;
      if (lock && performance.now() < lock.until) {
        return;
      }
      if (lock) {
        lockedTargetRef.current = null;
      }

      const scrollY = window.scrollY;
      const viewportHeight = window.innerHeight;
      const docHeight = document.documentElement.scrollHeight;

      if (scrollY < 120) {
        setActiveId((prev) => (prev === '' ? prev : ''));
        return;
      }

      // If at the bottom of the page, activate the final section reliably
      if (scrollY + viewportHeight >= docHeight - 28) {
        const lastId = sectionIds[sectionIds.length - 1];
        setActiveId((prev) => (prev === lastId ? prev : lastId));
        return;
      }

      const headerOffset = getHeaderOffset();
      const anchorLine = headerOffset + Math.min(viewportHeight * 0.28, 220);

      let currentActive = '';
      for (const id of sectionIds) {
        const el = document.getElementById(id);
        if (!el) {
          continue;
        }
        const rect = el.getBoundingClientRect();
        if (rect.top <= anchorLine) {
          currentActive = id;
        } else {
          break;
        }
      }

      setActiveId((prev) => (prev === currentActive ? prev : currentActive));
    };

    const scheduleCompute = () => {
      if (!frameId) {
        frameId = window.requestAnimationFrame(computeActiveSection);
      }
    };

    computeActiveSection();
    window.addEventListener('scroll', scheduleCompute, { passive: true });
    window.addEventListener('resize', scheduleCompute, { passive: true });
    window.addEventListener('wheel', releaseLock, { passive: true });
    window.addEventListener('touchstart', releaseLock, { passive: true });

    return () => {
      if (frameId) {
        window.cancelAnimationFrame(frameId);
      }
      window.removeEventListener('scroll', scheduleCompute);
      window.removeEventListener('resize', scheduleCompute);
      window.removeEventListener('wheel', releaseLock);
      window.removeEventListener('touchstart', releaseLock);
    };
  }, [sectionIds]);

  return { activeSection: activeId, navigateTo };
}
