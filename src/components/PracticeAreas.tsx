import {
  APPROACH_STEPS,
  PRACTICE_AREAS,
  type TriageContextOption,
} from '../data/siteContent';
import { Reveal, RevealLine } from './Reveal';

interface PracticeAreasProps {
  onSelectTopic: (topic: TriageContextOption) => void;
}

export function PracticeAreas({ onSelectTopic }: PracticeAreasProps) {
  return (
    <>
      <section id="atuacao" className="bg-ivory py-[68px] md:py-[110px]">
        <div className="golden-container">
          <Reveal className="mb-[42px] grid grid-cols-1 items-end gap-[26px] lg:mb-[68px] lg:grid-cols-[1.618fr_1fr] lg:gap-[68px]">
            <div>
              <h2 className="text-balance font-serif text-[clamp(30px,4vw,46px)] font-normal leading-[1.14] tracking-[-0.035em] text-ink">
                A defesa acompanha cada etapa do processo penal.
              </h2>
            </div>
            <p className="m-0 text-[15px] leading-[1.7] text-muted">
              Atuação em investigação, processos criminais, tribunais superiores
              e execução penal, com análise individualizada de cada caso.
            </p>
          </Reveal>

          <RevealLine className="bg-line" />

          <div>
            {PRACTICE_AREAS.map((area, index) => (
              <Reveal key={area.number} delayMs={index * 65}>
                <article className="group grid grid-cols-1 gap-5 border-b border-line py-7 transition-colors duration-300 hover:bg-paper/65 md:grid-cols-[1fr_1.618fr] md:gap-[42px] md:px-3 md:py-[38px]">
                  <div className="flex items-baseline gap-5">
                    <span className="font-serif text-[22px] tabular-nums leading-none text-gold transition-[color,transform] duration-300 ease-out group-hover:translate-x-1 group-hover:text-gold-dark">
                      {area.number}
                    </span>
                    <h3 className="m-0 font-serif text-[24px] font-normal leading-[1.24] text-ink transition-colors duration-200 group-hover:text-gold-dark md:text-[26px]">
                      {area.title}
                    </h3>
                  </div>

                  <div>
                    <p className="max-w-[600px] text-[15px] leading-[1.7] text-muted">
                      {area.description}
                    </p>
                    <ul className="mt-5 grid grid-cols-1 gap-x-7 gap-y-2.5 sm:grid-cols-2">
                      {area.scope.map((item) => (
                        <li
                          key={item}
                          className="relative pl-4 text-[13.5px] leading-[1.55] text-[#55544d] before:absolute before:left-0 before:top-[0.65em] before:h-[4.5px] before:w-[4.5px] before:rotate-45 before:bg-gold before:content-['']"
                        >
                          {item}
                        </li>
                      ))}
                    </ul>
                    <div className="mt-5">
                      <button
                        type="button"
                        onClick={() => onSelectTopic(area.triageContext)}
                        className="group/btn inline-flex min-h-[38px] cursor-pointer items-center gap-2 text-[13px] font-semibold text-gold-dark transition-colors hover:text-ink"
                      >
                        <span>Orientação nesta área</span>
                        <span
                          aria-hidden="true"
                          className="transition-transform duration-300 ease-out group-hover/btn:translate-x-1"
                        >
                          →
                        </span>
                      </button>
                    </div>
                  </div>
                </article>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      <section
        aria-labelledby="forma-atuacao-titulo"
        className="bg-soft py-[68px] md:py-[110px]"
      >
        <div className="golden-container grid grid-cols-1 items-start gap-[42px] lg:grid-cols-[1fr_1.618fr] lg:gap-[68px]">
          <Reveal className="lg:sticky lg:top-28">
            <h2
              id="forma-atuacao-titulo"
              className="text-balance font-serif text-[clamp(30px,3.8vw,44px)] font-normal leading-[1.15] tracking-[-0.035em] text-ink"
            >
              Trabalho jurídico atento ao que cada caso exige.
            </h2>
            <p className="mt-5 text-[15px] leading-[1.75] text-muted">
              A condução da defesa começa pela compreensão dos fatos, dos
              documentos disponíveis e do momento processual. A estratégia nasce
              dessa leitura, sem soluções padronizadas.
            </p>
          </Reveal>

          <div>
            <RevealLine className="bg-line-strong" />
            {APPROACH_STEPS.map((step, index) => (
              <Reveal key={step.number} delayMs={index * 80}>
                <article className="group grid grid-cols-[44px_1fr] gap-5 border-b border-line-strong py-7">
                  <span className="font-serif text-[21px] tabular-nums text-gold-dark transition-transform duration-300 ease-out group-hover:translate-x-1">
                    {step.number}
                  </span>
                  <div>
                    <h3 className="mb-2 font-serif text-[23px] font-normal text-ink">
                      {step.title}
                    </h3>
                    <p className="m-0 max-w-[56ch] text-[15px] leading-[1.7] text-muted">
                      {step.description}
                    </p>
                  </div>
                </article>
              </Reveal>
            ))}
          </div>
        </div>
      </section>
    </>
  );
}
