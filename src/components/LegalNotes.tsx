import { useEffect, useRef, useState } from 'react';
import { X } from 'lucide-react';
import {
  LEGAL_NOTES,
  SITE_INFO,
  type LegalNote,
  type TriageContextOption,
} from '../data/siteContent';

interface LegalNotesProps {
  onSelectTopic: (topic: TriageContextOption) => void;
}

export function LegalNotes({ onSelectTopic }: LegalNotesProps) {
  const [activeNote, setActiveNote] = useState<LegalNote | null>(null);
  const closeButtonRef = useRef<HTMLButtonElement | null>(null);
  const lastTriggerRef = useRef<HTMLButtonElement | null>(null);

  useEffect(() => {
    if (!activeNote) {
      return;
    }

    const previousOverflow = document.body.style.overflow;
    document.body.style.overflow = 'hidden';
    closeButtonRef.current?.focus();

    const handleKeyDown = (event: KeyboardEvent) => {
      if (event.key === 'Escape') {
        setActiveNote(null);
      }
    };

    window.addEventListener('keydown', handleKeyDown);

    return () => {
      document.body.style.overflow = previousOverflow;
      window.removeEventListener('keydown', handleKeyDown);
      lastTriggerRef.current?.focus();
    };
  }, [activeNote]);

  const handleOpenNote = (
    note: LegalNote,
    trigger: HTMLButtonElement | null,
  ) => {
    lastTriggerRef.current = trigger;
    setActiveNote(note);
  };

  const handleConsultFromNote = (topic: TriageContextOption) => {
    setActiveNote(null);
    window.setTimeout(() => {
      onSelectTopic(topic);
    }, 60);
  };

  return (
    <section id="notas" className="bg-paper py-[76px] md:py-[105px]">
      <div className="mx-auto w-[min(1160px,calc(100%-40px))] md:w-[min(1160px,calc(100%-56px))]">
        <div className="mb-9 flex flex-col justify-between gap-4 md:mb-[53px] lg:flex-row lg:items-end lg:gap-9">
          <div className="max-w-[720px]">
            <p className="mb-3 text-[11px] font-bold uppercase tracking-[0.15em] text-gold-dark">
              Conteúdo informativo
            </p>
            <h2 className="text-balance font-serif text-[clamp(32px,4.3vw,49px)] font-normal leading-[1.16] tracking-[-0.035em] text-ink">
              Temas relevantes à defesa criminal.
            </h2>
            <p className="mt-[18px] max-w-[610px] text-[16px] text-muted">
              Notas introdutórias sobre investigação defensiva, atuação nos
              tribunais e prerrogativas profissionais.
            </p>
          </div>

          <a
            href={SITE_INFO.instagramUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex shrink-0 items-center gap-2 whitespace-nowrap text-[13px] font-semibold text-gold-dark underline-offset-4 transition-colors hover:underline"
          >
            Acompanhar {SITE_INFO.instagramHandle}{' '}
            <span aria-hidden="true">↗</span>
          </a>
        </div>

        <div className="grid grid-cols-1 items-stretch gap-3.5 lg:grid-cols-3 lg:gap-[22px]">
          {LEGAL_NOTES.map((note) => (
            <article
              key={note.id}
              className="flex flex-col justify-between border border-line bg-ivory p-6 transition-colors duration-200 hover:border-gold/70 lg:px-[27px] lg:pb-6 lg:pt-7"
            >
              <div>
                <p className="mb-5 text-[11px] font-bold uppercase tracking-[0.13em] text-gold-dark">
                  <span>{note.category}</span>
                  <span aria-hidden="true" className="mx-2 text-muted/60">
                    ·
                  </span>
                  <span className="font-medium normal-case tracking-normal text-muted">
                    {note.readingTime}
                  </span>
                </p>
                <h3 className="mb-3 font-serif text-[23px] font-normal leading-[1.25] text-ink">
                  {note.title}
                </h3>
                <p className="text-[14px] text-muted">{note.summary}</p>
              </div>

              <div className="mt-7 border-t border-line pt-4">
                <button
                  type="button"
                  onClick={(event) => handleOpenNote(note, event.currentTarget)}
                  className="flex min-h-[36px] w-full cursor-pointer items-center justify-between gap-3 text-left text-[12px] font-bold text-gold-dark transition-colors hover:text-ink"
                >
                  <span>Consultar nota completa</span>
                  <span aria-hidden="true" className="text-[15px] leading-none">
                    →
                  </span>
                </button>
              </div>
            </article>
          ))}
        </div>
      </div>

      {activeNote && (
        <div
          role="dialog"
          aria-modal="true"
          aria-labelledby="note-modal-title"
          className="fixed inset-0 z-[90] flex items-center justify-center bg-ink/45 p-4 backdrop-blur-[2px] sm:p-6"
          onClick={(event) => {
            if (event.target === event.currentTarget) {
              setActiveNote(null);
            }
          }}
        >
          <div className="max-h-[88vh] w-full max-w-[640px] overflow-y-auto border border-line bg-ivory p-6 shadow-[0_24px_60px_rgba(39,39,34,0.2)] sm:p-10">
            <div className="flex items-start justify-between gap-4 border-b border-line pb-5">
              <div>
                <p className="text-[11px] font-bold uppercase tracking-[0.14em] text-gold-dark">
                  <span>{activeNote.category}</span>
                  <span aria-hidden="true" className="mx-2 text-muted/60">
                    ·
                  </span>
                  <span className="font-medium normal-case tracking-normal text-muted">
                    {activeNote.readingTime}
                  </span>
                </p>
                <h3
                  id="note-modal-title"
                  className="mt-2.5 text-balance font-serif text-[26px] font-normal leading-[1.2] text-ink sm:text-[31px]"
                >
                  {activeNote.title}
                </h3>
              </div>

              <button
                ref={closeButtonRef}
                type="button"
                aria-label="Fechar leitura da nota"
                onClick={() => setActiveNote(null)}
                className="grid h-10 w-10 shrink-0 cursor-pointer place-items-center border border-line text-ink transition-colors hover:border-gold-dark hover:text-gold-dark"
              >
                <X className="h-4 w-4" strokeWidth={1.6} aria-hidden="true" />
              </button>
            </div>

            <div className="mt-6 max-w-[65ch] space-y-4 text-[15px] leading-[1.82] text-[#45443e]">
              {activeNote.paragraphs.map((paragraph, index) => (
                <p key={index}>{paragraph}</p>
              ))}
            </div>

            <div className="mt-8 flex flex-col items-start justify-between gap-4 border-t border-line pt-5 sm:flex-row sm:items-center">
              <p className="text-[12px] text-muted">
                Nota de caráter exclusivamente informativo · {SITE_INFO.oab}
              </p>
              <button
                type="button"
                onClick={() => handleConsultFromNote(activeNote.triageContext)}
                className="inline-flex min-h-[42px] shrink-0 cursor-pointer items-center gap-2 whitespace-nowrap border border-gold-dark bg-gold-dark px-4 text-[12px] font-semibold text-white transition-colors hover:border-gold-deep hover:bg-gold-deep"
              >
                Orientação sobre este tema <span aria-hidden="true">→</span>
              </button>
            </div>
          </div>
        </div>
      )}
    </section>
  );
}
