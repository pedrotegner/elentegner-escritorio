import { type MouseEvent } from 'react';
import { NAV_ITEMS, SITE_INFO } from '../data/siteContent';
import { Monogram } from './Monogram';

interface FooterProps {
  onNavigate: (sectionId: string) => void;
}

export function Footer({ onNavigate }: FooterProps) {
  const currentYear = new Date().getFullYear();

  const handleLinkClick = (
    event: MouseEvent<HTMLAnchorElement>,
    sectionId: string,
  ) => {
    event.preventDefault();
    onNavigate(sectionId);
  };

  return (
    <footer className="border-t border-line bg-soft pb-9 pt-10">
      <div className="golden-container">
        <div className="flex flex-col items-start justify-between gap-6 border-b border-[#ded8cc] pb-6 md:flex-row md:items-center">
          <a
            href="#inicio"
            aria-label="Voltar ao início"
            onClick={(event) => handleLinkClick(event, 'inicio')}
            className="group inline-flex shrink-0 items-center gap-3"
          >
            <span
              aria-hidden="true"
              className="grid h-[41px] w-[41px] place-items-center border border-gold/60 text-gold-dark transition-colors duration-200 group-hover:border-gold-dark"
            >
              <Monogram className="block h-[26px] w-[26px] transition-transform duration-300 group-hover:scale-105" />
            </span>
            <span className="flex flex-col leading-tight">
              <span className="whitespace-nowrap text-[13px] font-bold tracking-[0.17em] text-ink sm:text-[14px]">
                {SITE_INFO.brandName}
              </span>
              <span className="mt-1 whitespace-nowrap text-[10px] font-medium uppercase tracking-[0.2em] text-gold-dark">
                {SITE_INFO.brandSubtitle}
              </span>
            </span>
          </a>

          <nav
            aria-label="Navegação do rodapé"
            className="flex flex-wrap items-center gap-x-6 gap-y-3 text-[13.5px] text-muted"
          >
            {NAV_ITEMS.map((item) => (
              <a
                key={item.id}
                href={item.href}
                onClick={(event) => handleLinkClick(event, item.id)}
                className="transition-colors hover:text-gold-dark"
              >
                {item.label}
              </a>
            ))}
            <a
              href="#contato"
              onClick={(event) => handleLinkClick(event, 'contato')}
              className="transition-colors hover:text-gold-dark"
            >
              Contato
            </a>
          </nav>
        </div>

        <div className="flex flex-col justify-between gap-3 pt-5 text-[12px] text-[#54524b] md:flex-row md:items-center">
          <p className="m-0 tabular-nums">
            {SITE_INFO.lawyerName} · {SITE_INFO.role}
          </p>
          <p className="m-0">
            {SITE_INFO.oabNotice} © {currentYear} Tegner Moreira Advocacia.
          </p>
        </div>
      </div>
    </footer>
  );
}
