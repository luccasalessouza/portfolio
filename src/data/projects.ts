import type { LocalizedText } from '../types/i18n';

export type ProjectStatusKey = 'production' | 'in-progress' | 'completed';

export interface ProjectStatus {
  key: ProjectStatusKey;
  label: LocalizedText;
}

export interface ProjectHighlight {
  title: LocalizedText;
  description: LocalizedText;
}

export interface ProjectMetric {
  value: string;
  label: LocalizedText;
}

export interface ProjectAvailabilityNote {
  title: LocalizedText;
  body: LocalizedText;
}

export interface ProjectLinks {
  liveDemoUrl?: string;
  liveDemoLabel?: LocalizedText;
  repoUrl?: string;
  repoLabel?: LocalizedText;
  productUrl?: string;
  productLabel?: LocalizedText;
  articleUrl?: string;
  articleLabel?: LocalizedText;
}

export interface Project {
  slug: string;
  status: ProjectStatus;
  category: LocalizedText;
  title: LocalizedText;
  tagline: LocalizedText;
  overview: LocalizedText;
  problem: LocalizedText;
  architectureHighlights: readonly ProjectHighlight[];
  techStack: readonly string[];
  metrics: readonly ProjectMetric[];
  availabilityNote: ProjectAvailabilityNote;
  links: ProjectLinks;
}

export const projects: readonly Project[] = [
  {
    slug: 'stellar-ui',
    status: {
      key: 'production',
      label: {
        'pt-BR': 'Em produção · Open-Core',
        en: 'In Production · Open-Core',
      },
    },
    category: {
      'pt-BR': 'Front-End · Produto Web',
      en: 'Front-End · Web Product',
    },
    title: {
      'pt-BR': 'Stellar UI — Portal de Documentação',
      en: 'Stellar UI — Documentation Portal',
    },
    tagline: {
      'pt-BR': 'Template de portal de documentação de alta performance em React e TypeScript',
      en: 'High-performance documentation portal template built with React and TypeScript',
    },
    overview: {
      'pt-BR':
        'Template de documentação técnica projetado do zero para equipes e criadores que precisam de velocidade, clareza editorial e independência de frameworks pesados. Combina motor local de Markdown, busca instantânea no cliente e arquitetura modular pronta para produção.',
      en: 'Technical documentation template engineered from scratch for teams and makers who need speed, editorial clarity, and freedom from heavy framework lock-in. Combines a local Markdown engine, instant client-side search, and production-ready modular architecture.',
    },
    problem: {
      'pt-BR':
        'Portais de documentação tradicionais frequentemente impõem configurações extensas, bundles pesados ou dependências externas para busca e renderização. O objetivo foi entregar uma experiência de leitura e navegação de nível comercial rodando 100% no cliente com build enxuto e alta confiabilidade.',
      en: 'Traditional documentation portals often impose heavy configuration, bloated bundles, or external dependencies for search and rendering. The goal was to deliver a commercial-grade reading and navigation experience running 100% client-side with a lean build and high reliability.',
    },
    architectureHighlights: [
      {
        title: {
          'pt-BR': 'Motor Markdown Local (?raw + GFM)',
          en: 'Local Markdown Engine (?raw + GFM)',
        },
        description: {
          'pt-BR':
            'Importação direta de arquivos Markdown com suporte completo a GitHub Flavored Markdown e blocos de código copiáveis com syntax highlighting seletivo via PrismLight.',
          en: 'Direct local Markdown loading with full GitHub Flavored Markdown support and copyable code blocks powered by lightweight PrismLight syntax highlighting.',
        },
      },
      {
        title: {
          'pt-BR': 'Busca Client-Side Ctrl+K por Seção',
          en: 'Client-Side Ctrl+K Section-Level Search',
        },
        description: {
          'pt-BR':
            'Indexação em memória por seções e títulos com deep-linking direto via #anchor, navegação completa por teclado e auto-scroll suave para o resultado ativo.',
          en: 'In-memory indexing at the section and heading level with #anchor deep-linking, full keyboard navigation, and smooth auto-scroll to the active match.',
        },
      },
      {
        title: {
          'pt-BR': 'Sumário Sticky com IntersectionObserver',
          en: 'Sticky Table of Contents with IntersectionObserver',
        },
        description: {
          'pt-BR':
            'Rastreamento preciso do tópico visível durante a leitura sem listeners pesados de scroll, preservando fluidez em documentos longos.',
          en: 'Accurate active-heading tracking while reading without heavy scroll listeners, preserving smooth performance across long documents.',
        },
      },
      {
        title: {
          'pt-BR': 'Qualidade, Performance & Zero-Flash Dark Mode',
          en: 'Quality, Performance & Zero-Flash Dark Mode',
        },
        description: {
          'pt-BR':
            '56 testes automatizados em Vitest, tipagem estrita sem any, divisão estratégica de vendor chunks no Vite 8 e tema hidratado antes da primeira pintura.',
          en: '56 automated Vitest tests, strict TypeScript with zero any, strategic vendor chunk splitting in Vite 8, and theme hydration before first paint.',
        },
      },
    ],
    techStack: ['React', 'TypeScript', 'Vite 8', 'Tailwind CSS v4', 'Vitest'],
    metrics: [
      {
        value: '56',
        label: {
          'pt-BR': 'Testes automatizados (Vitest)',
          en: 'Automated tests (Vitest)',
        },
      },
      {
        value: 'Ctrl+K',
        label: {
          'pt-BR': 'Busca por seção + #anchor',
          en: 'Section-level search + #anchor',
        },
      },
      {
        value: '0ms',
        label: {
          'pt-BR': 'Dark Mode sem flash',
          en: 'Zero-flash Dark Mode',
        },
      },
      {
        value: 'Vite 8',
        label: {
          'pt-BR': 'Vendor chunk splitting',
          en: 'Vendor chunk splitting',
        },
      },
    ],
    availabilityNote: {
      title: {
        'pt-BR': 'Licença Proprietária (Pro) & Code Walkthrough',
        en: 'Proprietary License (Pro) & Code Walkthrough',
      },
      body: {
        'pt-BR':
          'A edição Lite é totalmente open-source no GitHub. O código-fonte da edição Pro é proprietário (produto comercial), estando disponível para code walkthrough ao vivo durante entrevistas técnicas.',
        en: 'The Lite edition is fully open-source on GitHub. The Pro edition source code is proprietary (commercial product) and is available for live code walkthroughs during technical interviews.',
      },
    },
    links: {
      liveDemoUrl: 'https://stellar-ui-docs-pro.pages.dev',
      liveDemoLabel: {
        'pt-BR': 'Live Demo (Pro)',
        en: 'Live Demo (Pro)',
      },
      repoUrl: 'https://github.com/luccasalessouza/stellar-ui-docs',
      repoLabel: {
        'pt-BR': 'GitHub (Open-Source Lite)',
        en: 'GitHub (Open-Source Lite)',
      },
      productUrl: 'https://luccasales.gumroad.com/l/stellar-ui-pro',
      productLabel: {
        'pt-BR': 'Edição Pro (Gumroad)',
        en: 'Pro Edition (Gumroad)',
      },
    },
  },
  {
    slug: 'escala-de-limpeza',
    status: {
      key: 'in-progress',
      label: {
        'pt-BR': 'Em desenvolvimento',
        en: 'In Progress',
      },
    },
    category: {
      'pt-BR': 'Front-End · Aplicação Web',
      en: 'Front-End · Web Application',
    },
    title: {
      'pt-BR': 'Escala de Limpeza',
      en: 'Escala de Limpeza (Chore Scheduler)',
    },
    tagline: {
      'pt-BR': 'Automação justa de escalas semanais para residências compartilhadas',
      en: 'Fair weekly chore schedule automation for shared households',
    },
    overview: {
      'pt-BR':
        'Aplicação web em React e TypeScript projetada para gerar automaticamente escalas semanais de limpeza em repúblicas e apartamentos compartilhados, equilibrando carga entre moradores conforme a frequência de cada cômodo e a disponibilidade individual.',
      en: 'Web application in React and TypeScript designed to automatically generate weekly cleaning schedules for shared residences, balancing workload across residents according to each room frequency and individual availability.',
    },
    problem: {
      'pt-BR':
        'Em moradias compartilhadas, planilhas estáticas falham rapidamente: cômodos exigem periodicidades diferentes, moradores viajam ou têm semanas indisponíveis, e ajustes manuais geram sobrecarga desigual ou tarefas esquecidas.',
      en: 'In shared housing, static spreadsheets quickly break down: rooms require different cleaning frequencies, residents travel or have unavailable weeks, and manual edits lead to uneven workload or missed tasks.',
    },
    architectureHighlights: [
      {
        title: {
          'pt-BR': 'Motor de Distribuição e Rodízio Equilibrado',
          en: 'Fair Distribution & Rotation Engine',
        },
        description: {
          'pt-BR':
            'Camada de domínio desacoplada da UI em TypeScript puro para calcular rodízios por número de moradores, peso da tarefa e histórico recente de execuções.',
          en: 'UI-decoupled domain layer in pure TypeScript that computes rotations based on resident count, task weight, and recent completion history.',
        },
      },
      {
        title: {
          'pt-BR': 'Frequência Configurável por Cômodo',
          en: 'Per-Room Configurable Frequency',
        },
        description: {
          'pt-BR':
            'Modelagem flexível para ambientes com ciclos semanais, quinzenais ou personalizados, evitando conflitos de alocação em semanas de pico.',
          en: 'Flexible modeling for rooms with weekly, biweekly, or custom intervals, preventing allocation bottlenecks during busy weeks.',
        },
      },
      {
        title: {
          'pt-BR': 'Restrições Individuais de Disponibilidade',
          en: 'Individual Availability Constraints',
        },
        description: {
          'pt-BR':
            'Validação de indisponibilidades por morador antes da alocação, realocando tarefas automaticamente com compensação justa nas semanas seguintes.',
          en: 'Per-resident unavailability validation prior to assignment, automatically reassigning chores with fair compensation in subsequent weeks.',
        },
      },
      {
        title: {
          'pt-BR': 'Interface Reativa & Visualização Clara',
          en: 'Reactive UI & Clear Weekly View',
        },
        description: {
          'pt-BR':
            'Fluxo guiado em React e Tailwind CSS para cadastrar moradores, ajustar regras e visualizar a escala semanal pronta para compartilhamento.',
          en: 'Guided React and Tailwind CSS workflow to configure residents, adjust rules, and preview a share-ready weekly schedule.',
        },
      },
    ],
    techStack: ['React', 'TypeScript', 'Tailwind CSS'],
    metrics: [
      {
        value: 'WIP',
        label: {
          'pt-BR': 'Em desenvolvimento ativo',
          en: 'In active development',
        },
      },
      {
        value: '100%',
        label: {
          'pt-BR': 'Lógica de domínio tipada',
          en: 'Strictly typed domain logic',
        },
      },
      {
        value: 'N × M',
        label: {
          'pt-BR': 'Moradores e cômodos dinâmicos',
          en: 'Dynamic residents and rooms',
        },
      },
      {
        value: 'Regras',
        label: {
          'pt-BR': 'Restrições de disponibilidade',
          en: 'Availability constraints',
        },
      },
    ],
    availabilityNote: {
      title: {
        'pt-BR': 'Status de Desenvolvimento',
        en: 'Development Status',
      },
      body: {
        'pt-BR':
          'Projeto atualmente em desenvolvimento. O repositório público e a demonstração online serão adicionados assim que a primeira versão estável for publicada.',
        en: 'Currently in active development. The public repository and live demo will be published once the first stable release is complete.',
      },
    },
    links: {},
  },
  {
    slug: 'otimizador-escalas-clt',
    status: {
      key: 'completed',
      label: {
        'pt-BR': 'Concluído · Otimização',
        en: 'Completed · Optimization',
      },
    },
    category: {
      'pt-BR': 'Otimização Combinatória · C++',
      en: 'Combinatorial Optimization · C++',
    },
    title: {
      'pt-BR': 'Otimizador de Escalas CLT (Nurse Rostering Problem)',
      en: 'CLT Shift Optimizer (Nurse Rostering Problem)',
    },
    tagline: {
      'pt-BR': 'Solver meta-heurístico em C++17 para escalonamento de turnos sob regras da CLT',
      en: 'C++17 metaheuristic solver for shift scheduling under Brazilian CLT labor rules',
    },
    overview: {
      'pt-BR':
        'Solver de otimização combinatória desenvolvido em C++17 para o Nurse Rostering Problem adaptado às exigências trabalhistas da CLT, combinando Busca Tabu e Recozimento Simulado (Simulated Annealing) para gerar escalas válidas e equilibradas.',
      en: 'Combinatorial optimization solver built in C++17 for the Nurse Rostering Problem adapted to Brazilian CLT labor regulations, combining Tabu Search and Simulated Annealing to produce feasible and well-balanced shift schedules.',
    },
    problem: {
      'pt-BR':
        'Montar escalas hospitalares é um problema NP-difícil: cada turno exige cobertura mínima enquanto a legislação (CLT) impõe limites rígidos de jornada, descansos interjornada, folgas semanais e restrições de plantões consecutivos, tornando a busca manual demorada e sujeita a violações.',
      en: 'Building hospital shift rosters is an NP-hard problem: every shift requires minimum coverage while CLT labor law enforces strict limits on weekly hours, inter-shift rest, weekly days off, and consecutive night shifts, making manual scheduling slow and error-prone.',
    },
    architectureHighlights: [
      {
        title: {
          'pt-BR': 'Modelagem de Restrições Hard e Soft (CLT)',
          en: 'Hard & Soft Constraint Modeling (CLT)',
        },
        description: {
          'pt-BR':
            'Função objetivo baseada em penalidades diferenciadas que separa regras obrigatórias de cobertura/CLT (hard) de critérios de justiça e preferência (soft).',
          en: 'Weighted penalty objective function separating mandatory coverage and CLT compliance rules (hard) from fairness and preference goals (soft).',
        },
      },
      {
        title: {
          'pt-BR': 'Busca Tabu (Tabu Search)',
          en: 'Tabu Search Metaheuristic',
        },
        description: {
          'pt-BR':
            'Exploração de vizinhanças de troca e realocação de turnos com lista tabu de curto prazo e critério de aspiração para escapar de ótimos locais.',
          en: 'Exploration of shift-swap and reassignment neighborhoods using short-term tabu memory and aspiration criteria to escape local optima.',
        },
      },
      {
        title: {
          'pt-BR': 'Recozimento Simulado (Simulated Annealing)',
          en: 'Simulated Annealing Diversification',
        },
        description: {
          'pt-BR':
            'Aceitação probabilística controlada de movimentos de piora sob esquema de resfriamento para diversificar a busca em instâncias altamente restritas.',
          en: 'Controlled probabilistic acceptance of uphill moves under a cooling schedule to diversify exploration across tightly constrained instances.',
        },
      },
      {
        title: {
          'pt-BR': 'Execução Eficiente em C++17',
          en: 'High-Throughput C++17 Execution',
        },
        description: {
          'pt-BR':
            'Estruturas de dados compactas e avaliação incremental de movimentos na vizinhança para processar milhares de iterações com baixo custo computacional.',
          en: 'Compact data structures and incremental move evaluation enabling thousands of neighborhood iterations with low computational overhead.',
        },
      },
    ],
    techStack: ['C++17', 'Tabu Search', 'Simulated Annealing'],
    metrics: [
      {
        value: 'C++17',
        label: {
          'pt-BR': 'Implementação nativa de alta performance',
          en: 'High-performance native engine',
        },
      },
      {
        value: '2',
        label: {
          'pt-BR': 'Meta-heurísticas (Tabu + SA)',
          en: 'Metaheuristics (Tabu + SA)',
        },
      },
      {
        value: 'CLT',
        label: {
          'pt-BR': 'Restrições trabalhistas modeladas',
          en: 'Modeled labor-law constraints',
        },
      },
      {
        value: 'NP-Hard',
        label: {
          'pt-BR': 'Classe do problema resolvido',
          en: 'Problem complexity class',
        },
      },
    ],
    availabilityNote: {
      title: {
        'pt-BR': 'Acesso ao Código & Artigo Técnico',
        en: 'Source Code Access & Technical Article',
      },
      body: {
        'pt-BR': 'Código restrito — artigo técnico disponível mediante solicitação / em breve.',
        en: 'Restricted source code — technical article available upon request / coming soon.',
      },
    },
    links: {
      articleUrl: '',
      articleLabel: {
        'pt-BR': 'Ler artigo técnico',
        en: 'Read technical article',
      },
    },
  },
  {
    slug: 'visualizador-arvores-vasculares',
    status: {
      key: 'completed',
      label: {
        'pt-BR': 'Concluído · Científico',
        en: 'Completed · Scientific',
      },
    },
    category: {
      'pt-BR': 'Visualização Científica · Python',
      en: 'Scientific Visualization · Python',
    },
    title: {
      'pt-BR': 'Visualizador 3D de Árvores Vasculares',
      en: '3D Vascular Tree Visualizer',
    },
    tagline: {
      'pt-BR': 'Ferramenta interativa 2D/3D para inspeção de modelos vasculares no formato VTK',
      en: 'Interactive 2D/3D tool for inspecting vascular network models in VTK format',
    },
    overview: {
      'pt-BR':
        'Ferramenta de visualização científica desenvolvida em Python com VTK para carregar, renderizar e explorar estruturas vasculares em 2D e 3D, facilitando a análise geométrica de ramificações e segmentos produzidos por simulações computacionais.',
      en: 'Scientific visualization tool built with Python and VTK to load, render, and explore vascular structures in 2D and 3D, supporting geometric inspection of branching topologies produced by computational simulations.',
    },
    problem: {
      'pt-BR':
        'Modelos computacionais de árvores vasculares em arquivos VTK agregam milhares de segmentos e bifurcações tridimensionais difíceis de validar em tabelas numéricas, exigindo uma interface dedicada para inspeção visual rápida em múltiplos ângulos.',
      en: 'Computational vascular tree models stored in VTK files aggregate thousands of 3D segments and bifurcations that are difficult to validate numerically, requiring a dedicated tool for rapid multi-angle visual inspection.',
    },
    architectureHighlights: [
      {
        title: {
          'pt-BR': 'Pipeline de Leitura & Mapeamento VTK',
          en: 'VTK Data Ingestion & Rendering Pipeline',
        },
        description: {
          'pt-BR':
            'Carregamento direto de malhas e grafos geométricos VTK convertidos em mappers e actors configuráveis com suporte a atributos escalares.',
          en: 'Direct loading of VTK geometric meshes and graphs mapped into configurable mappers and actors with scalar attribute support.',
        },
      },
      {
        title: {
          'pt-BR': 'Exploração em 2D e 3D',
          en: '2D and 3D Inspection Modes',
        },
        description: {
          'pt-BR':
            'Visualização complementar em projeção bidimensional e cena tridimensional para conferir topologia, profundidade e distribuição espacial dos vasos.',
          en: 'Complementary 2D projection and 3D scene rendering to inspect vessel topology, depth, and spatial distribution.',
        },
      },
      {
        title: {
          'pt-BR': 'Controle Interativo de Câmera',
          en: 'Interactive Camera Controls',
        },
        description: {
          'pt-BR':
            'Interação em tempo real com rotação orbital, zoom e panorâmica para examinar regiões densas de ramificação sem perda de contexto.',
          en: 'Real-time orbit, zoom, and pan controls to inspect dense branching regions without losing spatial context.',
        },
      },
      {
        title: {
          'pt-BR': 'Arquitetura Modular em Python',
          en: 'Modular Python Architecture',
        },
        description: {
          'pt-BR':
            'Separação limpa entre leitura de arquivos, filtros de processamento VTK e configuração de cena para reutilização em diferentes datasets.',
          en: 'Clean separation between file readers, VTK processing filters, and scene configuration for reuse across datasets.',
        },
      },
    ],
    techStack: ['Python', 'VTK'],
    metrics: [
      {
        value: '2D / 3D',
        label: {
          'pt-BR': 'Modos de visualização suportados',
          en: 'Supported visualization modes',
        },
      },
      {
        value: 'VTK',
        label: {
          'pt-BR': 'Leitura e renderização nativa',
          en: 'Native reading and rendering',
        },
      },
      {
        value: 'Python',
        label: {
          'pt-BR': 'Pipeline científico modular',
          en: 'Modular scientific pipeline',
        },
      },
      {
        value: 'Interativo',
        label: {
          'pt-BR': 'Navegação de câmera em tempo real',
          en: 'Real-time camera navigation',
        },
      },
    ],
    availabilityNote: {
      title: {
        'pt-BR': 'Detalhes Técnicos & Apresentação',
        en: 'Technical Details & Walkthrough',
      },
      body: {
        'pt-BR':
          'Projeto acadêmico/científico em Python e VTK; detalhes de implementação e pipeline gráfico disponíveis para discussão em entrevistas técnicas.',
        en: 'Academic/scientific project built with Python and VTK; implementation and rendering pipeline details available for discussion in technical interviews.',
      },
    },
    links: {},
  },
];

export function getProjectBySlug(slug: string): Project | undefined {
  return projects.find((project) => project.slug === slug);
}
