import {
  APPROACH_STEPS,
  PRACTICE_AREAS,
  type TriageContextOption,
} from '../data/siteContent';

interface PracticeAreasProps {
  onSelectTopic: (topic: TriageContextOption) => void;
}

export function PracticeAreas({ onSelectTopic }: PracticeAreasProps) {
  return (
    <>
      <section id="atuacao" className="bg-ivory py-[76px] md:py-[105px]">
        <div className="mx-auto w-[min(1160px,calc(100%-40px))] md:w-[min(1160px,calc(100%-56px))]">
          <div className="mb-9 flex flex-col justify-between gap-4 md:mb-[53px] lg:flex-row lg:items-end lg:gap-9">
            <div className="max-w-[720px]">
              <p className="mb-3 text-[11px] font-bold uppercase tracking-[0.15em] text-gold-dark">
                Áreas de atuação
              </p>
              <h2 className="text-balance font-serif text-[clamp(32px,4.3vw,49px)] font-normal leading-[1.16] tracking-[-0.035em] text-ink">
                A defesa acompanha cada etapa do processo.
              </h2>
              <p className="mt-[18px] max-w-[610px] text-[16px] text-muted">
                Atuação em investigação, processos criminais, tribunais e execução
                penal, com análise das particularidades de cada caso.
              </p>
            </div>
            <p className="max-w-[260px] text-[14px] text-muted lg:mb-1">
              O primeiro contato permite compreender o momento da demanda e
              orientar os próximos passos.
            </p>
          </div>

          <div className="border-t border-line">
            {PRACTICE_AREAS.map((area) => (
              <article
                key={area.number}
                className="grid grid-cols-[38px_1fr] gap-x-4 gap-y-3 border-b border-line py-6 md:grid-cols-[68px_minmax(220px,0.85fr)_1.3fr] md:gap-6 md:px-1 md:py-[31px]"
              >
                <span className="row-span-2 pt-1 font-serif text-[24px] tabular-nums leading-none text-gold md:row-span-1">
                  {area.number}
                </span>

                <h3 className="font-serif text-[23px] font-normal leading-[1.25] text-ink md:text-[25px]">
                  {area.title}
                </h3>

                <div className="col-start-2 md:col-start-auto">
                  <p className="max-w-[590px] text-[14px] text-muted">
                    {area.description}
                  </p>
                  <ul className="mt-[18px] grid grid-cols-1 gap-x-6 gap-y-2.5 md:grid-cols-2">
                    {area.scope.map((item) => (
                      <li
                        key={item}
                        className="relative pl-4 text-[13px] leading-[1.55] text-[#55544d] before:absolute before:left-0 before:top-[0.65em] before:h-[5px] before:w-[5px] before:rounded-full before:bg-gold before:content-['']"
                      >
                        {item}
                      </li>
                    ))}
                  </ul>
                  <div className="mt-5">
                    <button
                      type="button"
                      onClick={() => onSelectTopic(area.triageContext)}
                      className="inline-flex min-h-[36px] cursor-pointer items-center gap-2 text-[12px] font-bold text-gold-dark underline-offset-4 transition-colors hover:text-ink hover:underline"
                    >
                      Solicitar orientação sobre esta frente{' '}
                      <span aria-hidden="true">→</span>
                    </button>
                  </div>
                </div>
              </article>
            ))}
          </div>
        </div>
      </section>

      <section
        aria-labelledby="forma-atuacao-titulo"
        className="bg-soft py-[76px] md:py-[105px]"
      >
        <div className="mx-auto grid w-[min(1160px,calc(100%-40px))] grid-cols-1 items-start gap-10 md:w-[min(1160px,calc(100%-56px))] lg:grid-cols-[0.9fr_1.1fr] lg:gap-[90px]">
          <div className="lg:max-w-[410px]">
            <p className="mb-3 text-[11px] font-bold uppercase tracking-[0.15em] text-gold-dark">
              Forma de atuação
            </p>
            <h2
              id="forma-atuacao-titulo"
              className="text-balance font-serif text-[clamp(32px,4.3vw,49px)] font-normal leading-[1.16] tracking-[-0.035em] text-ink"
            >
              Trabalho jurídico atento ao que cada caso exige.
            </h2>
            <p className="mt-5 text-[15px] text-muted">
              A condução da defesa começa pela compreensão dos fatos, dos
              documentos disponíveis e do momento processual. A estratégia é
              definida a partir dessa análise, sem soluções padronizadas.
            </p>
          </div>

          <div className="border-t border-line-strong">
            {APPROACH_STEPS.map((step) => (
              <article
                key={step.number}
                className="grid grid-cols-[45px_1fr] gap-[18px] border-b border-line-strong py-[23px]"
              >
                <span className="font-serif text-[20px] tabular-nums text-gold-dark">
                  {step.number}
                </span>
                <div>
                  <h3 className="mb-1.5 font-serif text-[21px] font-normal text-ink">
                    {step.title}
                  </h3>
                  <p className="text-[14px] text-muted">{step.description}</p>
                </div>
              </article>
            ))}
          </div>
        </div>
      </section>
    </>
  );
}
