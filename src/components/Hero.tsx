import { CREDENTIALS, SITE_INFO, buildWhatsAppUrl } from '../data/siteContent';
import { Monogram } from './Monogram';

export function Hero() {
  const whatsappHref = buildWhatsAppUrl();

  return (
    <>
      <section
        id="inicio"
        className="hero-orbital-accent relative overflow-hidden py-16 md:pb-[72px] md:pt-[93px]"
      >
        <div className="relative z-10 mx-auto grid w-[min(1160px,calc(100%-40px))] grid-cols-1 items-center gap-10 md:w-[min(1160px,calc(100%-56px))] md:grid-cols-[1.1fr_0.9fr] md:gap-9 lg:grid-cols-[1.25fr_0.75fr] lg:gap-[70px]">
          <div>
            <p className="mb-6 inline-flex items-center gap-2.5 text-[12px] font-bold uppercase leading-snug tracking-[0.15em] text-gold-dark">
              Advocacia criminal
            </p>
            <h1 className="max-w-[710px] text-balance font-serif text-[clamp(40px,10.5vw,68px)] font-normal leading-[1.07] tracking-[-0.045em] text-ink md:text-[clamp(43px,5.5vw,68px)]">
              Defesa criminal com preparo,{' '}
              <em className="font-normal italic text-gold-dark">estratégia</em> e
              presença.
            </h1>
            <p className="mb-[30px] mt-[26px] max-w-[600px] text-[15px] leading-[1.85] text-muted md:text-[16px]">
              Atuação em todas as etapas da defesa criminal, da investigação aos
              tribunais superiores. Atendimento direto pela{' '}
              {SITE_INFO.lawyerName}, em Camboriú, Balneário Camboriú e outras
              regiões do país.
            </p>

            <div className="flex flex-col items-stretch gap-3 sm:flex-row sm:flex-wrap sm:items-center">
              <a
                href={whatsappHref}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex min-h-[46px] items-center justify-center gap-2.5 whitespace-nowrap border border-gold bg-gold px-5 text-[13px] font-semibold text-white transition-colors duration-200 hover:border-gold-dark hover:bg-gold-dark"
              >
                Entrar em contato <span aria-hidden="true">↗</span>
              </a>
              <a
                href="#atuacao"
                className="inline-flex min-h-[46px] items-center justify-center gap-2.5 whitespace-nowrap border border-gold px-5 text-[13px] font-semibold text-gold-dark transition-colors duration-200 hover:bg-gold hover:text-white"
              >
                Conhecer a atuação <span aria-hidden="true">↓</span>
              </a>
            </div>

            <p className="mt-6 text-[13px] text-[#66645c]">
              Atendimento presencial e online, mediante agendamento.
            </p>
          </div>

          <aside
            aria-label="Identidade Tegner Moreira Advocacia Criminal"
            className="relative flex min-h-[285px] items-center justify-center border border-line bg-ivory p-8 md:min-h-[360px] lg:min-h-[410px] lg:p-9"
          >
            <div
              aria-hidden="true"
              className="pointer-events-none absolute inset-[14px] border border-gold/25"
            />
            <div className="relative z-10 w-full text-center">
              <div className="mx-auto mb-4 text-gold/90" aria-hidden="true">
                <Monogram className="mx-auto block h-auto w-[112px] md:w-[clamp(112px,13vw,160px)]" />
              </div>
              <p className="font-serif text-[21px] font-normal leading-[1.3] text-ink">
                {SITE_INFO.lawyerNameLines[0]}
                <br />
                {SITE_INFO.lawyerNameLines[1]}
              </p>
              <p className="mt-2 tabular-nums text-[11px] font-semibold uppercase tracking-[0.17em] text-muted">
                {SITE_INFO.oab}
              </p>
              <p className="mt-8 text-[11px] uppercase tracking-[0.11em] text-gold-dark">
                {SITE_INFO.locationShort}
              </p>
            </div>
          </aside>
        </div>
      </section>

      <section
        aria-label="Informações profissionais"
        className="border-y border-line bg-ivory"
      >
        <div className="mx-auto grid w-[min(1160px,calc(100%-40px))] grid-cols-2 md:w-[min(1160px,calc(100%-56px))] lg:grid-cols-4">
          {CREDENTIALS.map((item, index) => {
            const isFirst = index === 0;
            const isLast = index === CREDENTIALS.length - 1;
            const isSecondOnMobile = index === 1;
            const isBottomRowOnMobile = index >= 2;

            return (
              <div
                key={item.label}
                className={[
                  'flex min-h-[105px] flex-col justify-center px-3.5 py-4 lg:min-h-[112px] lg:px-6 lg:py-5',
                  isFirst ? 'lg:pl-0' : '',
                  !isLast ? 'lg:border-r lg:border-line' : '',
                  !isSecondOnMobile && !isLast ? 'border-r border-line' : '',
                  !isBottomRowOnMobile ? 'border-b border-line lg:border-b-0' : '',
                ]
                  .filter(Boolean)
                  .join(' ')}
              >
                <span className="mb-1.5 text-[11px] font-bold uppercase tracking-[0.13em] text-gold-dark">
                  {item.label}
                </span>
                <span className="tabular-nums text-[14px] leading-[1.55] text-[#45443e]">
                  {item.value}
                </span>
              </div>
            );
          })}
        </div>
      </section>
    </>
  );
}
