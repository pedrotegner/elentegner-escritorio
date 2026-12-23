import { useEffect, useMemo, useState } from 'react';
import {
  SITE_INFO,
  TRIAGE_CONTEXT_OPTIONS,
  type TriageContextOption,
  type TriageFormValues,
  buildTriageMessage,
  buildWhatsAppUrl,
} from '../data/siteContent';
import { Reveal, RevealLine } from './Reveal';
import { WhatsAppIcon } from './WhatsAppIcon';

interface ContactSectionProps {
  selectedTopic: TriageContextOption;
  selectionNonce: number;
}

export function ContactSection({
  selectedTopic,
  selectionNonce,
}: ContactSectionProps) {
  const [formValues, setFormValues] = useState<TriageFormValues>({
    context: selectedTopic,
    urgent: false,
    name: '',
    summary: '',
  });
  const [feedback, setFeedback] = useState('');

  useEffect(() => {
    if (selectionNonce === 0) {
      return;
    }

    setFormValues((prev) => ({
      ...prev,
      context: selectedTopic,
    }));
    setFeedback(`Assunto selecionado: ${selectedTopic}.`);
  }, [selectedTopic, selectionNonce]);

  const preparedMessage = useMemo(
    () => buildTriageMessage(formValues),
    [formValues],
  );

  const whatsappUrl = useMemo(
    () => buildWhatsAppUrl(preparedMessage),
    [preparedMessage],
  );

  return (
    <section
      id="contato"
      className="border-t border-line bg-ivory py-[68px] md:py-[110px]"
    >
      <div className="golden-container grid grid-cols-1 items-start gap-[42px] lg:grid-cols-[1fr_1.618fr] lg:gap-[68px]">
        <Reveal className="lg:sticky lg:top-28">
          <h2 className="text-balance font-serif text-[clamp(30px,4vw,46px)] font-normal leading-[1.14] tracking-[-0.035em] text-ink">
            Solicitar contato.
          </h2>
          <p className="mt-5 text-[15.5px] leading-[1.75] text-muted">
            O primeiro contato pode ser breve. Ao preencher os detalhes ao lado,
            você é direcionado ao nosso canal sigiloso com sua mensagem já
            organizada.
          </p>

          <RevealLine className="my-7 bg-line" delayMs={100} />

          <div className="space-y-4 text-[14.5px] leading-[1.68] text-muted">
            <p className="m-0">
              <strong className="font-serif text-[17px] font-normal text-ink">
                Presencial e online
              </strong>
              <br />
              {SITE_INFO.locationFull}
            </p>
            <p className="m-0">
              <a
                href={SITE_INFO.mapsUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="group inline-flex items-center gap-1.5 text-[13px] font-semibold text-gold-dark transition-colors hover:text-ink"
              >
                <span>Ver localização no Google Maps</span>
                <span
                  aria-hidden="true"
                  className="transition-transform duration-200 group-hover:-translate-y-0.5 group-hover:translate-x-0.5"
                >
                  ↗
                </span>
              </a>
            </p>
          </div>
        </Reveal>

        <Reveal delayMs={90}>
          <form
            onSubmit={(event) => event.preventDefault()}
            className="border border-line bg-paper p-6 sm:p-10"
          >
            <h3 className="font-serif text-[26px] font-normal leading-[1.2] text-ink sm:text-[30px]">
              Enviar mensagem
            </h3>
            <p className="mb-6 mt-2 text-[14.5px] text-muted">
              Escolha o assunto e, se quiser, deixe uma breve nota. Tudo é
              opcional.
            </p>

            <fieldset className="mb-5 border-0 p-0">
              <legend className="sr-only">Assunto do atendimento</legend>
              <div
                role="radiogroup"
                aria-label="Assunto do atendimento"
                className="flex flex-wrap gap-2"
              >
                {TRIAGE_CONTEXT_OPTIONS.map((option) => {
                  const isSelected = formValues.context === option;
                  return (
                    <button
                      key={option}
                      type="button"
                      role="radio"
                      aria-checked={isSelected}
                      onClick={() =>
                        setFormValues((prev) => ({ ...prev, context: option }))
                      }
                      className={`min-h-[42px] cursor-pointer border px-3.5 py-2 text-[13px] transition-[background-color,border-color,color,transform] duration-200 active:scale-[0.99] ${
                        isSelected
                          ? 'border-gold-dark bg-gold-dark font-semibold text-white'
                          : 'border-[#ddd7ca] bg-ivory text-ink hover:border-gold-dark hover:text-gold-dark'
                      }`}
                    >
                      {option}
                    </button>
                  );
                })}
              </div>
            </fieldset>

            <label className="mb-6 inline-flex min-h-[38px] cursor-pointer select-none items-center gap-2.5 text-[13.5px] text-[#45443e]">
              <input
                type="checkbox"
                checked={formValues.urgent}
                onChange={(event) =>
                  setFormValues((prev) => ({
                    ...prev,
                    urgent: event.target.checked,
                  }))
                }
                className="h-4 w-4 accent-gold-dark"
              />
              <span>
                Trata-se de situação urgente (flagrante, intimação ou medida
                iminente)
              </span>
            </label>

            <div className="space-y-4">
              <div>
                <label
                  htmlFor="triage-name"
                  className="mb-1.5 block text-[13px] font-medium text-[#53524c]"
                >
                  Seu nome <span className="text-muted">(opcional)</span>
                </label>
                <input
                  id="triage-name"
                  name="name"
                  type="text"
                  autoComplete="name"
                  value={formValues.name}
                  onChange={(event) =>
                    setFormValues((prev) => ({
                      ...prev,
                      name: event.target.value,
                    }))
                  }
                  placeholder="Como podemos chamar você?"
                  className="min-h-[46px] w-full rounded-none border border-[#ddd7ca] bg-ivory px-3.5 py-2.5 text-[14.5px] text-ink placeholder:text-[#76746b] outline-none transition-colors focus:border-gold-dark"
                />
              </div>

              <div>
                <label
                  htmlFor="triage-summary"
                  className="mb-1.5 block text-[13px] font-medium text-[#53524c]"
                >
                  Como podemos ajudar?{' '}
                  <span className="text-muted">(opcional)</span>
                </label>
                <textarea
                  id="triage-summary"
                  name="summary"
                  value={formValues.summary}
                  onChange={(event) =>
                    setFormValues((prev) => ({
                      ...prev,
                      summary: event.target.value,
                    }))
                  }
                  placeholder="Resumo breve da situação e da cidade ou comarca. Evite enviar documentos sensíveis agora."
                  className="min-h-[92px] w-full resize-y rounded-none border border-[#ddd7ca] bg-ivory px-3.5 py-2.5 text-[14.5px] text-ink placeholder:text-[#76746b] outline-none transition-colors focus:border-gold-dark"
                />
              </div>
            </div>

            <div className="mt-6">
              <a
                href={whatsappUrl}
                target="_blank"
                rel="noopener noreferrer"
                onClick={() =>
                  setFeedback('Abrindo canal direto com sua mensagem pronta.')
                }
                className="btn-curtain btn-curtain-dark inline-flex min-h-[48px] w-full items-center justify-center gap-2.5 whitespace-nowrap border border-gold-dark bg-gold-dark px-7 text-[13.5px] font-semibold text-white transition-colors duration-300 hover:border-gold-deep sm:w-auto"
              >
                <WhatsAppIcon className="h-[15px] w-[15px]" strokeWidth={1.7} />
                <span>Solicitar</span>
              </a>
            </div>

            <p className="mt-5 text-[12.5px] leading-[1.65] text-[#5e5c54]">
              Seus dados não são armazenados neste site. A mensagem é montada no
              seu navegador para que você revise antes do envio.
            </p>

            {feedback && (
              <p
                aria-live="polite"
                className="mt-2.5 text-[12.5px] font-medium text-gold-dark"
              >
                {feedback}
              </p>
            )}
          </form>
        </Reveal>
      </div>
    </section>
  );
}
