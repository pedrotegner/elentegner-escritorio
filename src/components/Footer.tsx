import { NAV_ITEMS, SITE_INFO, buildWhatsAppUrl } from '../data/siteContent';
import { Monogram } from './Monogram';

interface FooterProps {
  toastMessage: string;
  toastVisible: boolean;
  hideFloatingWhatsApp: boolean;
}

export function Footer({
  toastMessage,
  toastVisible,
  hideFloatingWhatsApp,
}: FooterProps) {
  const currentYear = new Date().getFullYear();
  const whatsappHref = buildWhatsAppUrl();

  return (
    <>
      <footer className="border-t border-line bg-soft pb-8 pt-9">
        <div className="mx-auto w-[min(1160px,calc(100%-40px))] md:w-[min(1160px,calc(100%-56px))]">
          <div className="flex flex-col items-start justify-between gap-6 border-b border-[#ded8cc] pb-6 md:flex-row md:items-center">
            <a
              href="#inicio"
              aria-label="Voltar ao início"
              className="inline-flex shrink-0 items-center gap-3"
            >
              <span
                aria-hidden="true"
                className="grid h-[41px] w-[41px] place-items-center border border-gold/60 text-gold-dark"
              >
                <Monogram className="block h-[26px] w-[26px]" />
              </span>
              <span className="flex flex-col leading-tight">
                <span className="whitespace-nowrap text-[13px] font-bold tracking-[0.16em] text-ink sm:text-[14px]">
                  {SITE_INFO.brandName}
                </span>
                <span className="mt-1 whitespace-nowrap text-[10px] font-semibold uppercase tracking-[0.2em] text-gold-dark sm:text-[11px]">
                  {SITE_INFO.brandSubtitle}
                </span>
              </span>
            </a>

            <nav
              aria-label="Navegação do rodapé"
              className="flex flex-wrap gap-x-5 gap-y-3 text-[13px] text-muted"
            >
              {NAV_ITEMS.map((item) => (
                <a
                  key={item.id}
                  href={item.href}
                  className="transition-colors hover:text-gold-dark"
                >
                  {item.label}
                </a>
              ))}
            </nav>
          </div>

          <div className="flex flex-col justify-between gap-3 pt-5 text-[12px] text-[#54524b] md:flex-row md:items-center">
            <p className="m-0 tabular-nums">
              {SITE_INFO.lawyerName} · {SITE_INFO.oab}
            </p>
            <p className="m-0">
              {SITE_INFO.oabNotice} © {currentYear} Tegner Moreira.
            </p>
          </div>
        </div>
      </footer>

      <a
        href={whatsappHref}
        target="_blank"
        rel="noopener noreferrer"
        aria-label="Entrar em contato pelo WhatsApp"
        aria-hidden={hideFloatingWhatsApp}
        tabIndex={hideFloatingWhatsApp ? -1 : 0}
        className={`fixed bottom-4 right-4 z-40 grid h-[49px] w-[49px] place-items-center rounded-full bg-gold-dark text-white shadow-[0_7px_24px_rgba(46,39,25,0.2)] transition-all duration-200 hover:-translate-y-0.5 hover:bg-gold-deep md:bottom-6 md:right-6 md:h-[52px] md:w-[52px] ${
          hideFloatingWhatsApp
            ? 'pointer-events-none translate-y-2 opacity-0'
            : 'translate-y-0 opacity-100'
        }`}
      >
        <svg
          viewBox="0 0 24 24"
          fill="currentColor"
          aria-hidden="true"
          className="h-[22px] w-[22px]"
        >
          <path d="M20.52 3.48A11.86 11.86 0 0 0 12.06 0C5.49 0 .15 5.34.15 11.91c0 2.1.55 4.15 1.59 5.95L0 24l6.31-1.65a11.86 11.86 0 0 0 5.75 1.47h.01c6.57 0 11.91-5.34 11.91-11.91 0-3.18-1.24-6.17-3.46-8.43zm-8.46 18.32h-.01a9.87 9.87 0 0 1-5.03-1.38l-.36-.21-3.74.98 1-3.65-.24-.37a9.85 9.85 0 0 1-1.52-5.26c0-5.46 4.44-9.9 9.91-9.9 2.65 0 5.13 1.03 7 2.9a9.84 9.84 0 0 1 2.9 7c0 5.46-4.45 9.89-9.91 9.89zm5.43-7.41c-.3-.15-1.76-.87-2.03-.97-.27-.1-.47-.15-.67.15-.2.3-.77.97-.94 1.17-.17.2-.35.22-.65.07-.3-.15-1.26-.46-2.4-1.48-.89-.79-1.49-1.77-1.66-2.07-.15-.3-.02-.46.13-.61.13-.13.3-.35.45-.52.15-.17.2-.3.3-.5.1-.2.05-.37-.02-.52-.07-.15-.67-1.61-.92-2.21-.24-.58-.49-.5-.67-.51h-.57c-.2 0-.52.07-.79.37-.27.3-1.04 1.02-1.04 2.48s1.07 2.88 1.22 3.08c.15.2 2.1 3.21 5.09 4.5.71.31 1.27.49 1.7.63.71.23 1.36.2 1.87.12.57-.09 1.76-.72 2.01-1.41.25-.69.17-1.29.1-1.41-.07-.12-.27-.2-.57-.35z" />
        </svg>
      </a>

      <div
        role="status"
        aria-live="polite"
        className={`pointer-events-none fixed bottom-6 left-1/2 z-[80] -translate-x-1/2 bg-ink px-4 py-2.5 text-[13px] text-white transition-all duration-200 ${
          toastVisible
            ? 'translate-y-0 opacity-100'
            : 'translate-y-4 opacity-0'
        }`}
      >
        {toastMessage}
      </div>
    </>
  );
}
