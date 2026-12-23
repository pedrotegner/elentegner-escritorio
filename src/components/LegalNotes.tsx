import { useState } from 'react';
import { LEGAL_NOTES, SITE_INFO } from '../data/siteContent';

export function LegalNotes() {
  const [openIds, setOpenIds] = useState<Record<string, boolean>>({});

  const toggleNote = (id: string) => {
    setOpenIds((prev) => ({
      ...prev,
      [id]: !prev[id],
    }));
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

        <div className="grid grid-cols-1 items-start gap-3.5 lg:grid-cols-3 lg:gap-[22px]">
          {LEGAL_NOTES.map((note) => {
            const isOpen = Boolean(openIds[note.id]);
            const panelId = `note-panel-${note.id}`;

            return (
              <article
                key={note.id}
                className="flex flex-col border border-line bg-ivory p-6 lg:px-[27px] lg:pb-6 lg:pt-7"
              >
                <p className="mb-5 text-[11px] font-bold uppercase tracking-[0.13em] text-gold-dark">
                  {note.category}
                </p>
                <h3 className="mb-3 font-serif text-[23px] font-normal leading-[1.25] text-ink lg:min-h-[62px]">
                  {note.title}
                </h3>
                <p className="text-[14px] text-muted lg:min-h-[68px]">
                  {note.summary}
                </p>

                <div className="mt-6 border-t border-line pt-4">
                  <button
                    type="button"
                    aria-expanded={isOpen}
                    aria-controls={panelId}
                    onClick={() => toggleNote(note.id)}
                    className="flex w-full cursor-pointer items-center justify-between gap-3 py-1 text-left text-[12px] font-bold text-gold-dark transition-colors hover:text-ink"
                  >
                    <span>{isOpen ? 'Recolher nota' : 'Consultar nota'}</span>
                    <span
                      aria-hidden="true"
                      className="text-[18px] font-normal leading-none"
                    >
                      {isOpen ? '−' : '+'}
                    </span>
                  </button>

                  {isOpen && (
                    <div
                      id={panelId}
                      className="space-y-3 pt-3.5 text-[13px] leading-[1.7] text-muted"
                    >
                      {note.paragraphs.map((paragraph, idx) => (
                        <p key={idx}>{paragraph}</p>
                      ))}
                    </div>
                  )}
                </div>
              </article>
            );
          })}
        </div>
      </div>
    </section>
  );
}
