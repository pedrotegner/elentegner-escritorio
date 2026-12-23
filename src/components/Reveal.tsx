import { type ReactNode, useEffect, useRef, useState } from 'react';

interface RevealProps {
  children: ReactNode;
  className?: string;
  delayMs?: number;
  direction?: 'up' | 'none';
}

export function Reveal({
  children,
  className = '',
  delayMs = 0,
  direction = 'up',
}: RevealProps) {
  const ref = useRef<HTMLDivElement | null>(null);
  const [shown, setShown] = useState(false);

  useEffect(() => {
    const node = ref.current;
    if (!node || typeof window === 'undefined') {
      setShown(true);
      return;
    }

    if (
      window.matchMedia('(prefers-reduced-motion: reduce)').matches ||
      !('IntersectionObserver' in window)
    ) {
      setShown(true);
      return;
    }

    // Reveal immediately if already inside or above the viewport (e.g. direct anchor jump)
    const initialRect = node.getBoundingClientRect();
    if (initialRect.top <= window.innerHeight * 0.96) {
      setShown(true);
      return;
    }

    const observer = new IntersectionObserver(
      (entries) => {
        const entry = entries[0];
        if (!entry) {
          return;
        }
        if (entry.isIntersecting || entry.boundingClientRect.top < 0) {
          setShown(true);
          observer.disconnect();
        }
      },
      {
        threshold: 0.06,
        rootMargin: '0px 0px -24px 0px',
      },
    );

    observer.observe(node);

    return () => observer.disconnect();
  }, []);

  const hiddenTransform =
    direction === 'up' ? 'translate-y-3.5 opacity-0' : 'opacity-0';

  return (
    <div
      ref={ref}
      style={{
        transitionDelay: shown ? `${delayMs}ms` : '0ms',
        transitionTimingFunction: 'var(--ease-editorial)',
      }}
      className={`transition-[opacity,transform] duration-[640ms] ${
        shown
          ? 'translate-y-0 opacity-100'
          : `${hiddenTransform} will-change-[opacity,transform]`
      } ${className}`}
    >
      {children}
    </div>
  );
}

interface RevealLineProps {
  className?: string;
  delayMs?: number;
}

export function RevealLine({ className = '', delayMs = 0 }: RevealLineProps) {
  const ref = useRef<HTMLDivElement | null>(null);
  const [shown, setShown] = useState(false);

  useEffect(() => {
    const node = ref.current;
    if (!node || typeof window === 'undefined') {
      setShown(true);
      return;
    }

    if (
      window.matchMedia('(prefers-reduced-motion: reduce)').matches ||
      !('IntersectionObserver' in window)
    ) {
      setShown(true);
      return;
    }

    const initialRect = node.getBoundingClientRect();
    if (initialRect.top <= window.innerHeight * 0.96) {
      setShown(true);
      return;
    }

    const observer = new IntersectionObserver(
      (entries) => {
        const entry = entries[0];
        if (!entry) {
          return;
        }
        if (entry.isIntersecting || entry.boundingClientRect.top < 0) {
          setShown(true);
          observer.disconnect();
        }
      },
      { threshold: 0.05, rootMargin: '0px 0px -16px 0px' },
    );

    observer.observe(node);

    return () => observer.disconnect();
  }, []);

  return (
    <div
      ref={ref}
      aria-hidden="true"
      style={{
        transitionDelay: shown ? `${delayMs}ms` : '0ms',
        transitionTimingFunction: 'var(--ease-editorial)',
      }}
      className={`h-px origin-left transition-transform duration-[680ms] ${
        shown ? 'scale-x-100' : 'scale-x-0 will-change-transform'
      } ${className}`}
    />
  );
}
