import type { LocalizedList, LocalizedText } from '../types/i18n';

export interface ExperienceItem {
  id: string;
  role: LocalizedText;
  organization: LocalizedText;
  product?: string;
  location: LocalizedText;
  period: LocalizedText;
  summary: LocalizedText;
  highlights: LocalizedList;
  stack: readonly string[];
}

export interface EducationItem {
  id: string;
  degree: LocalizedText;
  institution: string;
  location: LocalizedText;
  period: LocalizedText;
  details: LocalizedText;
}

export interface CertificateItem {
  id: string;
  title: LocalizedText;
  issuer: string;
  date: LocalizedText;
  workload: string;
  url: string;
}

export interface SpokenLanguageItem {
  id: string;
  name: LocalizedText;
  proficiency: LocalizedText;
}

export interface StackGroup {
  id: string;
  label: LocalizedText;
  items: LocalizedList;
}

export const profile = {
  name: 'Lucca Sales',
  fullName: 'Lucca Sales de Souza Teodoro',
  brandHandle: 'lucca.sales',
  location: {
    'pt-BR': 'Ouro Preto, MG, Brasil',
    en: 'Ouro Preto, MG, Brazil',
  } satisfies LocalizedText,
  headline: {
    'pt-BR': 'Desenvolvedor Front-End Web & Mobile Android',
    en: 'Front-End Web & Native Android Developer',
  } satisfies LocalizedText,
  links: {
    github: 'https://github.com/luccasalessouza',
    gitlab: 'https://gitlab.com/LuccaSales',
    linkedin: 'https://www.linkedin.com/in/lucca-sales-souza',
    email: 'luccasales10@gmail.com',
  },
  hero: {
    badge: {
      'pt-BR': 'Front-End Web · Mobile Android · TerraLAB · UFOP',
      en: 'Front-End Web · Native Android · TerraLAB · UFOP',
    } satisfies LocalizedText,
    title: {
      'pt-BR': 'Interfaces rápidas, acessíveis e tipadas para web e mobile.',
      en: 'Fast, accessible, strictly typed interfaces for web and mobile.',
    } satisfies LocalizedText,
    description: {
      'pt-BR':
        'Sou Lucca Sales, desenvolvedor com foco em Front-End Web (React, TypeScript, JavaScript, Tailwind CSS, Vite e Acessibilidade Web) e experiência prática em Mobile Nativo Android (Kotlin e Android Studio). Atuo no TerraLAB desenvolvendo o Terra Planner enquanto curso Ciência da Computação na UFOP.',
      en: 'I am Lucca Sales, a developer focused on Web Front-End (React, TypeScript, JavaScript, Tailwind CSS, Vite, and Web Accessibility) with hands-on experience in Native Android Mobile (Kotlin and Android Studio). I build the Terra Planner web app at TerraLAB while pursuing a B.S. in Computer Science at UFOP.',
    } satisfies LocalizedText,
    primaryCta: {
      'pt-BR': 'Ver projetos',
      en: 'View projects',
    } satisfies LocalizedText,
    secondaryCta: {
      'pt-BR': 'Entrar em contato',
      en: 'Get in touch',
    } satisfies LocalizedText,
  },
  experience: [
    {
      id: 'terralab',
      role: {
        'pt-BR': 'Desenvolvedor Front-End',
        en: 'Front-End Developer',
      },
      organization: {
        'pt-BR': 'TerraLAB',
        en: 'TerraLAB',
      },
      product: 'Terra Planner',
      location: {
        'pt-BR': 'Ouro Preto, MG (Híbrido)',
        en: 'Ouro Preto, MG, Brazil (Hybrid)',
      },
      period: {
        'pt-BR': 'Out. 2026 – Atual',
        en: 'Oct. 2026 – Present',
      },
      summary: {
        'pt-BR':
          'Laboratório para Pesquisa e Capacitação em Desenvolvimento de Software — atuação direta no time front-end na produção da aplicação Terra Planner.',
        en: 'Software Development Research and Training Laboratory — member of the front-end team working directly on the production of the Terra Planner web application.',
      },
      highlights: {
        'pt-BR': [
          'Construção de interfaces interativas, responsivas e otimizadas utilizando React, TypeScript e JavaScript.',
          'Trabalho colaborativo em equipe com foco na resolução eficiente de problemas e entrega de produto de alta qualidade.',
        ],
        en: [
          'Building interactive, responsive, and optimized user interfaces using React, TypeScript, and JavaScript.',
          'Collaborating across the engineering team with a strong focus on efficient problem-solving and high-quality delivery.',
        ],
      },
      stack: ['React', 'TypeScript', 'JavaScript'],
    },
    {
      id: 'freelancer',
      role: {
        'pt-BR': 'Freelancer em Desenvolvimento Web',
        en: 'Freelance Web Developer',
      },
      organization: {
        'pt-BR': 'Projetos Independentes',
        en: 'Independent Projects',
      },
      location: {
        'pt-BR': 'Remoto',
        en: 'Remote',
      },
      period: {
        'pt-BR': '6 meses',
        en: '6 months',
      },
      summary: {
        'pt-BR':
          'Desenvolvimento de sites e interfaces digitais sob demanda, equilibrando planejamento técnico, prazos reais e comunicação direta com clientes.',
        en: 'Developed custom websites and digital interfaces while balancing technical planning, real-world deadlines, and direct client communication.',
      },
      highlights: {
        'pt-BR': [
          'Criação de sites e interfaces digitais utilizando React, JavaScript, HTML, CSS e WordPress.',
          'Gerenciamento de demandas e prazos reais com foco na adaptação a diferentes necessidades de clientes.',
        ],
        en: [
          'Built websites and digital interfaces using React, JavaScript, HTML, CSS, and WordPress.',
          'Managed real-world demands and deadlines, adapting solutions to diverse client needs.',
        ],
      },
      stack: ['React', 'JavaScript', 'HTML5', 'CSS3', 'WordPress'],
    },
    {
      id: 'empresa-junior',
      role: {
        'pt-BR': 'Área Comercial & Conselheiro',
        en: 'Commercial Department & Advisor',
      },
      organization: {
        'pt-BR': 'Empresa Júnior',
        en: 'Junior Enterprise',
      },
      location: {
        'pt-BR': 'Ouro Preto, MG',
        en: 'Ouro Preto, MG',
      },
      period: {
        'pt-BR': '1 ano e 6 meses',
        en: '1 year and 6 months',
      },
      summary: {
        'pt-BR':
          'Atuação em liderança comercial, mentoria como conselheiro/multiplicador e contribuição técnica no desenvolvimento de banco de dados acadêmico.',
        en: 'Served in commercial leadership, mentoring as advisor/multiplier, and contributing technically to an academic web database.',
      },
      highlights: {
        'pt-BR': [
          'Atuação como chefe da área comercial e conselheiro/multiplicador, fortalecendo liderança e trabalho em equipe.',
          'Participação no desenvolvimento de banco de dados para curadoria de site acadêmico utilizando MySQL e PHP.',
        ],
        en: [
          'Served as Head of the Commercial Department and advisor/mentor, developing leadership and teamwork skills.',
          'Contributed to the development of a database for an academic website curation platform using MySQL and PHP.',
        ],
      },
      stack: ['MySQL', 'PHP'],
    },
  ] satisfies readonly ExperienceItem[],
  education: [
    {
      id: 'ufop',
      degree: {
        'pt-BR': 'Bacharelado em Ciência da Computação',
        en: 'B.S. in Computer Science',
      },
      institution: 'Universidade Federal de Ouro Preto (UFOP)',
      location: {
        'pt-BR': 'Ouro Preto, MG, Brasil',
        en: 'Ouro Preto, MG, Brazil',
      },
      period: {
        'pt-BR': 'Formatura prevista: Junho de 2028',
        en: 'Expected graduation: June 2028',
      },
      details: {
        'pt-BR':
          'Formação sólida em estruturas de dados, algoritmos, engenharia de software, banco de dados, otimização combinatória e visualização computacional.',
        en: 'Strong foundation in data structures, algorithms, software engineering, databases, combinatorial optimization, and scientific visualization.',
      },
    },
  ] satisfies readonly EducationItem[],
  certificates: [
    {
      id: 'tdc-2026-frontend',
      title: {
        'pt-BR': 'Trilha Front-End Moderno e Arquitetura Web',
        en: 'Modern Front-End and Web Architecture Track',
      },
      issuer: 'TDC 2026 São Paulo',
      date: {
        'pt-BR': 'Set. 2026',
        en: 'Sep. 2026',
      },
      workload: '8h',
      url: 'https://drive.google.com/file/d/1dpJ0fuSvWBLcyqq5OqFfytEuDgwWgPiu/view?usp=sharing',
    },
  ] satisfies readonly CertificateItem[],
  languages: [
    {
      id: 'pt',
      name: {
        'pt-BR': 'Português',
        en: 'Portuguese',
      },
      proficiency: {
        'pt-BR': 'Nativo',
        en: 'Native',
      },
    },
    {
      id: 'en',
      name: {
        'pt-BR': 'Inglês',
        en: 'English',
      },
      proficiency: {
        'pt-BR': 'Fluente',
        en: 'Fluent',
      },
    },
  ] satisfies readonly SpokenLanguageItem[],
  stackGroups: [
    {
      id: 'frontend',
      label: {
        'pt-BR': 'Front-End Web',
        en: 'Web Front-End',
      },
      items: {
        'pt-BR': [
          'React',
          'TypeScript',
          'JavaScript',
          'Tailwind CSS',
          'Vite',
          'HTML5 & CSS3',
          'Acessibilidade Web',
        ],
        en: [
          'React',
          'TypeScript',
          'JavaScript',
          'Tailwind CSS',
          'Vite',
          'HTML5 & CSS3',
          'Web Accessibility',
        ],
      },
    },
    {
      id: 'mobile',
      label: {
        'pt-BR': 'Mobile Nativo (Android)',
        en: 'Native Mobile (Android)',
      },
      items: {
        'pt-BR': ['Kotlin', 'Android Studio'],
        en: ['Kotlin', 'Android Studio'],
      },
    },
    {
      id: 'other',
      label: {
        'pt-BR': 'Qualidade, Dados & Outros',
        en: 'Quality, Data & Other',
      },
      items: {
        'pt-BR': [
          'Vitest',
          'Testing Library',
          'APIs REST',
          'MySQL',
          'PHP',
          'WordPress',
          'C++17',
          'Python / VTK',
        ],
        en: [
          'Vitest',
          'Testing Library',
          'REST APIs',
          'MySQL',
          'PHP',
          'WordPress',
          'C++17',
          'Python / VTK',
        ],
      },
    },
  ] satisfies readonly StackGroup[],
  ui: {
    skipToContent: {
      'pt-BR': 'Ir para o conteúdo principal',
      en: 'Skip to main content',
    } satisfies LocalizedText,
    nav: {
      projects: {
        'pt-BR': 'Projetos',
        en: 'Projects',
      } satisfies LocalizedText,
      allProjects: {
        'pt-BR': 'Ver todos os projetos',
        en: 'View all projects',
      } satisfies LocalizedText,
      experience: {
        'pt-BR': 'Experiência',
        en: 'Experience',
      } satisfies LocalizedText,
      contact: {
        'pt-BR': 'Contato',
        en: 'Contact',
      } satisfies LocalizedText,
      toggleThemeToLight: {
        'pt-BR': 'Ativar tema claro',
        en: 'Switch to light theme',
      } satisfies LocalizedText,
      toggleThemeToDark: {
        'pt-BR': 'Ativar tema escuro',
        en: 'Switch to dark theme',
      } satisfies LocalizedText,
      toggleLanguage: {
        'pt-BR': 'Switch language to English',
        en: 'Mudar idioma para Português',
      } satisfies LocalizedText,
      openMenu: {
        'pt-BR': 'Abrir menu de navegação',
        en: 'Open navigation menu',
      } satisfies LocalizedText,
      closeMenu: {
        'pt-BR': 'Fechar menu de navegação',
        en: 'Close navigation menu',
      } satisfies LocalizedText,
    },
    sections: {
      projectsEyebrow: {
        'pt-BR': 'Portfólio Técnico',
        en: 'Technical Portfolio',
      } satisfies LocalizedText,
      projectsTitle: {
        'pt-BR': 'Projetos selecionados',
        en: 'Selected projects',
      } satisfies LocalizedText,
      projectsSubtitle: {
        'pt-BR':
          'Seleção uniforme de projetos em React, otimização combinatória e visualização científica. Clique em qualquer card para ver arquitetura, decisões técnicas e métricas.',
        en: 'A uniform selection of projects spanning React, combinatorial optimization, and scientific visualization. Click any card for architecture, technical decisions, and metrics.',
      } satisfies LocalizedText,
      viewProjectDetails: {
        'pt-BR': 'Ver detalhes técnicos',
        en: 'View technical details',
      } satisfies LocalizedText,
      experienceEyebrow: {
        'pt-BR': 'Trajetória & Qualificações',
        en: 'Background & Qualifications',
      } satisfies LocalizedText,
      experienceTitle: {
        'pt-BR': 'Experiência, Formação & Stack',
        en: 'Experience, Education & Stack',
      } satisfies LocalizedText,
      experienceHeading: {
        'pt-BR': 'Experiência Profissional',
        en: 'Professional Experience',
      } satisfies LocalizedText,
      educationHeading: {
        'pt-BR': 'Formação Acadêmica',
        en: 'Education',
      } satisfies LocalizedText,
      certificatesHeading: {
        'pt-BR': 'Certificados',
        en: 'Certificates',
      } satisfies LocalizedText,
      viewCertificate: {
        'pt-BR': 'Ver certificado',
        en: 'View certificate',
      } satisfies LocalizedText,
      languagesHeading: {
        'pt-BR': 'Idiomas',
        en: 'Languages',
      } satisfies LocalizedText,
      stackHeading: {
        'pt-BR': 'Stack Técnica',
        en: 'Technical Stack',
      } satisfies LocalizedText,
      contactEyebrow: {
        'pt-BR': 'Contato',
        en: 'Contact',
      } satisfies LocalizedText,
      contactTitle: {
        'pt-BR': 'Vamos conversar sobre front-end, mobile ou novas oportunidades.',
        en: "Let's talk about front-end, mobile, or new opportunities.",
      } satisfies LocalizedText,
      contactSubtitle: {
        'pt-BR':
          'Aberto a oportunidades em desenvolvimento Front-End Web e Mobile Android, colaborações técnicas e walkthroughs de código ao vivo.',
        en: 'Open to Front-End Web and Native Android opportunities, technical collaborations, and live code walkthroughs.',
      } satisfies LocalizedText,
      emailLabel: {
        'pt-BR': 'Enviar e-mail',
        en: 'Send email',
      } satisfies LocalizedText,
      footerBuiltWith: {
        'pt-BR': 'Construído com React, TypeScript e Tailwind CSS v4.',
        en: 'Built with React, TypeScript, and Tailwind CSS v4.',
      } satisfies LocalizedText,
    },
    projectDetail: {
      backToPortfolio: {
        'pt-BR': 'Voltar ao Portfólio',
        en: 'Back to Portfolio',
      } satisfies LocalizedText,
      overviewTitle: {
        'pt-BR': 'Visão Geral',
        en: 'Overview',
      } satisfies LocalizedText,
      problemTitle: {
        'pt-BR': 'Problema & Contexto',
        en: 'Problem & Context',
      } satisfies LocalizedText,
      architectureTitle: {
        'pt-BR': 'Arquitetura & Decisões Técnicas',
        en: 'Architecture & Technical Decisions',
      } satisfies LocalizedText,
      metricsTitle: {
        'pt-BR': 'Métricas & Resultados',
        en: 'Metrics & Highlights',
      } satisfies LocalizedText,
      stackTitle: {
        'pt-BR': 'Stack Utilizada',
        en: 'Tech Stack',
      } satisfies LocalizedText,
      linksTitle: {
        'pt-BR': 'Links Disponíveis',
        en: 'Available Links',
      } satisfies LocalizedText,
    },
  },
} as const;
