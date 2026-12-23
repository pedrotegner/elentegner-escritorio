import { type RefObject, useEffect } from 'react';
import { getHeaderOffset } from '../utils/navigation';

export interface ProgressTargetMap {
  headerRef: RefObject<HTMLElement | null>;
  linkRefs: RefObject<Record<string, HTMLAnchorElement | null>>;
  contactCtaRef: RefObject<HTMLAnchorElement | null>;
  sectionIds: readonly string[];
}

export function useReadingProgress(
  barRef: RefObject<HTMLDivElement | null>,
  targets?: ProgressTargetMap,
): void {
  useEffect(() => {
    if (typeof window === 'undefined') {
      return;
    }

    let frameId = 0;

    const computeDesktopSyncedRatio = (): number | null => {
      if (!targets) {
        return null;
      }

      const headerEl = targets.headerRef.current;
      const linkMap = targets.linkRefs.current;
      if (!headerEl || !linkMap) {
        return null;
      }

      // Only apply menu-synced interpolation on desktop when nav items are visible
      const firstLink = linkMap[targets.sectionIds[0]];
      if (!firstLink || firstLink.offsetParent === null) {
        return null;
      }

      const headerRect = headerEl.getBoundingClientRect();
      if (headerRect.width <= 0) {
        return null;
      }

      const scrollY = window.scrollY;
      const viewportHeight = window.innerHeight;
      const maxScroll = Math.max(
        1,
        document.documentElement.scrollHeight - viewportHeight,
      );
      const headerOffset = getHeaderOffset();
      const anchorLine = headerOffset + Math.min(viewportHeight * 0.28, 220);

      // Build ordered scroll waypoints paired with exact horizontal X ratios on the header
      const waypoints: Array<{ scroll: number; ratio: number }> = [
        { scroll: 0, ratio: 0 },
      ];

      for (const id of targets.sectionIds) {
        const sectionEl = document.getElementById(id);
        if (!sectionEl) {
          continue;
        }

        // Compute the exact scrollY where this section becomes active in useActiveSection
        const sectionDocTop = sectionEl.getBoundingClientRect().top + scrollY;
        const activationScroll = Math.max(
          1,
          Math.min(maxScroll, sectionDocTop - anchorLine),
        );

        const navTargetEl =
          id === 'contato' ? targets.contactCtaRef.current : linkMap[id];
        if (!navTargetEl || navTargetEl.offsetParent === null) {
          continue;
        }

        const targetRect = navTargetEl.getBoundingClientRect();
        const targetCenterX =
          targetRect.left - headerRect.left + targetRect.width / 2;
        const ratio = Math.min(1, Math.max(0, targetCenterX / headerRect.width));

        const prev = waypoints[waypoints.length - 1];
        if (activationScroll > prev.scroll && ratio >= prev.ratio) {
          waypoints.push({ scroll: activationScroll, ratio });
        }
      }

      // Final waypoint at the very bottom of the page reaches full width cleanly
      const last = waypoints[waypoints.length - 1];
      if (maxScroll > last.scroll) {
        waypoints.push({ scroll: maxScroll, ratio: 1 });
      } else {
        last.ratio = 1;
      }

      if (waypoints.length < 2) {
        return null;
      }

      const clampedScroll = Math.min(maxScroll, Math.max(0, scrollY));
      for (let i = 0; i < waypoints.length - 1; i++) {
        const a = waypoints[i];
        const b = waypoints[i + 1];
        if (clampedScroll >= a.scroll && clampedScroll <= b.scroll) {
          const span = Math.max(1, b.scroll - a.scroll);
          const t = (clampedScroll - a.scroll) / span;
          return a.ratio + (b.ratio - a.ratio) * t;
        }
      }

      return clampedScroll >= maxScroll ? 1 : 0;
    };

    const updateProgress = () => {
      frameId = 0;
      const bar = barRef.current;
      if (!bar) {
        return;
      }

      const synced = computeDesktopSyncedRatio();
      let ratio: number;

      if (synced !== null) {
        ratio = synced;
      } else {
        const scrollTop = window.scrollY;
        const docHeight =
          document.documentElement.scrollHeight - window.innerHeight;
        ratio =
          docHeight <= 0 ? 0 : Math.min(1, Math.max(0, scrollTop / docHeight));
      }

      bar.style.transform = `scaleX(${Math.min(1, Math.max(0, ratio))})`;
    };

    const scheduleUpdate = () => {
      if (!frameId) {
        frameId = window.requestAnimationFrame(updateProgress);
      }
    };

    updateProgress();
    window.addEventListener('scroll', scheduleUpdate, { passive: true });
    window.addEventListener('resize', scheduleUpdate, { passive: true });

    if ('fonts' in document) {
      document.fonts.ready.then(scheduleUpdate).catch(() => {});
    }

    return () => {
      if (frameId) {
        window.cancelAnimationFrame(frameId);
      }
      window.removeEventListener('scroll', scheduleUpdate);
      window.removeEventListener('resize', scheduleUpdate);
    };
  }, [barRef, targets]);
}
