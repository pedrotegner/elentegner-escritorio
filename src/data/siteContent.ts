export interface NavItem {
  id: string;
  label: string;
  href: string;
}

export interface CredentialItem {
  label: string;
  value: string;
}

export interface PracticeArea {
  number: string;
  title: string;
  description: string;
  scope: string[];
  triageContext: TriageContextOption;
}

export interface ApproachStep {
  number: string;
  title: string;
  description: string;
}

export interface LawyerDetail {
  term: string;
  description: string;
}

export interface LegalNote {
  id: string;
  category: string;
  readingTime: string;
  title: string;
  summary: string;
  paragraphs: string[];
  triageContext: TriageContextOption;
}

export interface FaqItem {
  id: string;
  question: string;
  answer: string;
}

export const TRIAGE_CONTEXT_OPTIONS = [
  'Investigação / Delegacia',
  'Ação Penal em Curso',
  'Habeas Corpus / STJ / STF',
  'Execução Penal (SEEU)',
  'Atuação Preventiva',
  'Outro assunto',
] as const;

export type TriageContextOption = (typeof TRIAGE_CONTEXT_OPTIONS)[number];

export const TRIAGE_MOMENT_OPTIONS = [
  {
    id: 'urgente',
    label: 'Situação urgente',
    hint: 'Flagrante, intimação ou medida iminente',
  },
  {
    id: 'andamento',
    label: 'Processo em andamento',
    hint: 'Ação penal, recurso ou execução',
  },
  {
    id: 'preventiva',
    label: 'Orientação preventiva',
    hint: 'Consulta ou análise prévia',
  },
] as const;

export type TriageMomentLabel = (typeof TRIAGE_MOMENT_OPTIONS)[number]['label'];

export interface TriageFormValues {
  context: TriageContextOption;
  moment: TriageMomentLabel;
  name: string;
  city: string;
  summary: string;
}

export const SITE_INFO = {
  brandName: 'TEGNER MOREIRA',
  brandSubtitle: 'Advocacia Criminal',
  lawyerName: 'Dra. Elen Cristina Tegner Moreira',
  lawyerNameLines: ['Dra. Elen Cristina', 'Tegner Moreira'] as const,
  oab: 'OAB/SC 41.438',
  role: 'Sócia fundadora · OAB/SC 41.438',
  locationShort: 'Camboriú · Santa Catarina',
  locationFull:
    'Camboriú e Balneário Camboriú, Santa Catarina. Atendimento presencial na região e online em todo o Brasil.',
  phoneDisplay: '(47) 99699-4987',
  phoneDigits: '5547996994987',
  email: 'elencristina.advogada@gmail.com',
  instagramHandle: '@tegner.elen',
  instagramUrl: 'https://www.instagram.com/tegner.elen/',
  mapsUrl: 'https://maps.app.goo.gl/o2FZJ9FsdPk3cugPA',
  defaultWhatsAppMessage:
    'Olá, Dra. Elen. Gostaria de solicitar um atendimento.',
  oabNotice:
    'Conteúdo informativo, nos termos do Provimento nº 205/2021 do CFOAB.',
} as const;

export const NAV_ITEMS: NavItem[] = [
  { id: 'atuacao', label: 'Atuação', href: '#atuacao' },
  { id: 'banca', label: 'A advogada', href: '#banca' },
  { id: 'notas', label: 'Conteúdo', href: '#notas' },
  { id: 'duvidas', label: 'Dúvidas', href: '#duvidas' },
  { id: 'contato', label: 'Contato', href: '#contato' },
];

export const HERO_HIGHLIGHTS: CredentialItem[] = [
  {
    label: 'Atendimento',
    value: 'Presencial em Camboriú / BC e online nacional',
  },
  {
    label: 'Condução',
    value: 'Atendimento direto com a advogada titular',
  },
  {
    label: 'Sigilo',
    value: 'Confidencialidade desde o primeiro contato',
  },
];

export const CREDENTIALS: CredentialItem[] = [
  {
    label: 'Experiência',
    value: 'Mais de 10 anos de atividade jurídica e vivência em gabinete criminal',
  },
  {
    label: 'Formação',
    value: 'Direito (2015) · Especialista em Direito Público (ESMESC)',
  },
  {
    label: 'Atuação',
    value: 'TJSC · TRF4 · SEEU · STJ · STF',
  },
  {
    label: 'OAB/SC',
    value: 'Presidente da Comissão de Fiscalização (2025–2027)',
  },
];

export const PRACTICE_AREAS: PracticeArea[] = [
  {
    number: '01',
    title: 'Investigação defensiva e inquérito',
    description:
      'Acompanhamento técnico desde a fase policial, com atenção à produção de provas, às diligências necessárias e aos riscos envolvidos antes de eventual denúncia.',
    scope: [
      'Acompanhamento em oitivas, flagrantes e intimações policiais',
      'Requerimento de diligências e produção probatória defensiva',
      'Atuação em medidas cautelares, buscas e apreensões',
      'Análise de inquéritos e procedimentos do Ministério Público',
    ],
    triageContext: 'Investigação / Delegacia',
  },
  {
    number: '02',
    title: 'Defesa em processos criminais',
    description:
      'Defesa em ações penais na Justiça Estadual e Federal, desde a resposta à acusação até os recursos cabíveis.',
    scope: [
      'Resposta à acusação e análise de nulidades processuais',
      'Atuação em audiências e instrução probatória',
      'Memoriais, alegações finais e recursos de apelação',
      'Acompanhamento em primeira e segunda instâncias',
    ],
    triageContext: 'Ação Penal em Curso',
  },
  {
    number: '03',
    title: 'Tribunais superiores e habeas corpus',
    description:
      'Atuação recursal e em habeas corpus perante tribunais estaduais, federais, STJ e STF, conforme os requisitos de cada medida.',
    scope: [
      'Impetração de habeas corpus e pedidos liminares',
      'Recursos especiais e extraordinários',
      'Agravos, embargos e revisões criminais',
      'Memoriais e sustentações orais',
    ],
    triageContext: 'Habeas Corpus / STJ / STF',
  },
  {
    number: '04',
    title: 'Execução penal',
    description:
      'Acompanhamento de processos de execução penal no SEEU, incluindo análise de cálculos, benefícios e incidentes próprios dessa fase.',
    scope: [
      'Conferência de guias e cálculos de pena',
      'Progressão de regime, livramento condicional e prisão domiciliar',
      'Remição, detração e pedidos de indulto',
      'Defesa em faltas disciplinares e incidentes da execução',
    ],
    triageContext: 'Execução Penal (SEEU)',
  },
];

export const APPROACH_STEPS: ApproachStep[] = [
  {
    number: '01',
    title: 'Análise individual',
    description:
      'Leitura dos autos e compreensão do contexto antes da definição das medidas jurídicas.',
  },
  {
    number: '02',
    title: 'Atuação técnica',
    description:
      'Pedidos, diligências e recursos fundamentados nas particularidades do procedimento.',
  },
  {
    number: '03',
    title: 'Contato direto',
    description:
      'Atendimento conduzido pela própria advogada, com comunicação clara sobre a demanda.',
  },
];

export const LAWYER_DETAILS: LawyerDetail[] = [
  {
    term: 'Formação',
    description:
      'Graduação em Direito. Especialização em Direito Público pela ESMESC e formação em Segurança Pública e Investigação Criminal.',
  },
  {
    term: 'Experiência',
    description:
      'Mais de 10 anos de atividade jurídica. Atuou como assessora jurídica em gabinete criminal, reunindo vivência prática na rotina decisória do Judiciário e na condução estratégica da defesa penal.',
  },
  {
    term: 'Atuação institucional',
    description:
      'Presidente da Comissão de Fiscalização da OAB/SC. Fiscal do Sistema Estadual de Fiscalização da Região Litorânea (Portaria 849/2025, triênio 2025–2027). Membro das Comissões de Assuntos Criminais e Investigação Defensiva.',
  },
  {
    term: 'Instâncias',
    description:
      'TJSC · TRF4 · SEEU · STJ · STF, além de atuação interestadual.',
  },
];

export const LEGAL_NOTES: LegalNote[] = [
  {
    id: 'investigacao-defensiva',
    category: 'Investigação defensiva',
    readingTime: '2 min de leitura',
    title: 'A defesa começa antes da denúncia.',
    summary:
      'A atuação defensiva também pode ser relevante durante a fase de investigação.',
    paragraphs: [
      'É comum que o investigado procure assistência jurídica apenas após o oferecimento da denúncia. No entanto, a fase de inquérito pode ser importante para a formação do conjunto probatório.',
      'A investigação defensiva permite atuação proativa e lícita ainda na fase pré-processual, como o requerimento de diligências, a preservação de provas digitais ou documentais e a análise técnica dos elementos reunidos.',
      'A estratégia adequada depende das circunstâncias e dos limites legais aplicáveis a cada caso.',
    ],
    triageContext: 'Investigação / Delegacia',
  },
  {
    id: 'stj-stf',
    category: 'STJ e STF',
    readingTime: '2 min de leitura',
    title: 'A atuação nos tribunais começa antes do recurso.',
    summary:
      'O trabalho nas cortes superiores exige atenção à construção processual desde as instâncias anteriores.',
    paragraphs: [
      'A atuação perante o Superior Tribunal de Justiça e o Supremo Tribunal Federal exige atenção aos requisitos específicos de admissibilidade dos recursos e das ações de competência dessas cortes.',
      'O registro adequado das teses, das nulidades e das questões discutidas ao longo do processo pode ser relevante para a análise posterior, conforme as particularidades dos autos.',
      'As medidas cabíveis dependem do conteúdo da decisão e do estágio processual.',
    ],
    triageContext: 'Habeas Corpus / STJ / STF',
  },
  {
    id: 'oab-prerrogativas',
    category: 'OAB/SC',
    readingTime: '2 min de leitura',
    title: 'Prerrogativas são garantias da defesa.',
    summary:
      'O respeito às prerrogativas profissionais integra o funcionamento da Justiça.',
    paragraphs: [
      'As prerrogativas da advocacia não são privilégios pessoais. São garantias institucionais relacionadas ao exercício profissional e à efetividade do direito de defesa.',
      'A Dra. Elen Cristina Tegner Moreira atua na Comissão de Fiscalização da OAB/SC e como Fiscal do Sistema Estadual de Fiscalização da Região Litorânea, conforme a Portaria 849/2025, para o triênio 2025–2027.',
      'A atuação institucional é orientada pelo respeito à ética profissional e às garantias legais da advocacia.',
    ],
    triageContext: 'Atuação Preventiva',
  },
];

export const FAQ_ITEMS: FaqItem[] = [
  {
    id: 'sigilo',
    question: 'O primeiro contato já está protegido pelo sigilo profissional?',
    answer:
      'Sim. O sigilo profissional é dever ético e garantia legal da advocacia desde a primeira conversa. Além disso, o formulário deste site não grava nem envia seus dados para nenhum servidor — ele apenas organiza a mensagem no seu navegador para que você revise antes de enviar pelo WhatsApp ou por e-mail.',
  },
  {
    id: 'documentos',
    question:
      'Preciso ter o número do processo ou documentos para iniciar o atendimento?',
    answer:
      'Não é obrigatório para o primeiro contato. Se você já possuir o número dos autos, intimação ou guia de execução, eles ajudam na etapa seguinte de análise; porém, na mensagem inicial basta informar o assunto geral e a cidade ou comarca.',
  },
  {
    id: 'online',
    question:
      'O atendimento online funciona para processos em outras cidades ou estados?',
    answer:
      'Sim. Como os processos criminais e de execução penal (SEEU) tramitam majoritariamente em meio eletrônico, é possível realizar consultas por videoconferência e atuar tanto em Santa Catarina quanto em outras comarcas do país, inclusive perante tribunais superiores (STJ e STF).',
  },
  {
    id: 'urgencia',
    question:
      'Como proceder em situações urgentes, como intimação policial ou flagrante?',
    answer:
      'Em situações que exijam resposta rápida, utilize diretamente o WhatsApp ou telefone informando tratar-se de situação urgente, a cidade ou delegacia envolvida e o contato de retorno. Evite enviar documentos sensíveis antes da orientação profissional.',
  },
  {
    id: 'conducao',
    question: 'Quem conduz o atendimento e o acompanhamento do caso?',
    answer:
      'O atendimento inicial, o estudo dos autos e a condução estratégica da defesa são realizados diretamente pela Dra. Elen Cristina Tegner Moreira (OAB/SC 41.438), assegurando comunicação clara sobre cada etapa do procedimento.',
  },
];

export function buildWhatsAppUrl(
  message: string = SITE_INFO.defaultWhatsAppMessage,
): string {
  return `https://wa.me/${SITE_INFO.phoneDigits}?text=${encodeURIComponent(message)}`;
}

export function buildTriageMessage(values: TriageFormValues): string {
  const lines = [
    `Olá, ${SITE_INFO.lawyerName}.`,
    'Gostaria de solicitar informações sobre atendimento.',
    '',
    `Assunto: ${values.context}`,
    `Momento da demanda: ${values.moment}`,
  ];

  const name = values.name.trim();
  const city = values.city.trim();
  const summary = values.summary.trim();

  if (name) {
    lines.push(`Nome: ${name}`);
  }
  if (city) {
    lines.push(`Cidade / comarca: ${city}`);
  }
  if (summary) {
    lines.push(`Mensagem: ${summary}`);
  }

  return lines.join('\n');
}

export function buildMailtoUrl(message: string): string {
  const subject = encodeURIComponent(
    'Solicitação de atendimento - Tegner Moreira',
  );
  const body = encodeURIComponent(message);
  return `mailto:${SITE_INFO.email}?subject=${subject}&body=${body}`;
}
