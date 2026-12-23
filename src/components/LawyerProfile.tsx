import { LAWYER_DETAILS, SITE_INFO } from '../data/siteContent';
import { Monogram } from './Monogram';

export function LawyerProfile() {
  return (
    <section id="banca" className="bg-ivory py-[76px] md:py-[105px]">
      <div className="mx-auto grid w-[min(1160px,calc(100%-40px))] grid-cols-1 items-start gap-10 md:w-[min(1160px,calc(100%-56px))] lg:grid-cols-[0.8fr_1.2fr] lg:gap-[90px]">
        <aside className="relative max-w-[420px] border border-line bg-paper px-8 py-10 sm:px-[38px] sm:py-[43px] lg:max-w-none">
          <div className="text-gold" aria-hidden="true">
            <Monogram className="block h-auto w-[95px]" />
          </div>
          <h3 className="mb-1.5 mt-7 font-serif text-[24px] font-normal leading-[1.25] text-ink">
            Tegner Moreira
            <br />
            {SITE_INFO.brandSubtitle}
          </h3>
          <p className="text-[13px] text-muted">
            Atendimento em Camboriú e Balneário Camboriú, com atuação
            interestadual.
          </p>
        </aside>

        <div>
          <p className="mb-3 text-[11px] font-bold uppercase tracking-[0.15em] text-gold-dark">
            A advogada
          </p>
          <h2 className="text-balance font-serif text-[clamp(32px,4vw,46px)] font-normal leading-[1.15] tracking-[-0.035em] text-ink">
            {SITE_INFO.lawyerName}
          </h2>
          <p className="mb-[22px] mt-3 tabular-nums text-[12px] font-bold uppercase tracking-[0.1em] text-gold-dark">
            {SITE_INFO.role}
          </p>
          <p className="max-w-[650px] text-[15px] text-muted">
            A Tegner Moreira Advocacia Criminal tem à frente a{' '}
            {SITE_INFO.lawyerName}, que reúne mais de uma década de atividade
            jurídica, vivência como assessora em gabinete criminal,
            especialização em Direito Público e participação ativa em comissões
            da OAB/SC.
          </p>
          <p className="mt-4 max-w-[650px] text-[15px] text-muted">
            O atendimento é direto e voltado à compreensão cuidadosa de cada
            situação, com atuação na defesa criminal e atenção às prerrogativas
            da advocacia.
          </p>

          <dl className="mt-8 border-t border-line">
            {LAWYER_DETAILS.map((detail) => (
              <div
                key={detail.term}
                className="grid grid-cols-1 gap-1.5 border-b border-line py-[17px] sm:grid-cols-[165px_1fr] sm:gap-5"
              >
                <dt className="text-[11px] font-bold uppercase tracking-[0.12em] text-gold-dark">
                  {detail.term}
                </dt>
                <dd className="m-0 text-[14px] text-[#504f48]">
                  {detail.description}
                </dd>
              </div>
            ))}
          </dl>
        </div>
      </div>
    </section>
  );
}
