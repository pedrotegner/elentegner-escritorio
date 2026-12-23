import { useEffect, useState } from 'react';

export function useElementVisible(elementId: string): boolean {
  const [isVisible, setIsVisible] = useState(false);

  useEffect(() => {
    if (typeof window === 'undefined' || !('IntersectionObserver' in window)) {
      return;
    }

    const target = document.getElementById(elementId);
    if (!target) {
      return;
    }

    const observer = new IntersectionObserver(
      (entries) => {
        if (entries[0]) {
          setIsVisible(entries[0].isIntersecting);
        }
      },
      { threshold: 0.12 },
    );

    observer.observe(target);

    return () => observer.disconnect();
  }, [elementId]);

  return isVisible;
}
