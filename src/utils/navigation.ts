export function getHeaderOffset(): number {
  if (typeof window === 'undefined') {
    return 76;
  }
  const header = document.querySelector<HTMLElement>('header[data-site-header]');
  if (!header) {
    return 76;
  }
  return Math.round(header.getBoundingClientRect().height);
}

export function scrollToSection(sectionId: string): void {
  if (typeof window === 'undefined') {
    return;
  }

  const reducedMotion = window.matchMedia(
    '(prefers-reduced-motion: reduce)',
  ).matches;
  const behavior: ScrollBehavior = reducedMotion ? 'auto' : 'smooth';

  if (sectionId === 'inicio' || sectionId === '') {
    window.scrollTo({ top: 0, behavior });
    if (window.location.hash) {
      window.history.replaceState(
        null,
        '',
        window.location.pathname + window.location.search,
      );
    }
    return;
  }

  const target = document.getElementById(sectionId);
  if (!target) {
    return;
  }

  // Compensate for the compact sticky header height once scrolled
  const compactHeaderOffset = Math.min(getHeaderOffset(), 74);
  const targetTop =
    target.getBoundingClientRect().top + window.scrollY - compactHeaderOffset;

  window.scrollTo({
    top: Math.max(0, Math.round(targetTop)),
    behavior,
  });

  window.history.replaceState(null, '', `#${sectionId}`);
}
