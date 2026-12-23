import { useMemo, useState } from 'react';
import {
  SITE_INFO,
  TRIAGE_CONTEXT_OPTIONS,
  type TriageFormValues,
  buildMailtoUrl,
  buildTriageMessage,
  buildWhatsAppUrl,
} from '../data/siteContent';
import { copyToClipboard } from '../utils/clipboard';

interface ContactSectionProps {
  onNotify: (message: string) => void;
}

export function ContactSection({ onNotify }: ContactSectionProps) {
  const [formValues, setFormValues] = useState<TriageFormValues>({
    context: TRIAGE_CONTEXT_OPTIONS[0],
    name: '',
    city: '',
    summary: '',
  });
  const [showPreview, setShowPreview] = useState(false);
  const [feedback, setFeedback] = useState('');

  const preparedMessage = useMemo(
    () => buildTriageMessage(formValues),
    [formValues],
  );

  const whatsappUrl = useMemo(
    () => buildWhatsAppUrl(preparedMessage),
    [preparedMessage],
  );

  const mailtoUrl = useMemo(
    () => buildMailtoUrl(preparedMessage),
    [preparedMessage],
  );

  const handleCopy = async (value: string, successLabel: string) => {
    const copied = await copyToClipboard(value);
    if (copied) {
      onNotify(successLabel);
    } else {
      onNotify('Não foi possível copiar automaticamente.');
    }
  };

  const handleCopyPreparedMessage = async () => {
    const copied = await copyToClipboard(preparedMessage);
    if (copied) {
      setFeedback('Mensagem preparada copiada para a área de transferência.');
      onNotify('Mensagem copiada.');
    } else {
      setFeedback('Não foi possível copiar automaticamente. Use a prévia acima.');
      onNotify('Não foi possível copiar automaticamente.');
    }
  };

  return (
    <section
      id="contato"
      className="border-t border-line bg-ivory py-[76px] md:py-[105px]"
    >
      <div className="mx-auto grid w-[min(1160px,calc(100%-40px))] grid-cols-1 items-start gap-10 md:w-[min(1160px,calc(100%-56px))] lg:grid-cols-[0.8fr_1.2fr] lg:gap-[85px]">
        <div>
          <p className="mb-3 text-[11px] font-bold uppercase tracking-[0.15em] text-gold-dark">
            Contato
          </p>
          <h2 className="text-balance font-serif text-[clamp(32px,4.3vw,49px)] font-normal leading-[1.16] tracking-[-0.035em] text-ink">
            Converse diretamente com a advogada.
          </h2>
          <p className="mt-4 max-w-[400px] text-[15px] text-muted">
            Para informações sobre atendimento, entre em contato por um dos
            canais abaixo. O primeiro contato pode ser breve; os detalhes serão
            tratados conforme a orientação profissional.
          </p>

          <div className="mt-8 border-t border-line">
            <div className="border-b border-line py-[17px]">
              <span className="mb-1.5 block text-[11px] font-bold uppercase tracking-[0.13em] text-gold-dark">
                WhatsApp / Telefone
              </span>
              <div className="flex items-center justify-between gap-3">
                <a
                  href={`https://wa.me/${SITE_INFO.phoneDigits}`}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="font-serif text-[22px] tabular-nums text-ink transition-colors hover:text-gold-dark sm:text-[25px]"
                >
                  {SITE_INFO.phoneDisplay}
                </a>
                <button
                  type="button"
                  onClick={() =>
                    handleCopy(SITE_INFO.phoneDisplay, 'Telefone copiado.')
                  }
                  className="shrink-0 cursor-pointer border border-line bg-transparent px-2.5 py-1.5 text-[11px] font-medium text-gold-dark transition-colors hover:border-gold hover:bg-paper"
                >
                  Copiar
                </button>
              </div>
            </div>

            <div className="border-b border-line py-[17px]">
              <span className="mb-1.5 block text-[11px] font-bold uppercase tracking-[0.13em] text-gold-dark">
                E-mail
              </span>
              <div className="flex items-start justify-between gap-3 sm:items-center">
                <a
                  href={`mailto:${SITE_INFO.email}`}
                  className="break-all text-[14px] text-ink transition-colors hover:text-gold-dark"
                >
                  {SITE_INFO.email}
                </a>
                <button
                  type="button"
                  onClick={() => handleCopy(SITE_INFO.email, 'E-mail copiado.')}
                  className="shrink-0 cursor-pointer border border-line bg-transparent px-2.5 py-1.5 text-[11px] font-medium text-gold-dark transition-colors hover:border-gold hover:bg-paper"
                >
                  Copiar
                </button>
              </div>
            </div>

            <div className="border-b border-line py-[17px]">
              <span className="mb-1.5 block text-[11px] font-bold uppercase tracking-[0.13em] text-gold-dark">
                Instagram
              </span>
              <a
                href={SITE_INFO.instagramUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="text-[14px] text-ink transition-colors hover:text-gold-dark"
              >
                {SITE_INFO.instagramHandle} <span aria-hidden="true">↗</span>
              </a>
            </div>
          </div>

          <div className="mt-5 text-[14px] text-muted">
            <strong className="font-semibold text-ink">
              Localização e atendimento
            </strong>
            <br />
            {SITE_INFO.locationFull}
            <br />
            <a
              href={SITE_INFO.mapsUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="mt-2 inline-block text-[12px] font-bold text-gold-dark underline-offset-4 hover:underline"
            >
              Ver localização no Google Maps <span aria-hidden="true">↗</span>
            </a>
          </div>
        </div>

        <form
          onSubmit={(event) => event.preventDefault()}
          className="border border-line bg-paper p-5 sm:p-9"
        >
          <h3 className="font-serif text-[29px] font-normal text-ink">
            Solicitar atendimento
          </h3>
          <p className="mb-6 mt-2 text-[14px] text-muted">
            Preencha os campos que desejar. Uma mensagem será preparada para
            envio pelo canal escolhido.
          </p>

          <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
            <div className="flex flex-col gap-1.5 sm:col-span-2">
              <label
                htmlFor="triage-context"
                className="text-[12px] font-semibold text-[#605f57]"
              >
                Assunto
              </label>
              <select
                id="triage-context"
                name="context"
                value={formValues.context}
                onChange={(event) =>
                  setFormValues((prev) => ({
                    ...prev,
                    context: event.target.value,
                  }))
                }
                className="min-h-[46px] w-full rounded-none border border-[#ddd7ca] bg-ivory px-3.5 py-2.5 text-[14px] text-ink outline-none transition-colors focus:border-gold"
              >
                {TRIAGE_CONTEXT_OPTIONS.map((option) => (
                  <option key={option} value={option}>
                    {option}
                  </option>
                ))}
              </select>
            </div>

            <div className="flex flex-col gap-1.5">
              <label
                htmlFor="triage-name"
                className="text-[12px] font-semibold text-[#605f57]"
              >
                Nome (opcional)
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
                className="min-h-[46px] w-full rounded-none border border-[#ddd7ca] bg-ivory px-3.5 py-2.5 text-[14px] text-ink placeholder:text-[#a29f95] outline-none transition-colors focus:border-gold"
              />
            </div>

            <div className="flex flex-col gap-1.5">
              <label
                htmlFor="triage-city"
                className="text-[12px] font-semibold text-[#605f57]"
              >
                Cidade ou comarca (opcional)
              </label>
              <input
                id="triage-city"
                name="city"
                type="text"
                autoComplete="address-level2"
                value={formValues.city}
                onChange={(event) =>
                  setFormValues((prev) => ({
                    ...prev,
                    city: event.target.value,
                  }))
                }
                placeholder="Ex.: Camboriú / SC"
                className="min-h-[46px] w-full rounded-none border border-[#ddd7ca] bg-ivory px-3.5 py-2.5 text-[14px] text-ink placeholder:text-[#a29f95] outline-none transition-colors focus:border-gold"
              />
            </div>

            <div className="flex flex-col gap-1.5 sm:col-span-2">
              <label
                htmlFor="triage-summary"
                className="text-[12px] font-semibold text-[#605f57]"
              >
                Breve mensagem (opcional)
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
                placeholder="Conte brevemente como podemos ajudar. Evite inserir dados sensíveis neste primeiro contato."
                className="min-h-[100px] w-full resize-y rounded-none border border-[#ddd7ca] bg-ivory px-3.5 py-2.5 text-[14px] text-ink placeholder:text-[#a29f95] outline-none transition-colors focus:border-gold"
              />
            </div>
          </div>

          <div className="mt-5 flex flex-col gap-2.5 sm:flex-row sm:flex-wrap">
            <a
              href={whatsappUrl}
              target="_blank"
              rel="noopener noreferrer"
              onClick={() =>
                setFeedback('Abrindo o WhatsApp com a mensagem preparada.')
              }
              className="inline-flex min-h-[48px] items-center justify-center gap-2 whitespace-nowrap border border-gold bg-gold px-5 text-[13px] font-semibold text-white transition-colors duration-200 hover:border-gold-dark hover:bg-gold-dark"
            >
              Continuar pelo WhatsApp <span aria-hidden="true">↗</span>
            </a>

            <a
              href={mailtoUrl}
              onClick={() =>
                setFeedback('Abrindo seu aplicativo de e-mail com a mensagem.')
              }
              className="inline-flex min-h-[48px] items-center justify-center gap-2 whitespace-nowrap border border-gold px-5 text-[13px] font-semibold text-gold-dark transition-colors duration-200 hover:bg-gold hover:text-white"
            >
              Enviar por e-mail
            </a>

            <button
              type="button"
              onClick={handleCopyPreparedMessage}
              className="inline-flex min-h-[48px] cursor-pointer items-center justify-center whitespace-nowrap border border-line-strong bg-ivory px-4 text-[13px] font-medium text-[#53524c] transition-colors duration-200 hover:border-gold hover:text-gold-dark"
            >
              Copiar mensagem
            </button>
          </div>

          <div className="mt-4 border-t border-line pt-3.5">
            <button
              type="button"
              aria-expanded={showPreview}
              aria-controls="triage-message-preview"
              onClick={() => setShowPreview((prev) => !prev)}
              className="cursor-pointer text-[12px] font-semibold text-gold-dark underline-offset-4 hover:underline"
            >
              {showPreview
                ? 'Ocultar prévia da mensagem'
                : 'Revisar mensagem preparada antes de enviar'}
            </button>

            {showPreview && (
              <pre
                id="triage-message-preview"
                className="mt-3 whitespace-pre-wrap border border-line bg-ivory p-3.5 font-sans text-[13px] leading-[1.6] text-[#45443e]"
              >
                {preparedMessage}
              </pre>
            )}
          </div>

          <p className="mt-4 text-[12px] leading-[1.65] text-[#66645c]">
            <strong className="font-semibold text-[#5c5a52]">
              Privacidade:
            </strong>{' '}
            este formulário não armazena nem transmite os dados por conta
            própria. Ao escolher um canal, as informações serão inseridas em uma
            mensagem para você revisar antes do envio. Evite compartilhar
            documentos ou detalhes sensíveis no primeiro contato.
          </p>

          <p
            aria-live="polite"
            className="mt-2.5 min-h-[18px] text-[12px] text-gold-dark"
          >
            {feedback}
          </p>
        </form>
      </div>
    </section>
  );
}
