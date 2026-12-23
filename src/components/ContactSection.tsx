import { useEffect, useMemo, useState } from 'react';
import {
  SITE_INFO,
  TRIAGE_CONTEXT_OPTIONS,
  TRIAGE_MOMENT_OPTIONS,
  type TriageContextOption,
  type TriageFormValues,
  buildMailtoUrl,
  buildTriageMessage,
  buildWhatsAppUrl,
} from '../data/siteContent';
import { copyToClipboard } from '../utils/clipboard';

interface ContactSectionProps {
  selectedTopic: TriageContextOption;
  selectionNonce: number;
  onNotify: (message: string) => void;
}

export function ContactSection({
  selectedTopic,
  selectionNonce,
  onNotify,
}: ContactSectionProps) {
  const [formValues, setFormValues] = useState<TriageFormValues>({
    context: selectedTopic,
    moment: TRIAGE_MOMENT_OPTIONS[1].label,
    name: '',
    city: '',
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
    setFeedback(`Assunto pré-selecionado: ${selectedTopic}.`);
  }, [selectedTopic, selectionNonce]);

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
      setFeedback('Não foi possível copiar automaticamente.');
      onNotify('Não foi possível copiar automaticamente.');
    }
  };

  return (
    <section
      id="contato"
      className="border-t border-line bg-ivory py-[76px] md:py-[105px]"
    >
      <div className="mx-auto grid w-[min(1160px,calc(100%-40px))] grid-cols-1 items-start gap-10 md:w-[min(1160px,calc(100%-56px))] lg:grid-cols-[0.78fr_1.22fr] lg:gap-[80px]">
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
                  className="min-h-[36px] shrink-0 cursor-pointer border border-line bg-transparent px-3 py-1.5 text-[12px] font-medium text-gold-dark transition-colors hover:border-gold-dark hover:bg-paper"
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
                  className="min-h-[36px] shrink-0 cursor-pointer border border-line bg-transparent px-3 py-1.5 text-[12px] font-medium text-gold-dark transition-colors hover:border-gold-dark hover:bg-paper"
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
            Selecione o assunto e preencha apenas o que desejar. A mensagem é
            organizada no seu navegador para revisão antes do envio.
          </p>

          <fieldset className="mb-5 border-0 p-0">
            <legend className="mb-2.5 text-[12px] font-semibold text-[#53524c]">
              Assunto
            </legend>
            <div
              role="radiogroup"
              aria-label="Assunto do atendimento"
              className="grid grid-cols-1 gap-2 sm:grid-cols-2"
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
                    className={`min-h-[44px] cursor-pointer border px-3.5 py-2 text-left text-[13px] transition-colors duration-150 ${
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

          <fieldset className="mb-5 border-0 p-0">
            <legend className="mb-2.5 text-[12px] font-semibold text-[#53524c]">
              Momento da demanda
            </legend>
            <div
              role="radiogroup"
              aria-label="Momento da demanda"
              className="grid grid-cols-1 gap-2 sm:grid-cols-3"
            >
              {TRIAGE_MOMENT_OPTIONS.map((option) => {
                const isSelected = formValues.moment === option.label;
                return (
                  <button
                    key={option.id}
                    type="button"
                    role="radio"
                    aria-checked={isSelected}
                    onClick={() =>
                      setFormValues((prev) => ({
                        ...prev,
                        moment: option.label,
                      }))
                    }
                    className={`flex min-h-[54px] cursor-pointer flex-col justify-center border px-3 py-2 text-left transition-colors duration-150 ${
                      isSelected
                        ? 'border-gold-dark bg-ivory text-ink ring-1 ring-inset ring-gold-dark'
                        : 'border-[#ddd7ca] bg-ivory/60 text-muted hover:border-gold-dark hover:text-ink'
                    }`}
                  >
                    <span
                      className={`text-[12px] font-semibold ${
                        isSelected ? 'text-gold-dark' : 'text-ink'
                      }`}
                    >
                      {option.label}
                    </span>
                    <span className="mt-0.5 text-[11px] leading-snug text-muted">
                      {option.hint}
                    </span>
                  </button>
                );
              })}
            </div>
          </fieldset>

          <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
            <div className="flex flex-col gap-1.5">
              <label
                htmlFor="triage-name"
                className="text-[12px] font-semibold text-[#53524c]"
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
                className="min-h-[46px] w-full rounded-none border border-[#ddd7ca] bg-ivory px-3.5 py-2.5 text-[14px] text-ink placeholder:text-[#76746b] outline-none transition-colors focus:border-gold-dark"
              />
            </div>

            <div className="flex flex-col gap-1.5">
              <label
                htmlFor="triage-city"
                className="text-[12px] font-semibold text-[#53524c]"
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
                className="min-h-[46px] w-full rounded-none border border-[#ddd7ca] bg-ivory px-3.5 py-2.5 text-[14px] text-ink placeholder:text-[#76746b] outline-none transition-colors focus:border-gold-dark"
              />
            </div>

            <div className="flex flex-col gap-1.5 sm:col-span-2">
              <label
                htmlFor="triage-summary"
                className="text-[12px] font-semibold text-[#53524c]"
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
                className="min-h-[96px] w-full resize-y rounded-none border border-[#ddd7ca] bg-ivory px-3.5 py-2.5 text-[14px] text-ink placeholder:text-[#76746b] outline-none transition-colors focus:border-gold-dark"
              />
            </div>
          </div>

          <div className="mt-5 border border-line bg-ivory p-4">
            <div className="mb-2 flex items-center justify-between gap-3">
              <span className="text-[11px] font-bold uppercase tracking-[0.12em] text-gold-dark">
                Prévia da mensagem preparada
              </span>
              <button
                type="button"
                onClick={handleCopyPreparedMessage}
                className="cursor-pointer text-[12px] font-semibold text-gold-dark underline-offset-4 hover:text-ink hover:underline"
              >
                Copiar texto
              </button>
            </div>
            <pre className="m-0 whitespace-pre-wrap font-sans text-[13px] leading-[1.6] text-[#45443e]">
              {preparedMessage}
            </pre>
          </div>

          <div className="mt-5 flex flex-col gap-2.5 sm:flex-row sm:flex-wrap">
            <a
              href={whatsappUrl}
              target="_blank"
              rel="noopener noreferrer"
              onClick={() =>
                setFeedback('Abrindo o WhatsApp com a mensagem preparada.')
              }
              className="inline-flex min-h-[48px] items-center justify-center gap-2 whitespace-nowrap border border-gold-dark bg-gold-dark px-5 text-[13px] font-semibold text-white transition-colors duration-200 hover:border-gold-deep hover:bg-gold-deep"
            >
              Continuar pelo WhatsApp <span aria-hidden="true">↗</span>
            </a>

            <a
              href={mailtoUrl}
              onClick={() =>
                setFeedback('Abrindo seu aplicativo de e-mail com a mensagem.')
              }
              className="inline-flex min-h-[48px] items-center justify-center gap-2 whitespace-nowrap border border-gold-dark px-5 text-[13px] font-semibold text-gold-dark transition-colors duration-200 hover:bg-gold-dark hover:text-white"
            >
              Enviar por e-mail
            </a>
          </div>

          <p className="mt-4 text-[12px] leading-[1.65] text-[#5e5c54]">
            <strong className="font-semibold text-ink">Privacidade:</strong>{' '}
            este formulário não armazena nem transmite os dados por conta
            própria. Ao escolher um canal, as informações serão inseridas em uma
            mensagem para você revisar antes do envio. Evite compartilhar
            documentos ou detalhes sensíveis no primeiro contato.
          </p>

          <p
            aria-live="polite"
            className="mt-2.5 min-h-[18px] text-[12px] font-medium text-gold-dark"
          >
            {feedback}
          </p>
        </form>
      </div>
    </section>
  );
}
