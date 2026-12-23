import { useState } from 'react';
import { FAQ_ITEMS } from '../data/siteContent';

export function FaqSection() {
  const [openId, setOpenId] = useState<string | null>(FAQ_ITEMS[0].id);

  const toggleItem = (id: string) => {
    setOpenId((current) => (current === id ? null : id));
  };

  return (
    <section
      id="duvidas"
      aria-labelledby="duvidas-titulo"
      className="bg-soft py-[76px] md:py-[105px]"
    >
      <div className="mx-auto grid w-[min(1160px,calc(100%-40px))] grid-cols-1 items-start gap-10 md:w-[min(1160px,calc(100%-56px))] lg:grid-cols-[0.85fr_1.15fr] lg:gap-[85px]">
        <div className="lg:max-w-[390px]">
          <p className="mb-3 text-[11px] font-bold uppercase tracking-[0.15em] text-gold-dark">
            Dúvidas frequentes
          </p>
          <h2
            id="duvidas-titulo"
            className="text-balance font-serif text-[clamp(32px,4.3vw,49px)] font-normal leading-[1.16] tracking-[-0.035em] text-ink"
          >
            Como funciona o primeiro atendimento.
          </h2>
          <p className="mt-5 text-[15px] text-muted">
            Esclarecimentos práticos sobre sigilo profissional, documentação
            inicial e abrangência do atendimento presencial e online.
          </p>
        </div>

        <div className="border-t border-line-strong">
          {FAQ_ITEMS.map((item) => {
            const isOpen = openId === item.id;
            const panelId = `faq-panel-${item.id}`;

            return (
              <div key={item.id} className="border-b border-line-strong">
                <h3 className="m-0">
                  <button
                    type="button"
                    aria-expanded={isOpen}
                    aria-controls={panelId}
                    onClick={() => toggleItem(item.id)}
                    className="flex min-h-[60px] w-full cursor-pointer items-center justify-between gap-6 py-5 text-left font-serif text-[20px] font-normal leading-[1.3] text-ink transition-colors hover:text-gold-dark sm:text-[21px]"
                  >
                    <span>{item.question}</span>
                    <span
                      aria-hidden="true"
                      className="shrink-0 font-sans text-[20px] font-normal leading-none text-gold-dark"
                    >
                      {isOpen ? '−' : '+'}
                    </span>
                  </button>
                </h3>

                {isOpen && (
                  <div
                    id={panelId}
                    className="pb-6 pr-8 text-[14px] leading-[1.75] text-muted"
                  >
                    <p className="m-0 max-w-[62ch]">{item.answer}</p>
                  </div>
                )}
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
