import { useEffect, useState } from 'react';
import { Menu, X } from 'lucide-react';
import { NAV_ITEMS, SITE_INFO, buildWhatsAppUrl } from '../data/siteContent';
import { useReadingProgress } from '../hooks/useReadingProgress';
import { Monogram } from './Monogram';

interface HeaderProps {
  activeSection: string;
}

export function Header({ activeSection }: HeaderProps) {
  const [menuOpen, setMenuOpen] = useState(false);
  const readingProgress = useReadingProgress();
  const whatsappHref = buildWhatsAppUrl();

  useEffect(() => {
    document.body.style.overflow = menuOpen ? 'hidden' : '';
    return () => {
      document.body.style.overflow = '';
    };
  }, [menuOpen]);

  useEffect(() => {
    const handleResize = () => {
      if (window.innerWidth > 980) {
        setMenuOpen(false);
      }
    };

    const handleKeyDown = (event: KeyboardEvent) => {
      if (event.key === 'Escape') {
        setMenuOpen(false);
      }
    };

    window.addEventListener('resize', handleResize);
    window.addEventListener('keydown', handleKeyDown);

    return () => {
      window.removeEventListener('resize', handleResize);
      window.removeEventListener('keydown', handleKeyDown);
    };
  }, []);

  return (
    <header className="sticky top-0 z-50 border-b border-gold/25 bg-paper/95 backdrop-blur-md">
      <div className="mx-auto flex min-h-[72px] w-[min(1160px,calc(100%-40px))] items-center justify-between gap-6 md:min-h-[82px] md:w-[min(1160px,calc(100%-56px))]">
        <a
          href="#inicio"
          aria-label="Tegner Moreira Advocacia Criminal, início"
          className="inline-flex shrink-0 items-center gap-2.5 sm:gap-3.5"
          onClick={() => setMenuOpen(false)}
        >
          <span
            aria-hidden="true"
            className="grid h-[39px] w-[39px] shrink-0 place-items-center border border-gold/60 text-gold-dark sm:h-[43px] sm:w-[43px]"
          >
            <Monogram className="block h-[25px] w-[25px] sm:h-[27px] sm:w-[27px]" />
          </span>
          <span className="flex flex-col leading-tight">
            <span className="whitespace-nowrap text-[12px] font-bold tracking-[0.16em] text-ink sm:text-[14px]">
              {SITE_INFO.brandName}
            </span>
            <span className="mt-1 whitespace-nowrap text-[10px] font-semibold uppercase tracking-[0.2em] text-gold-dark sm:text-[11px]">
              {SITE_INFO.brandSubtitle}
            </span>
          </span>
        </a>

        <nav
          aria-label="Navegação principal"
          className="hidden items-center gap-6 text-[14px] text-[#53524c] lg:flex xl:gap-7"
        >
          {NAV_ITEMS.map((item) => {
            const isActive = activeSection === item.id;
            return (
              <a
                key={item.id}
                href={item.href}
                aria-current={isActive ? 'location' : undefined}
                className={`relative whitespace-nowrap py-1 transition-colors duration-200 hover:text-gold-dark ${
                  isActive ? 'font-medium text-gold-dark' : ''
                }`}
              >
                {item.label}
                <span
                  aria-hidden="true"
                  className={`absolute inset-x-0 -bottom-0.5 h-px bg-gold-dark transition-opacity duration-200 ${
                    isActive ? 'opacity-100' : 'opacity-0'
                  }`}
                />
              </a>
            );
          })}
        </nav>

        <a
          href={whatsappHref}
          target="_blank"
          rel="noopener noreferrer"
          className="hidden min-h-[42px] shrink-0 items-center justify-center gap-2 whitespace-nowrap border border-gold-dark px-4 text-[13px] font-semibold text-gold-dark transition-colors duration-200 hover:bg-gold-dark hover:text-white lg:inline-flex"
        >
          Falar com a advogada <span aria-hidden="true">↗</span>
        </a>

        <button
          type="button"
          aria-label={menuOpen ? 'Fechar menu' : 'Abrir menu'}
          aria-expanded={menuOpen}
          aria-controls="mobile-nav"
          onClick={() => setMenuOpen((prev) => !prev)}
          className="grid h-11 w-11 shrink-0 cursor-pointer place-items-center border border-line bg-transparent text-ink transition-colors duration-200 hover:border-gold-dark lg:hidden"
        >
          {menuOpen ? (
            <X className="h-5 w-5" strokeWidth={1.5} aria-hidden="true" />
          ) : (
            <Menu className="h-5 w-5" strokeWidth={1.5} aria-hidden="true" />
          )}
        </button>
      </div>

      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-x-0 bottom-0 h-[2px] bg-transparent"
      >
        <div
          className="h-full origin-left bg-gold-dark/75 transition-transform duration-100 ease-out will-change-transform"
          style={{ transform: `scaleX(${readingProgress})` }}
        />
      </div>

      {menuOpen && (
        <nav
          id="mobile-nav"
          aria-label="Navegação mobile"
          className="absolute inset-x-0 top-full flex flex-col border-b border-line bg-paper px-5 pb-6 pt-3 shadow-[0_15px_25px_rgba(39,39,34,0.07)] sm:px-7 lg:hidden"
        >
          {NAV_ITEMS.map((item) => {
            const isActive = activeSection === item.id;
            return (
              <a
                key={item.id}
                href={item.href}
                onClick={() => setMenuOpen(false)}
                aria-current={isActive ? 'location' : undefined}
                className={`border-b border-line py-3 text-[14px] transition-colors ${
                  isActive
                    ? 'font-semibold text-gold-dark'
                    : 'text-[#4f4e47] hover:text-gold-dark'
                }`}
              >
                {item.label}
              </a>
            );
          })}
          <a
            href={whatsappHref}
            target="_blank"
            rel="noopener noreferrer"
            onClick={() => setMenuOpen(false)}
            className="mt-3.5 inline-flex min-h-[46px] items-center justify-center gap-2 border border-gold-dark bg-gold-dark px-4 text-center text-[13px] font-semibold text-white transition-colors hover:bg-gold-deep"
          >
            Falar com a advogada <span aria-hidden="true">↗</span>
          </a>
        </nav>
      )}
    </header>
  );
}
