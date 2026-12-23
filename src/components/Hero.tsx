import { type MouseEvent } from 'react';
import { CREDENTIALS, SITE_INFO } from '../data/siteContent';
import { Monogram } from './Monogram';
import { Reveal } from './Reveal';

interface HeroProps {
  onNavigate: (sectionId: string) => void;
}

export function Hero({ onNavigate }: HeroProps) {
  const handleAnchor = (
    event: MouseEvent<HTMLAnchorElement>,
    sectionId: string,
  ) => {
    event.preventDefault();
    onNavigate(sectionId);
  };

  return (
    <>
      <section
        id="inicio"
        className="hero-orbital-accent relative overflow-hidden py-[68px] md:py-[110px]"
      >
        <div className="golden-container relative z-10 grid grid-cols-1 items-center gap-[42px] lg:grid-cols-[1.618fr_1fr] lg:gap-[68px]">
          <div>
            <h1
              style={{ animationDelay: '60ms' }}
              className="animate-hero-rise max-w-[680px] text-balance font-serif text-[clamp(38px,9.8vw,68px)] font-normal leading-[1.06] tracking-[-0.04em] text-ink md:text-[clamp(42px,5.2vw,68px)]"
            >
              Defesa criminal com preparo,{' '}
              <em className="font-normal italic text-gold-dark">estratégia</em> e
              presença.
            </h1>

            <p
              style={{ animationDelay: '140ms' }}
              className="animate-hero-rise mb-[34px] mt-[26px] max-w-[580px] text-[16px] leading-[1.75] text-muted"
            >
              Atuação técnica em todas as etapas da defesa penal, da
              investigação defensiva aos tribunais superiores. Atendimento
              conduzido pela {SITE_INFO.lawyerName} em Camboriú, Balneário
              Camboriú e em todo o Brasil.
            </p>

            <div
              style={{ animationDelay: '220ms' }}
              className="animate-hero-rise flex flex-col items-stretch gap-4 sm:flex-row sm:flex-wrap sm:items-center sm:gap-7"
            >
              <a
                href="#atuacao"
                onClick={(event) => handleAnchor(event, 'atuacao')}
                className="btn-curtain btn-curtain-dark group inline-flex min-h-[48px] items-center justify-center gap-2.5 whitespace-nowrap border border-gold-dark bg-gold-dark px-6 text-[13.5px] font-semibold text-white transition-colors duration-300 hover:border-gold-deep"
              >
                <span>Conhecer a atuação</span>
                <span
                  aria-hidden="true"
                  className="transition-transform duration-300 ease-out group-hover:translate-y-0.5"
                >
                  ↓
                </span>
              </a>
              <a
                href="#banca"
                onClick={(event) => handleAnchor(event, 'banca')}
                className="group inline-flex min-h-[44px] items-center justify-center gap-2 whitespace-nowrap text-[13.5px] font-semibold text-gold-dark transition-colors duration-200 hover:text-ink sm:justify-start"
              >
                <span>Conhecer o escritório</span>
                <span
                  aria-hidden="true"
                  className="transition-transform duration-300 ease-out group-hover:translate-x-1"
                >
                  →
                </span>
              </a>
            </div>

            <p
              style={{ animationDelay: '290ms' }}
              className="animate-hero-rise mt-[26px] text-[13px] text-[#5e5c54]"
            >
              Atendimento sigiloso, presencial e online, mediante agendamento.
            </p>
          </div>

          {/* 38.2% Golden Ratio Sculptural Identity Monolith */}
          <aside
            aria-label="Identidade Tegner Moreira Advocacia, Dra. Elen Cristina Tegner Moreira"
            style={{ animationDelay: '180ms' }}
            className="animate-hero-rise group relative flex min-h-[300px] items-center justify-center border border-line bg-ivory p-9 transition-[border-color,box-shadow] duration-500 hover:border-gold/55 hover:shadow-[0_24px_48px_-32px_rgba(39,39,34,0.14)] lg:min-h-[420px] lg:p-[42px]"
          >
            <div
              aria-hidden="true"
              className="pointer-events-none absolute inset-[14px] border border-gold/25 transition-colors duration-500 group-hover:border-gold/45"
            />
            <div className="relative z-10 w-full text-center">
              <div className="mx-auto mb-[26px] text-gold/90" aria-hidden="true">
                <Monogram className="mx-auto block h-auto w-[108px] transition-transform duration-500 ease-out group-hover:scale-[1.03] lg:w-[138px]" />
              </div>
              <p className="font-serif text-[22px] font-normal leading-[1.28] text-ink">
                {SITE_INFO.lawyerNameLines[0]}
                <br />
                {SITE_INFO.lawyerNameLines[1]}
              </p>
              <div
                aria-hidden="true"
                className="mx-auto my-4 h-px w-10 bg-gold/50"
              />
              <p className="tabular-nums text-[12px] font-medium tracking-[0.12em] text-gold-dark">
                {SITE_INFO.lawyerSpecialty} · {SITE_INFO.oab}
              </p>
              <p className="mt-1.5 text-[13px] text-muted">
                Camboriú · Balneário Camboriú · SC
              </p>
            </div>
          </aside>
        </div>
      </section>

      {/* Engraved Serif Credentials Ribbon */}
      <section
        aria-label="Credenciais profissionais"
        className="border-y border-line bg-ivory"
      >
        <div className="golden-container grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4">
          {CREDENTIALS.map((item, index) => {
            const isFirst = index === 0;
            const isLast = index === CREDENTIALS.length - 1;
            const isSecond = index === 1;
            const isBottomRowSm = index >= 2;

            return (
              <Reveal
                key={item.headline}
                delayMs={index * 70}
                className={[
                  'flex flex-col justify-center py-6 sm:px-5 lg:py-7 lg:px-6',
                  isFirst ? 'sm:pl-0 lg:pl-0' : '',
                  isSecond ? 'sm:pr-0 lg:pr-6' : '',
                  index === 2 ? 'sm:pl-0 lg:pl-6' : '',
                  isLast ? 'sm:pr-0 lg:pr-0' : '',
                  !isLast ? 'border-b border-line lg:border-b-0 lg:border-r' : '',
                  !isSecond && !isLast ? 'sm:border-r sm:border-line' : '',
                  isBottomRowSm ? 'sm:border-b-0' : '',
                ]
                  .filter(Boolean)
                  .join(' ')}
              >
                <p className="m-0 font-serif text-[24px] font-normal leading-[1.2] text-ink tabular-nums">
                  {item.headline}
                </p>
                <p className="mt-2 text-[13.5px] leading-[1.55] text-muted">
                  {item.detail}
                </p>
              </Reveal>
            );
          })}
        </div>
      </section>
    </>
  );
}
