import {
  CREDENTIALS,
  HERO_HIGHLIGHTS,
  SITE_INFO,
  buildWhatsAppUrl,
} from '../data/siteContent';
import { Monogram } from './Monogram';

export function Hero() {
  const whatsappHref = buildWhatsAppUrl();

  return (
    <>
      <section
        id="inicio"
        className="hero-orbital-accent relative overflow-hidden py-16 md:pb-[72px] md:pt-[90px]"
      >
        <div className="relative z-10 mx-auto grid w-[min(1160px,calc(100%-40px))] grid-cols-1 items-center gap-10 md:w-[min(1160px,calc(100%-56px))] md:grid-cols-[1.15fr_0.85fr] md:gap-9 lg:grid-cols-[1.2fr_0.8fr] lg:gap-[68px]">
          <div>
            <p className="mb-6 inline-flex items-center gap-2.5 text-[12px] font-bold uppercase leading-snug tracking-[0.15em] text-gold-dark">
              Advocacia criminal
            </p>
            <h1 className="max-w-[710px] text-balance font-serif text-[clamp(40px,10.5vw,68px)] font-normal leading-[1.07] tracking-[-0.045em] text-ink md:text-[clamp(43px,5.4vw,66px)]">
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
                className="inline-flex min-h-[46px] items-center justify-center gap-2.5 whitespace-nowrap border border-gold-dark bg-gold-dark px-5 text-[13px] font-semibold text-white transition-colors duration-200 hover:border-gold-deep hover:bg-gold-deep"
              >
                Entrar em contato <span aria-hidden="true">↗</span>
              </a>
              <a
                href="#atuacao"
                className="inline-flex min-h-[46px] items-center justify-center gap-2.5 whitespace-nowrap border border-gold-dark px-5 text-[13px] font-semibold text-gold-dark transition-colors duration-200 hover:bg-gold-dark hover:text-white"
              >
                Conhecer a atuação <span aria-hidden="true">↓</span>
              </a>
            </div>

            <p className="mt-6 text-[13px] text-[#5e5c54]">
              Atendimento presencial e online, mediante agendamento.
            </p>
          </div>

          <aside
            aria-label="Identidade e atendimento Tegner Moreira Advocacia Criminal"
            className="relative border border-line bg-ivory p-7 sm:p-9"
          >
            <div
              aria-hidden="true"
              className="pointer-events-none absolute inset-[12px] border border-gold/25"
            />
            <div className="relative z-10">
              <div className="flex items-center gap-5 border-b border-line pb-6">
                <div className="shrink-0 text-gold" aria-hidden="true">
                  <Monogram className="block h-auto w-[68px] sm:w-[78px]" />
                </div>
                <div>
                  <p className="font-serif text-[21px] font-normal leading-[1.25] text-ink">
                    {SITE_INFO.lawyerNameLines[0]}
                    <br />
                    {SITE_INFO.lawyerNameLines[1]}
                  </p>
                  <p className="mt-1.5 tabular-nums text-[11px] font-semibold uppercase tracking-[0.16em] text-gold-dark">
                    {SITE_INFO.oab} · {SITE_INFO.locationShort}
                  </p>
                </div>
              </div>

              <dl className="mt-5 space-y-4">
                {HERO_HIGHLIGHTS.map((item) => (
                  <div
                    key={item.label}
                    className="border-b border-line/80 pb-3.5 last:border-b-0 last:pb-0"
                  >
                    <dt className="text-[11px] font-bold uppercase tracking-[0.13em] text-gold-dark">
                      {item.label}
                    </dt>
                    <dd className="mt-0.5 text-[14px] leading-[1.55] text-[#45443e]">
                      {item.value}
                    </dd>
                  </div>
                ))}
              </dl>

              <div className="mt-5 border-t border-line pt-4">
                <a
                  href="#contato"
                  className="inline-flex items-center gap-2 text-[12px] font-bold text-gold-dark underline-offset-4 transition-colors hover:text-ink hover:underline"
                >
                  Preparar mensagem de atendimento{' '}
                  <span aria-hidden="true">→</span>
                </a>
              </div>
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
                  !isBottomRowOnMobile
                    ? 'border-b border-line lg:border-b-0'
                    : '',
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
