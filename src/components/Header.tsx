import { type MouseEvent, useCallback, useEffect, useMemo, useRef, useState } from 'react';
import { Menu, X } from 'lucide-react';
import { NAV_ITEMS, SITE_INFO, TRACKED_SECTION_IDS } from '../data/siteContent';
import { useReadingProgress } from '../hooks/useReadingProgress';
import { Monogram } from './Monogram';
import { WhatsAppIcon } from './WhatsAppIcon';

interface HeaderProps {
  activeSection: string;
  onNavigate: (sectionId: string) => void;
}

interface IndicatorPosition {
  x: number;
  visible: boolean;
}

export function Header({ activeSection, onNavigate }: HeaderProps) {
  const [menuOpen, setMenuOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const [hoveredSection, setHoveredSection] = useState<string | null>(null);
  const [indicator, setIndicator] = useState<IndicatorPosition>({
    x: 0,
    visible: false,
  });

  const headerRef = useRef<HTMLElement | null>(null);
  const navRef = useRef<HTMLElement | null>(null);
  const linkRefs = useRef<Record<string, HTMLAnchorElement | null>>({});
  const contactCtaRef = useRef<HTMLAnchorElement | null>(null);
  const progressBarRef = useRef<HTMLDivElement | null>(null);

  const progressTargets = useMemo(
    () => ({
      headerRef,
      linkRefs,
      contactCtaRef,
      sectionIds: TRACKED_SECTION_IDS,
    }),
    [],
  );

  useReadingProgress(progressBarRef, progressTargets);

  const focusedNavId = hoveredSection ?? activeSection;
  const isContactActive = activeSection === 'contato';

  const syncIndicator = useCallback(() => {
    const navEl = navRef.current;
    const targetEl = focusedNavId ? linkRefs.current[focusedNavId] : null;

    if (!navEl || !targetEl) {
      setIndicator((prev) => (prev.visible ? { ...prev, visible: false } : prev));
      return;
    }

    const navRect = navEl.getBoundingClientRect();
    const linkRect = targetEl.getBoundingClientRect();
    const centerX = Math.round(linkRect.left - navRect.left + linkRect.width / 2);

    setIndicator((prev) =>
      prev.visible && prev.x === centerX
        ? prev
        : { x: centerX, visible: true },
    );
  }, [focusedNavId]);

  useEffect(() => {
    syncIndicator();
  }, [syncIndicator]);

  useEffect(() => {
    const navEl = navRef.current;
    if (!navEl || typeof window === 'undefined') {
      return;
    }

    const handleResize = () => {
      syncIndicator();
    };

    window.addEventListener('resize', handleResize, { passive: true });
    const observer =
      'ResizeObserver' in window ? new ResizeObserver(handleResize) : null;
    observer?.observe(navEl);

    if ('fonts' in document) {
      document.fonts.ready.then(syncIndicator).catch(() => {});
    }

    return () => {
      window.removeEventListener('resize', handleResize);
      observer?.disconnect();
    };
  }, [syncIndicator]);

  useEffect(() => {
    document.body.style.overflow = menuOpen ? 'hidden' : '';
    return () => {
      document.body.style.overflow = '';
    };
  }, [menuOpen]);

  useEffect(() => {
    const handleScroll = () => {
      setScrolled(window.scrollY > 28);
    };

    const handleResize = () => {
      if (window.innerWidth >= 1024) {
        setMenuOpen(false);
      }
    };

    const handleKeyDown = (event: KeyboardEvent) => {
      if (event.key === 'Escape') {
        setMenuOpen(false);
      }
    };

    handleScroll();
    window.addEventListener('scroll', handleScroll, { passive: true });
    window.addEventListener('resize', handleResize, { passive: true });
    window.addEventListener('keydown', handleKeyDown);

    return () => {
      window.removeEventListener('scroll', handleScroll);
      window.removeEventListener('resize', handleResize);
      window.removeEventListener('keydown', handleKeyDown);
    };
  }, []);

  const handleLinkClick = (
    event: MouseEvent<HTMLAnchorElement>,
    sectionId: string,
  ) => {
    event.preventDefault();
    setMenuOpen(false);
    setHoveredSection(null);
    onNavigate(sectionId);
  };

  return (
    <header
      ref={headerRef}
      data-site-header="true"
      className={`animate-header-settle sticky top-0 z-50 border-b backdrop-blur-md transition-[background-color,border-color,box-shadow] duration-[420ms] [transition-timing-function:var(--ease-editorial)] ${
        scrolled
          ? 'border-gold/25 bg-paper/96 shadow-[0_14px_34px_-22px_rgba(39,39,34,0.2)]'
          : 'border-line/70 bg-paper/86'
      }`}
    >
      <div
        className={`golden-container flex items-center justify-between gap-6 transition-[padding] duration-[420ms] [transition-timing-function:var(--ease-editorial)] ${
          scrolled ? 'py-2.5 md:py-3' : 'py-4 md:py-5'
        }`}
      >
        <a
          href="#inicio"
          aria-label="Tegner Moreira Advocacia, início"
          className="group inline-flex shrink-0 items-center gap-3 sm:gap-3.5"
          onClick={(event) => handleLinkClick(event, 'inicio')}
        >
          <span
            aria-hidden="true"
            className={`relative grid shrink-0 place-items-center border border-gold/60 bg-ivory/75 text-gold-dark transition-[width,height,border-color] duration-[420ms] [transition-timing-function:var(--ease-editorial)] group-hover:border-gold-dark ${
              scrolled
                ? 'h-[36px] w-[36px] sm:h-[38px] sm:w-[38px]'
                : 'h-[39px] w-[39px] sm:h-[42px] sm:w-[42px]'
            }`}
          >
            <span className="pointer-events-none absolute -inset-[4px] scale-95 border border-gold/35 opacity-0 transition-[opacity,transform] duration-300 [transition-timing-function:var(--ease-editorial)] group-hover:scale-100 group-hover:opacity-100" />
            <Monogram className="block h-[60%] w-[60%] transition-transform duration-300 [transition-timing-function:var(--ease-editorial)] group-hover:scale-[1.05]" />
          </span>
          <span className="flex flex-col leading-tight">
            <span className="whitespace-nowrap text-[12px] font-bold tracking-[0.18em] text-ink transition-colors duration-200 group-hover:text-gold-dark sm:text-[13.5px]">
              {SITE_INFO.brandName}
            </span>
            <span className="mt-1 whitespace-nowrap text-[10px] font-medium uppercase tracking-[0.2em] text-gold-dark">
              {SITE_INFO.brandSubtitle}
            </span>
          </span>
        </a>

        <nav
          ref={navRef}
          aria-label="Navegação principal"
          onMouseLeave={() => setHoveredSection(null)}
          className="relative hidden items-center gap-2 lg:flex xl:gap-5"
        >
          {NAV_ITEMS.map((item) => {
            const isActive = activeSection === item.id;
            const isHighlighted = focusedNavId === item.id;
            return (
              <a
                key={item.id}
                ref={(node) => {
                  linkRefs.current[item.id] = node;
                }}
                href={item.href}
                onClick={(event) => handleLinkClick(event, item.id)}
                onMouseEnter={() => setHoveredSection(item.id)}
                onFocus={() => setHoveredSection(item.id)}
                onBlur={() => setHoveredSection(null)}
                aria-current={isActive ? 'location' : undefined}
                className="relative inline-flex items-center whitespace-nowrap px-3.5 py-2.5 text-[14px] transition-colors duration-200"
              >
                <span
                  className={`transition-colors duration-200 ${
                    isHighlighted
                      ? 'font-medium text-ink'
                      : 'text-[#55544d] hover:text-ink'
                  }`}
                >
                  {item.label}
                </span>
              </a>
            );
          })}

          {/* Synchronized gliding gold diamond indicator */}
          <span
            aria-hidden="true"
            style={{
              transform: `translate3d(${indicator.x}px, 0, 0) translateX(-50%) rotate(45deg) scale(${indicator.visible ? 1 : 0.4})`,
              transitionTimingFunction: 'var(--ease-editorial)',
            }}
            className={`pointer-events-none absolute bottom-0.5 left-0 h-[5px] w-[5px] bg-gold-dark transition-[transform,opacity] duration-[420ms] ${
              indicator.visible ? 'opacity-100' : 'opacity-0'
            }`}
          />
        </nav>

        <a
          ref={contactCtaRef}
          href="#contato"
          onClick={(event) => handleLinkClick(event, 'contato')}
          aria-current={isContactActive ? 'location' : undefined}
          className={`btn-curtain hidden min-h-[42px] shrink-0 items-center justify-center gap-2 whitespace-nowrap border border-gold-dark px-4 text-[13px] font-semibold transition-colors duration-300 lg:inline-flex ${
            isContactActive
              ? 'btn-curtain-dark bg-gold-dark text-white'
              : 'btn-curtain-gold bg-transparent text-gold-dark hover:text-white'
          }`}
        >
          <WhatsAppIcon className="h-[14px] w-[14px]" strokeWidth={1.7} />
          <span>Solicitar contato</span>
        </a>

        <button
          type="button"
          aria-label={menuOpen ? 'Fechar menu' : 'Abrir menu'}
          aria-expanded={menuOpen}
          aria-controls="mobile-nav"
          onClick={() => setMenuOpen((prev) => !prev)}
          className="grid h-11 w-11 shrink-0 cursor-pointer place-items-center border border-line bg-ivory/60 text-ink transition-colors duration-200 hover:border-gold-dark hover:text-gold-dark lg:hidden"
        >
          {menuOpen ? (
            <X className="h-5 w-5" strokeWidth={1.5} aria-hidden="true" />
          ) : (
            <Menu className="h-5 w-5" strokeWidth={1.5} aria-hidden="true" />
          )}
        </button>
      </div>

      {/* Synchronized GPU-accelerated reading progress line */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-x-0 bottom-0 h-[1.5px] bg-transparent"
      >
        <div
          ref={progressBarRef}
          style={{ transform: 'scaleX(0)' }}
          className="h-full origin-left bg-gold-dark/70 will-change-transform"
        />
      </div>

      {menuOpen && (
        <>
          <div
            aria-hidden="true"
            onClick={() => setMenuOpen(false)}
            className="fixed inset-0 top-full z-40 h-screen bg-ink/25 backdrop-blur-[1px] lg:hidden"
          />
          <nav
            id="mobile-nav"
            aria-label="Navegação mobile"
            className="animate-modal-reveal absolute inset-x-0 top-full z-50 flex flex-col border-b border-line bg-paper px-5 pb-6 pt-3 shadow-[0_18px_36px_rgba(39,39,34,0.12)] sm:px-8 lg:hidden"
          >
            {NAV_ITEMS.map((item) => {
              const isActive = activeSection === item.id;
              return (
                <a
                  key={item.id}
                  href={item.href}
                  onClick={(event) => handleLinkClick(event, item.id)}
                  aria-current={isActive ? 'location' : undefined}
                  className={`flex items-center justify-between border-b border-line py-3.5 text-[15px] transition-colors ${
                    isActive
                      ? 'font-semibold text-gold-dark'
                      : 'text-[#4f4e47] hover:text-gold-dark'
                  }`}
                >
                  <span>{item.label}</span>
                  {isActive && (
                    <span
                      aria-hidden="true"
                      className="h-1.5 w-1.5 rotate-45 bg-gold-dark"
                    />
                  )}
                </a>
              );
            })}
            <a
              href="#contato"
              onClick={(event) => handleLinkClick(event, 'contato')}
              className="mt-4 inline-flex min-h-[46px] items-center justify-center gap-2.5 border border-gold-dark bg-gold-dark px-4 text-center text-[13px] font-semibold text-white transition-colors hover:bg-gold-deep"
            >
              <WhatsAppIcon className="h-4 w-4" strokeWidth={1.7} />
              <span>Solicitar contato</span>
            </a>
          </nav>
        </>
      )}
    </header>
  );
}
