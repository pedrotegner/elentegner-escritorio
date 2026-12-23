import { useState } from 'react';
import { Plus } from 'lucide-react';
import { FAQ_ITEMS } from '../data/siteContent';
import { Reveal, RevealLine } from './Reveal';

export function FaqSection() {
  const [openId, setOpenId] = useState<string | null>(FAQ_ITEMS[0].id);

  const toggleItem = (id: string) => {
    setOpenId((current) => (current === id ? null : id));
  };

  return (
    <section
      id="duvidas"
      aria-labelledby="duvidas-titulo"
      className="bg-soft py-[68px] md:py-[110px]"
    >
      <div className="golden-container grid grid-cols-1 items-start gap-[42px] lg:grid-cols-[1fr_1.618fr] lg:gap-[68px]">
        <Reveal className="lg:sticky lg:top-28">
          <h2
            id="duvidas-titulo"
            className="text-balance font-serif text-[clamp(30px,3.8vw,44px)] font-normal leading-[1.15] tracking-[-0.035em] text-ink"
          >
            Como funciona o primeiro atendimento.
          </h2>
          <p className="mt-5 text-[15px] leading-[1.75] text-muted">
            Esclarecimentos práticos sobre sigilo profissional, documentação
            inicial e atendimento presencial ou online em todo o país.
          </p>
        </Reveal>

        <div>
          <RevealLine className="bg-line-strong" />
          {FAQ_ITEMS.map((item, index) => {
            const isOpen = openId === item.id;
            const panelId = `faq-panel-${item.id}`;

            return (
              <Reveal key={item.id} delayMs={index * 55}>
                <div className="border-b border-line-strong">
                  <h3 className="m-0">
                    <button
                      type="button"
                      aria-expanded={isOpen}
                      aria-controls={panelId}
                      onClick={() => toggleItem(item.id)}
                      className="group flex min-h-[62px] w-full cursor-pointer items-center justify-between gap-6 py-5 text-left font-serif text-[20px] font-normal leading-[1.32] text-ink transition-colors hover:text-gold-dark sm:text-[21.5px]"
                    >
                      <span>{item.question}</span>
                      <span
                        aria-hidden="true"
                        className={`grid h-7 w-7 shrink-0 place-items-center text-gold-dark transition-transform duration-300 ease-out ${
                          isOpen ? 'rotate-45 text-ink' : 'group-hover:scale-110'
                        }`}
                      >
                        <Plus className="h-[18px] w-[18px]" strokeWidth={1.6} />
                      </span>
                    </button>
                  </h3>

                  <div
                    id={panelId}
                    aria-hidden={!isOpen}
                    className={`grid transition-[grid-template-rows,opacity] duration-300 ease-out ${
                      isOpen
                        ? 'grid-rows-[1fr] opacity-100'
                        : 'grid-rows-[0fr] opacity-0'
                    }`}
                  >
                    <div className="overflow-hidden">
                      <div className="pb-6 pr-8 text-[15px] leading-[1.75] text-muted">
                        <p className="m-0 max-w-[60ch]">{item.answer}</p>
                      </div>
                    </div>
                  </div>
                </div>
              </Reveal>
            );
          })}
        </div>
      </div>
    </section>
  );
}
