import { useEffect, useRef, useState } from 'react';
import { X } from 'lucide-react';
import {
  LEGAL_NOTES,
  SITE_INFO,
  type LegalNote,
  type TriageContextOption,
} from '../data/siteContent';
import { Reveal, RevealLine } from './Reveal';

interface LegalNotesProps {
  onSelectTopic: (topic: TriageContextOption) => void;
}

export function LegalNotes({ onSelectTopic }: LegalNotesProps) {
  const [activeNote, setActiveNote] = useState<LegalNote | null>(null);
  const closeButtonRef = useRef<HTMLButtonElement | null>(null);
  const lastTriggerRef = useRef<HTMLButtonElement | null>(null);

  const [leadNote, ...secondaryNotes] = LEGAL_NOTES;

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
    <section id="notas" className="bg-paper py-[68px] md:py-[110px]">
      <div className="golden-container">
        <Reveal className="mb-[42px] grid grid-cols-1 items-end gap-[26px] lg:mb-[58px] lg:grid-cols-[1.618fr_1fr] lg:gap-[68px]">
          <h2 className="text-balance font-serif text-[clamp(30px,4vw,46px)] font-normal leading-[1.14] tracking-[-0.035em] text-ink">
            Temas relevantes à defesa criminal.
          </h2>
          <p className="m-0 text-[15px] leading-[1.7] text-muted">
            Notas introdutórias sobre investigação defensiva, atuação nos
            tribunais superiores e prerrogativas profissionais.
          </p>
        </Reveal>

        <RevealLine className="bg-line" />

        {/* Asymmetric Golden Ratio Editorial Broadsheet (61.8% lead / 38.2% companion notes) */}
        <div className="grid grid-cols-1 gap-0 border-b border-line lg:grid-cols-[1.618fr_1fr]">
          {/* Lead Editorial Note (61.8%) */}
          {leadNote && (
            <Reveal className="flex flex-col justify-between py-8 lg:border-r lg:border-line lg:py-11 lg:pr-[54px]">
              <article className="group flex h-full flex-col justify-between">
                <div>
                  <p className="mb-4 text-[13px] font-medium text-gold-dark">
                    <span>{leadNote.category}</span>
                    <span aria-hidden="true" className="mx-2 text-muted/60">
                      ·
                    </span>
                    <span className="text-muted">{leadNote.readingTime}</span>
                  </p>
                  <h3 className="text-balance font-serif text-[clamp(26px,3.2vw,36px)] font-normal leading-[1.18] tracking-[-0.025em] text-ink transition-colors duration-200 group-hover:text-gold-dark">
                    {leadNote.title}
                  </h3>
                  <p className="mt-5 max-w-[58ch] text-[16px] leading-[1.78] text-muted">
                    {leadNote.summary}
                  </p>
                  <p className="mt-4 max-w-[58ch] text-[15px] leading-[1.75] text-[#55544d]">
                    {leadNote.paragraphs[0]}
                  </p>
                </div>

                <div className="mt-8">
                  <button
                    type="button"
                    onClick={(event) =>
                      handleOpenNote(leadNote, event.currentTarget)
                    }
                    className="group/btn inline-flex min-h-[42px] cursor-pointer items-center gap-2.5 text-[13.5px] font-semibold text-gold-dark transition-colors hover:text-ink"
                  >
                    <span>Ler nota completa</span>
                    <span
                      aria-hidden="true"
                      className="transition-transform duration-300 ease-out group-hover/btn:translate-x-1"
                    >
                      →
                    </span>
                  </button>
                </div>
              </article>
            </Reveal>
          )}

          {/* Stacked Companion Notes (38.2%) */}
          <div className="flex flex-col border-t border-line lg:border-t-0">
            {secondaryNotes.map((note, index) => (
              <Reveal
                key={note.id}
                delayMs={(index + 1) * 90}
                className={`flex flex-1 flex-col justify-between py-8 lg:pl-[46px] ${
                  index === 0 ? 'border-b border-line' : ''
                }`}
              >
                <article className="group flex h-full flex-col justify-between">
                  <div>
                    <p className="mb-3 text-[13px] font-medium text-gold-dark">
                      <span>{note.category}</span>
                      <span aria-hidden="true" className="mx-2 text-muted/60">
                        ·
                      </span>
                      <span className="text-muted">{note.readingTime}</span>
                    </p>
                    <h3 className="font-serif text-[23px] font-normal leading-[1.24] text-ink transition-colors duration-200 group-hover:text-gold-dark">
                      {note.title}
                    </h3>
                    <p className="mt-3 text-[14.5px] leading-[1.68] text-muted">
                      {note.summary}
                    </p>
                  </div>

                  <div className="mt-6">
                    <button
                      type="button"
                      onClick={(event) =>
                        handleOpenNote(note, event.currentTarget)
                      }
                      className="group/btn inline-flex min-h-[38px] cursor-pointer items-center gap-2 text-[13px] font-semibold text-gold-dark transition-colors hover:text-ink"
                    >
                      <span>Consultar nota</span>
                      <span
                        aria-hidden="true"
                        className="transition-transform duration-300 ease-out group-hover/btn:translate-x-1"
                      >
                        →
                      </span>
                    </button>
                  </div>
                </article>
              </Reveal>
            ))}
          </div>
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
          <div className="animate-modal-reveal max-h-[88vh] w-full max-w-[640px] overflow-y-auto border border-line bg-ivory p-6 shadow-[0_24px_60px_rgba(39,39,34,0.22)] sm:p-10">
            <div className="flex items-start justify-between gap-4 border-b border-line pb-5">
              <div>
                <p className="text-[13px] font-medium text-gold-dark">
                  <span>{activeNote.category}</span>
                  <span aria-hidden="true" className="mx-2 text-muted/60">
                    ·
                  </span>
                  <span className="text-muted">{activeNote.readingTime}</span>
                </p>
                <h3
                  id="note-modal-title"
                  className="mt-2.5 text-balance font-serif text-[26px] font-normal leading-[1.2] text-ink sm:text-[32px]"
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

            <div className="mt-6 max-w-[65ch] space-y-4 text-[15.5px] leading-[1.82] text-[#45443e]">
              {activeNote.paragraphs.map((paragraph, index) => (
                <p key={index}>{paragraph}</p>
              ))}
            </div>

            <div className="mt-8 flex flex-col items-start justify-between gap-4 border-t border-line pt-5 sm:flex-row sm:items-center">
              <p className="text-[12.5px] text-muted">
                Conteúdo informativo · {SITE_INFO.oab}
              </p>
              <button
                type="button"
                onClick={() => handleConsultFromNote(activeNote.triageContext)}
                className="btn-curtain btn-curtain-dark inline-flex min-h-[42px] shrink-0 cursor-pointer items-center gap-2 whitespace-nowrap border border-gold-dark bg-gold-dark px-4 text-[12.5px] font-semibold text-white transition-colors hover:border-gold-deep"
              >
                <span>Orientação sobre este tema</span>
                <span aria-hidden="true">→</span>
              </button>
            </div>
          </div>
        </div>
      )}
    </section>
  );
}
