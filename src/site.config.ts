import heroCoverDesktopImg from './assets/images/hero_cover_desktop_1796673682403.jpg';
import heroCoverMobileImg from './assets/images/hero_cover_mobile_clean_1796673695975.jpg';
import portraitMarinaImg from './assets/images/portrait_marina_duarte_1796668998562.jpg';
import areaClinicaImg from './assets/images/area_nutricao_clinica_1796674476866.jpg';
import areaEsportivaImg from './assets/images/area_nutricao_esportiva_1796674476977.jpg';
import areaOrganizacaoImg from './assets/images/hero_nutrition_editorial_1796668997777.jpg';
import diferenciaisImg from './assets/images/sports_nutrition_flatlay_1796668999341.jpg';
import modalidadePresencialImg from './assets/images/consultation_space_detail_1796668998855.jpg';
import modalidadeOnlineImg from './assets/images/modalidade_online_editorial_1796674477885.jpg';
import localizacaoAmbienteImg from './assets/images/localizacao_ambiente_ilustrativo_1796674478036.jpg';

export type SectionKey =
  | 'presentation'
  | 'areas'
  | 'steps'
  | 'differentials'
  | 'modalities'
  | 'plans'
  | 'testimonials'
  | 'preContact'
  | 'faq'
  | 'location'
  | 'finalCta';

export interface NavItemConfig {
  label: string;
  href: string;
  sectionKey?: SectionKey;
}

export interface HeroVideoSource {
  mp4Url?: string;
  webmUrl?: string;
  aspectRatio: '16:9' | '9:16';
}

export interface SiteConfig {
  professional: {
    name: string;
    shortName: string;
    title: string;
    registration?: string;
    cityTag: string;
    bio: {
      eyebrow: string;
      heading: string;
      lead: string;
      paragraphs: string[];
      pillars: Array<{
        label: string;
        description: string;
      }>;
    };
    portrait: {
      src: string;
      alt: string;
      objectPosition: string;
      caption: string;
    };
  };
  brand: {
    logo: {
      wordmark: string;
      monogram: string;
      descriptor: string;
    };
    colors: {
      warmWhite: string;
      deepGreen: string;
      supportSand: string;
      darkText: string;
      lightGreen: string;
    };
    fonts: {
      serif: string;
      sans: string;
    };
  };
  hero: {
    identification: string;
    headline: string;
    subheadline: string;
    primaryCta: {
      label: string;
      href: string;
    };
    secondaryCta: {
      label: string;
      href: string;
    };
    videos: {
      enabled: boolean;
      concept: string;
      desktop: HeroVideoSource;
      mobile: HeroVideoSource;
    };
    covers: {
      desktopSrc: string;
      desktopAlt: string;
      mobileSrc: string;
      mobileAlt: string;
    };
    framing: {
      desktopObjectPosition: string;
      mobileObjectPosition: string;
    };
  };
  content: {
    areas: {
      eyebrow: string;
      title: string;
      subtitle: string;
      items: Array<{
        id: string;
        number: string;
        title: string;
        shortDescription: string;
        details: string;
        focusPoints: string[];
        image: {
          src: string;
          alt: string;
          objectPosition: string;
        };
      }>;
    };
    steps: {
      eyebrow: string;
      title: string;
      subtitle: string;
      items: Array<{
        step: string;
        title: string;
        description: string;
      }>;
    };
    differentials: {
      eyebrow: string;
      title: string;
      subtitle: string;
      image: {
        src: string;
        alt: string;
        objectPosition: string;
      };
      items: Array<{
        number: string;
        title: string;
        description: string;
      }>;
    };
    modalities: {
      eyebrow: string;
      title: string;
      subtitle: string;
      items: Array<{
        id: 'presencial' | 'online';
        enabled: boolean;
        label: string;
        title: string;
        description: string;
        ctaLabel: string;
        image: {
          src: string;
          alt: string;
          objectPosition: string;
        };
      }>;
    };
    plans: {
      eyebrow: string;
      title: string;
      subtitle: string;
      illustrativeNote: string;
      featureCatalog: Array<{
        id: string;
        label: string;
      }>;
      items: Array<{
        id: string;
        name: string;
        purpose: string;
        price: string;
        priceNote: string;
        description: string;
        highlight?: boolean;
        includedFeatureIds: string[];
        ctaLabel: string;
      }>;
    };
    testimonials: {
      eyebrow: string;
      title: string;
      subtitle: string;
      items: Array<{
        id: string;
        author: string;
        context: string;
        quote: string;
      }>;
    };
    preContact: {
      eyebrow: string;
      title: string;
      subtitle: string;
      stepTitles: [string, string, string];
      objectives: string[];
      modalityOptions: string[];
      periodOptions: string[];
      demoNotice: string;
      labels: {
        back: string;
        next: string;
        finish: string;
        edit: string;
        copy: string;
        copied: string;
        whatsapp: string;
        nameLabel: string;
        namePlaceholder: string;
        notesLabel: string;
        notesPlaceholder: string;
        planPrefix: string;
      };
    };
    faq: {
      eyebrow: string;
      title: string;
      subtitle: string;
      items: Array<{
        question: string;
        answer: string;
      }>;
    };
    finalCta: {
      eyebrow: string;
      title: string;
      subtitle: string;
      ctaLabel: string;
      href: string;
    };
  };
  contact: {
    whatsapp: {
      number: string;
      display: string;
      defaultMessage: string;
      baseUrl: string;
    };
    instagram: {
      handle: string;
      url: string;
    };
    email: {
      address: string;
      mailto: string;
    };
    hours: string;
  };
  location: {
    eyebrow: string;
    title: string;
    subtitle: string;
    addressConfirmed: boolean;
    demoTitle: string;
    demoSubtitle: string;
    demoMapLabel: string;
    clinicName: string;
    address: {
      street: string;
      complement: string;
      cityState: string;
      zipCode: string;
    };
    reference: string;
    image: {
      src: string;
      alt: string;
      caption: string;
    };
    map: {
      center: { lat: number; lng: number } | null;
      zoom: number;
      demoCenter: { lat: number; lng: number };
      demoZoom: number;
      mapId: string;
    };
    routeLinks: Array<{
      id: 'google-maps' | 'waze';
      label: string;
      url: string;
    }>;
  };
  settings: {
    demoMode: boolean;
    demoNotice: string;
    demoActionNotices: {
      whatsapp: string;
      instagram: string;
      maps: string;
    };
    headerCtaLabel: string;
    navigation: NavItemConfig[];
    sections: Record<SectionKey, boolean>;
  };
}

export function buildWhatsAppUrl(rawNumber: string, message?: string): string {
  const digits = rawNumber.replace(/\D/g, '');
  if (!digits) return '';
  const base = `https://wa.me/${digits}`;
  return message ? `${base}?text=${encodeURIComponent(message)}` : base;
}

export const siteConfig: SiteConfig = {
  professional: {
    name: 'Marina Duarte',
    shortName: 'Marina Duarte',
    title: 'Nutricionista Clínica e Esportiva',
    registration: '',
    cityTag: 'Atendimento Presencial e Online',
    bio: {
      eyebrow: 'Apresentação',
      heading: 'Conheça Marina Duarte',
      lead: 'Um olhar técnico e acolhedor para que a alimentação dialogue com a sua vida real.',
      paragraphs: [
        'O trabalho de Marina Duarte parte do entendimento de que cada pessoa carrega uma rotina única de horários, responsabilidades, treinos e preferências à mesa. O cuidado individualizado começa por escutar esse contexto antes de qualquer prescrição.',
        'Mais do que seguir listas rígidas, a proposta busca construir uma relação mais tranquila, consciente e sustentável com a comida — unindo atenção clínica às demandas práticas do dia a dia.',
      ],
      pillars: [
        {
          label: 'Escuta individualizada',
          description: 'Atenção ao histórico alimentar, rotina de descanso, sinais do corpo e preferências.',
        },
        {
          label: 'Possibilidade prática',
          description: 'Caminhos pensados para funcionar em casa, no trabalho e na prática esportiva.',
        },
        {
          label: 'Relação com a comida',
          description: 'Orientação equilibrada, sem extremismos e com clareza para escolher com autonomia.',
        },
      ],
    },
    portrait: {
      src: portraitMarinaImg,
      alt: 'Retrato vertical ilustrativo da personagem demonstrativa Marina Duarte em ambiente claro de consultório.',
      objectPosition: '50% 18%',
      caption: 'Imagem ilustrativa da personagem demonstrativa Marina Duarte.',
    },
  },
  brand: {
    logo: {
      wordmark: 'Marina Duarte',
      monogram: 'MD',
      descriptor: 'Nutricionista Clínica e Esportiva',
    },
    colors: {
      warmWhite: '#F7F5EF',
      deepGreen: '#183D32',
      supportSand: '#B6A58A',
      darkText: '#202A25',
      lightGreen: '#E6EDE6',
    },
    fonts: {
      serif: '"Cormorant Garamond", Georgia, serif',
      sans: '"Plus Jakarta Sans", -apple-system, BlinkMacSystemFont, sans-serif',
    },
  },
  hero: {
    identification: 'Marina Duarte • Nutricionista Clínica e Esportiva',
    headline: 'Uma alimentação que faz sentido para a sua vida.',
    subheadline:
      'Acompanhamento nutricional personalizado para cuidar da sua saúde, respeitando sua rotina e seus objetivos.',
    primaryCta: {
      label: 'Agendar minha consulta',
      href: '#pre-contato',
    },
    secondaryCta: {
      label: 'Conheça o acompanhamento',
      href: '#etapas',
    },
    videos: {
      enabled: true,
      concept:
        'Vídeo realista de atendimento nutricional, escuta e planejamento alimentar em consultório.',
      desktop: {
        mp4Url: './assets/aistudio/V_deo_Tecnologia_Desktop_16_9_-_30s_5884b30e.mp4',
        webmUrl: '',
        aspectRatio: '16:9',
      },
      mobile: {
        mp4Url: './assets/aistudio/V_deo_Tecnologia_Mobile_9_16_-_30s_be8c06fd.mp4',
        webmUrl: '',
        aspectRatio: '9:16',
      },
    },
    covers: {
      desktopSrc: heroCoverDesktopImg,
      desktopAlt:
        'Imagem ilustrativa de Marina Duarte em mesa de atendimento nutricional iluminada por luz natural.',
      mobileSrc: heroCoverMobileImg,
      mobileAlt:
        'Retrato vertical ilustrativo de Marina Duarte em ambiente acolhedor de atendimento.',
    },
    framing: {
      desktopObjectPosition: '50% 45%',
      mobileObjectPosition: '50% 35%',
    },
  },
  content: {
    areas: {
      eyebrow: 'Áreas de atuação',
      title: 'Frentes de cuidado pensadas para diferentes momentos.',
      subtitle:
        'Selecione uma área para conhecer o foco das orientações e como o planejamento se adapta a cada demanda.',
      items: [
        {
          id: 'nutricao-clinica',
          number: '01',
          title: 'Nutrição clínica',
          shortDescription:
            'Cuidado alimentar direcionado ao equilíbrio do organismo, exames e saúde cotidiana.',
          details:
            'Avaliação cuidadosa de sintomas, histórico familiar, marcadores laboratoriais e hábitos diários para estruturar orientações alimentares compatíveis com a promoção da saúde e bem-estar geral.',
          focusPoints: [
            'Leitura integrada do contexto clínico e alimentar',
            'Ajustes graduais respeitando tolerâncias individuais',
            'Atenção à qualidade nutricional das refeições',
          ],
          image: {
            src: areaClinicaImg,
            alt: 'Caderno de anotações, xícara de chá e ramos de oliveira sobre mesa clara sob luz da manhã.',
            objectPosition: '50% 50%',
          },
        },
        {
          id: 'nutricao-esportiva',
          number: '02',
          title: 'Nutrição esportiva',
          shortDescription:
            'Estratégia de energia, hidratação e recuperação alinhada à sua modalidade e rotina de treinos.',
          details:
            'Organização da alimentação antes, durante e após as sessões de exercício para apoiar disposição, constância e recuperação física de praticantes recreativos ou regulares.',
          focusPoints: [
            'Distribuição energética de acordo com os horários de treino',
            'Atenção à hidratação e recuperação entre sessões',
            'Planejamento realista para dias de treino e descanso',
          ],
          image: {
            src: areaEsportivaImg,
            alt: 'Tigela artesanal com iogurte, frutas frescas, sementes e garrafa de água sobre pedra natural.',
            objectPosition: '50% 50%',
          },
        },
        {
          id: 'organizacao-alimentar',
          number: '03',
          title: 'Organização alimentar',
          shortDescription:
            'Estrutura prática para compras, cardápio da semana e refeições fora de casa sem rigidez.',
          details:
            'Construção de combinações simples, listas de equivalências e estratégias de preparo que tornam possível manter constância mesmo em semanas corridas ou viagens.',
          focusPoints: [
            'Listas de substituições claras para variar sem complicação',
            'Roteiro prático para compras e pré-preparo semanal',
            'Flexibilidade para compromissos sociais e trabalho',
          ],
          image: {
            src: areaOrganizacaoImg,
            alt: 'Ingredientes frescos em tigelas de cerâmica com ervas aromáticas e linho sobre mesa iluminada.',
            objectPosition: '50% 50%',
          },
        },
      ],
    },
    steps: {
      eyebrow: 'Como funciona',
      title: 'Quatro etapas que organizam todo o acompanhamento.',
      subtitle:
        'Um processo transparente, conduzido com calma para que você entenda o porquê de cada escolha desde o início.',
      items: [
        {
          step: '01',
          title: 'Primeiro contato',
          description:
            'Alinhamento inicial pelo pré-contato para entender seu objetivo, preferência de formato e disponibilidade de horário.',
        },
        {
          step: '02',
          title: 'Consulta e compreensão da rotina',
          description:
            'Conversa atenta sobre hábitos, horários de refeições, prática física, preferências e histórico clínico.',
        },
        {
          step: '03',
          title: 'Planejamento alimentar',
          description:
            'Elaboração de um plano individualizado com opções factíveis, equivalências e orientações diretas ao seu dia a dia.',
        },
        {
          step: '04',
          title: 'Acompanhamento e ajustes',
          description:
            'Revisão periódica para avaliar como o plano funcionou na prática e recalibrar o que for necessário.',
        },
      ],
    },
    differentials: {
      eyebrow: 'Diferenciais',
      title: 'Cuidado próximo, sem fórmulas prontas.',
      subtitle:
        'Cada decisão dentro da consulta prioriza viabilidade e respeito ao seu momento atual.',
      image: {
        src: diferenciaisImg,
        alt: 'Refeição natural colorida servida em prato de cerâmica sobre pedra clara sob luz suave.',
        objectPosition: '50% 50%',
      },
      items: [
        {
          number: '01',
          title: 'Planejamento que considera a rotina',
          description:
            'Horários de deslocamento, refeições em família, treinos e preferências reais guiam a estrutura do plano desde o primeiro rascunho.',
        },
        {
          number: '02',
          title: 'Orientações claras e aplicáveis',
          description:
            'Em vez de recomendações abstratas, você recebe exemplos concretos de combinações e trocas simples para o cotidiano.',
        },
        {
          number: '03',
          title: 'Acompanhamento individualizado',
          description:
            'Os encontros observam como você se adapta às mudanças propostas, ajustando o caminho no ritmo possível para você.',
        },
      ],
    },
    modalities: {
      eyebrow: 'Atendimento',
      title: 'Presencial e online, adaptados ao seu dia.',
      subtitle:
        'Duas formas de atendimento configuráveis para acompanhar a sua preferência de deslocamento e agenda.',
      items: [
        {
          id: 'presencial',
          enabled: true,
          label: 'Encontro em consultório',
          title: 'Atendimento presencial',
          description:
            'Consulta realizada pessoalmente em ambiente acolhedor e reservado, permitindo conversa aprofundada e acompanhamento presencial conforme a necessidade.',
          ctaLabel: 'Tenho interesse no presencial',
          image: {
            src: modalidadePresencialImg,
            alt: 'Imagem ilustrativa de sala acolhedora preparada para atendimento nutricional presencial.',
            objectPosition: '50% 45%',
          },
        },
        {
          id: 'online',
          enabled: true,
          label: 'Videochamada de onde estiver',
          title: 'Atendimento online',
          description:
            'Encontro por vídeo com a mesma escuta clínica e atenção à rotina, ideal para quem busca praticidade sem abrir mão de um plano individualizado.',
          ctaLabel: 'Tenho interesse no online',
          image: {
            src: modalidadeOnlineImg,
            alt: 'Imagem ilustrativa de mesa organizada com notebook e caderno para atendimento nutricional online.',
            objectPosition: '50% 50%',
          },
        },
      ],
    },
    plans: {
      eyebrow: 'Planos de acompanhamento',
      title: 'Três formatos para o seu momento de cuidado.',
      subtitle:
        'Compare o que está incluído em cada etapa — do planejamento inicial ao suporte continuado.',
      illustrativeNote:
        'Valores, nomenclaturas e benefícios exibidos em caráter ilustrativo para demonstração, totalmente configuráveis conforme cada atendimento.',
      featureCatalog: [
        {
          id: 'avaliacao-completa',
          label: 'Consulta detalhada de rotina, saúde e objetivos',
        },
        {
          id: 'plano-individualizado',
          label: 'Plano alimentar individualizado com substituições',
        },
        {
          id: 'guia-organizacao',
          label: 'Guia prático de compras e organização semanal',
        },
        {
          id: 'material-digital',
          label: 'Material digital de apoio após a consulta',
        },
        {
          id: 'retorno-ajustes',
          label: 'Consultas de retorno para revisão e ajustes',
        },
        {
          id: 'canal-duvidas',
          label: 'Canal de dúvidas entre consultas em dias úteis',
        },
        {
          id: 'estrategia-treinos',
          label: 'Estratégia nutricional periódica alinhada aos treinos',
        },
        {
          id: 'readequacoes-ciclo',
          label: 'Readequações contínuas ao longo de todo o ciclo',
        },
      ],
      items: [
        {
          id: 'acompanhamento-inicial',
          name: 'Acompanhamento Inicial',
          purpose: 'Ponto de partida',
          price: 'R$ 290',
          priceNote: 'Valor ilustrativo · consulta única',
          description:
            'Indicado para mapear sua rotina atual, estruturar as primeiras escolhas e sair com um planejamento claro e aplicável.',
          includedFeatureIds: [
            'avaliacao-completa',
            'plano-individualizado',
            'guia-organizacao',
            'material-digital',
          ],
          ctaLabel: 'Escolher plano Inicial',
        },
        {
          id: 'acompanhamento-intermediario',
          name: 'Acompanhamento Intermediário',
          purpose: 'Consolidação prática',
          price: 'R$ 690',
          priceNote: 'Valor ilustrativo · ciclo bimestral',
          description:
            'Pensado para acompanhar sua adaptação ao plano inicial, revisar dificuldades do cotidiano e calibrar estratégias.',
          includedFeatureIds: [
            'avaliacao-completa',
            'plano-individualizado',
            'guia-organizacao',
            'material-digital',
            'retorno-ajustes',
            'canal-duvidas',
          ],
          ctaLabel: 'Escolher plano Intermediário',
        },
        {
          id: 'acompanhamento-avancado',
          name: 'Acompanhamento Avançado',
          purpose: 'Suporte completo em ciclos',
          price: 'R$ 1.190',
          priceNote: 'Valor ilustrativo · ciclo trimestral',
          description:
            'Voltado a quem busca evolução contínua, ajustes recorrentes de rotina ou treinos e suporte próximo em todas as fases.',
          highlight: true,
          includedFeatureIds: [
            'avaliacao-completa',
            'plano-individualizado',
            'guia-organizacao',
            'material-digital',
            'retorno-ajustes',
            'canal-duvidas',
            'estrategia-treinos',
            'readequacoes-ciclo',
          ],
          ctaLabel: 'Escolher plano Avançado',
        },
      ],
    },
    testimonials: {
      eyebrow: 'Depoimentos',
      title: 'Relatos de pacientes',
      subtitle:
        'Espaço reservado para depoimentos reais e devidamente autorizados.',
      items: [],
    },
    preContact: {
      eyebrow: 'Pré-contato',
      title: 'Prepare seu pedido de agendamento em três passos.',
      subtitle:
        'Responda às três perguntas rápidas para organizar sua mensagem antes de conversar.',
      stepTitles: [
        'Qual é o principal objetivo do contato?',
        'Qual modalidade você prefere?',
        'Qual é o melhor período para retorno?',
      ],
      objectives: [
        'Nutrição clínica',
        'Nutrição esportiva',
        'Organização alimentar',
        'Outro objetivo',
      ],
      modalityOptions: [
        'Atendimento presencial',
        'Atendimento online',
        'Ainda estou avaliando',
      ],
      periodOptions: ['Manhã', 'Tarde', 'Início da noite'],
      demoNotice:
        'Modo demonstrativo ativo: a mensagem abaixo é uma prévia ilustrativa e nenhuma informação é enviada.',
      labels: {
        back: 'Voltar',
        next: 'Avançar',
        finish: 'Ver mensagem organizada',
        edit: 'Alterar escolhas',
        copy: 'Copiar prévia',
        copied: 'Prévia copiada',
        whatsapp: 'Abrir no WhatsApp',
        nameLabel: 'Seu nome (opcional)',
        namePlaceholder: 'Como gostaria de ser chamado(a)',
        notesLabel: 'Algo breve que queira acrescentar (opcional)',
        notesPlaceholder: 'Ex.: preferência por determinado dia da semana.',
        planPrefix: 'Modalidade consultada',
      },
    },
    faq: {
      eyebrow: 'Dúvidas frequentes',
      title: 'Perguntas sobre o atendimento.',
      subtitle:
        'Esclarecimentos diretos sobre o funcionamento da consulta, o formato online e a organização inicial.',
      items: [
        {
          question: 'Como funciona a primeira consulta?',
          answer:
            'O encontro começa com uma conversa detalhada sobre sua rotina, preferências alimentares, horários, histórico de saúde e prática de exercícios. A partir dessa escuta, construímos juntos um planejamento compatível com a sua realidade.',
        },
        {
          question: 'Como acontece o atendimento online?',
          answer:
            'A consulta é realizada por videochamada em horário reservado, com o mesmo tempo de escuta e cuidado do atendimento presencial. Todo o material de orientação é compartilhado em formato digital de fácil leitura.',
        },
        {
          question: 'Preciso seguir um cardápio fechado todos os dias?',
          answer:
            'Não. A proposta prioriza combinações flexíveis e listas de substituições claras, para que você saiba adaptar refeições em dias atípicos, compromissos fora de casa ou variações de rotina.',
        },
        {
          question: 'Como solicito o agendamento de um horário?',
          answer:
            'Você pode usar o fluxo de pré-contato nesta página para organizar seu objetivo, preferência de modalidade e melhor período, facilitando a confirmação dos horários disponíveis.',
        },
      ],
    },
    finalCta: {
      eyebrow: 'Próximo passo',
      title: 'Quer conversar sobre o seu momento e conhecer o acompanhamento?',
      subtitle:
        'Organize seu contato inicial de forma simples para alinhar modalidade e disponibilidade de agenda.',
      ctaLabel: 'Agendar minha consulta',
      href: '#pre-contato',
    },
  },
  contact: {
    whatsapp: {
      number: '',
      display: 'WhatsApp configurável para atendimento',
      defaultMessage:
        'Olá, gostaria de consultar informações sobre agendamento nutricional.',
      baseUrl: '',
    },
    instagram: {
      handle: 'Perfil configurável no Instagram',
      url: '',
    },
    email: {
      address: 'contato@exemplo-demonstrativo.br',
      mailto: 'mailto:contato@exemplo-demonstrativo.br',
    },
    hours: 'Horários de atendimento configuráveis',
  },
  location: {
    eyebrow: 'Localização',
    title: 'Espaço de atendimento presencial.',
    subtitle:
      'Estrutura preparada para exibir endereço completo, fotografia do local, mapa interativo e links de rota quando configurados.',
    addressConfirmed: false,
    demoTitle: 'Localização demonstrativa — endereço configurável',
    demoSubtitle:
      'No ambiente demonstrativo, nenhum endereço real é atribuído. Ao personalizar este modelo, insira aqui o endereço confirmado do consultório para ativar o mapa e as rotas.',
    demoMapLabel:
      'Mapa interativo do Google Maps (visualização regional demonstrativa até a confirmação do endereço)',
    clinicName: '',
    address: {
      street: '',
      complement: '',
      cityState: '',
      zipCode: '',
    },
    reference: '',
    image: {
      src: localizacaoAmbienteImg,
      alt: 'Imagem ilustrativa de recepção tranquila com parede verde profunda, madeira clara e iluminação natural.',
      caption: 'Fotografia ilustrativa de ambientação.',
    },
    map: {
      center: null,
      zoom: 16,
      demoCenter: { lat: -14.235, lng: -51.9253 },
      demoZoom: 4,
      mapId: 'DEMO_MAP_ID',
    },
    routeLinks: [
      {
        id: 'google-maps',
        label: 'Google Maps',
        url: '',
      },
      {
        id: 'waze',
        label: 'Waze',
        url: '',
      },
    ],
  },
  settings: {
    demoMode: true,
    demoNotice: 'Projeto demonstrativo. Profissional e conteúdo ilustrativos.',
    demoActionNotices: {
      whatsapp:
        'Modo demonstrativo: nenhum número real foi vinculado. Quando configurado, este botão abrirá o WhatsApp com a mensagem contextual.',
      instagram:
        'Modo demonstrativo: nenhum perfil real foi vinculado. Quando configurado, este botão abrirá o Instagram da profissional.',
      maps:
        'Modo demonstrativo: nenhum endereço real foi configurado. Ao informar o endereço do consultório, Google Maps e Waze apontarão para a rota confirmada.',
    },
    headerCtaLabel: 'Agendar consulta',
    navigation: [
      { label: 'Sobre', href: '#apresentacao', sectionKey: 'presentation' },
      { label: 'Acompanhamento', href: '#etapas', sectionKey: 'steps' },
      { label: 'Atendimento', href: '#modalidades', sectionKey: 'modalities' },
      { label: 'Contato', href: '#pre-contato', sectionKey: 'preContact' },
    ],
    sections: {
      presentation: true,
      areas: true,
      steps: true,
      differentials: true,
      modalities: true,
      plans: true,
      testimonials: false,
      preContact: true,
      faq: true,
      location: true,
      finalCta: true,
    },
  },
};
