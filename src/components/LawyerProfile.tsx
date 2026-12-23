import { LAWYER_DETAILS, SITE_INFO } from '../data/siteContent';
import { Monogram } from './Monogram';
import { Reveal, RevealLine } from './Reveal';

export function LawyerProfile() {
  return (
    <section id="banca" className="bg-ivory py-[68px] md:py-[110px]">
      <div className="golden-container grid grid-cols-1 items-start gap-[42px] lg:grid-cols-[1fr_1.618fr] lg:gap-[68px]">
        <Reveal className="lg:sticky lg:top-28">
          <aside className="group relative max-w-[420px] border border-line bg-paper px-8 py-10 transition-[border-color,box-shadow] duration-500 hover:border-gold/55 hover:shadow-[0_20px_42px_-28px_rgba(39,39,34,0.14)] sm:px-10 sm:py-12 lg:max-w-none">
            <div className="text-gold" aria-hidden="true">
              <Monogram className="block h-auto w-[92px] transition-transform duration-500 ease-out group-hover:scale-[1.03]" />
            </div>
            <p className="mb-2 mt-7 font-serif text-[24px] font-normal leading-[1.25] text-ink">
              Tegner Moreira
              <br />
              {SITE_INFO.brandSubtitle}
            </p>
            <p className="m-0 text-[13.5px] leading-[1.6] text-muted">
              Atendimento presencial em Camboriú e Balneário Camboriú, com
              atuação interestadual e nos tribunais superiores.
            </p>
          </aside>
        </Reveal>

        <div>
          <Reveal delayMs={70}>
            <h2 className="text-balance font-serif text-[clamp(32px,4vw,46px)] font-normal leading-[1.14] tracking-[-0.035em] text-ink">
              {SITE_INFO.lawyerName}
            </h2>
            <p className="mb-6 mt-3 tabular-nums text-[14px] font-medium text-gold-dark">
              {SITE_INFO.role}
            </p>
            <p className="max-w-[640px] text-[16px] leading-[1.75] text-muted">
              À frente da área criminal na Tegner Moreira Advocacia, a{' '}
              {SITE_INFO.lawyerName} soma 11 anos de formação em Direito, com
              passagem como assessora jurídica em gabinete criminal,
              especialização em Direito Público e participação ativa em
              comissões da OAB/SC.
            </p>
            <p className="mt-4 max-w-[640px] text-[16px] leading-[1.75] text-muted">
              O atendimento é direto e voltado à compreensão cuidadosa de cada
              situação, unindo rigor técnico na defesa penal e atenção firme às
              prerrogativas da advocacia.
            </p>
          </Reveal>

          <RevealLine className="mt-9 bg-line" delayMs={110} />

          <dl className="m-0">
            {LAWYER_DETAILS.map((detail, index) => (
              <Reveal key={detail.term} delayMs={110 + index * 60}>
                <div className="grid grid-cols-1 gap-1.5 border-b border-line py-5 sm:grid-cols-[180px_1fr] sm:gap-6">
                  <dt className="font-serif text-[17px] font-normal text-ink">
                    {detail.term}
                  </dt>
                  <dd className="m-0 text-[14.5px] leading-[1.68] text-muted">
                    {detail.description}
                  </dd>
                </div>
              </Reveal>
            ))}
          </dl>
        </div>
      </div>
    </section>
  );
}
