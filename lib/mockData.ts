import type { Curriculo } from '@/types/curriculo';

export const initialCurriculos: Curriculo[] = [
  {
    id: '1',
    nome: 'Ana Beatriz Silva',
    cargo: 'Analista de Marketing',
    email: 'ana.silva@email.com',
    telefone: '(11) 91234-5678',
    cpf: '123.456.789-00',
    resumo: 'Profissional com ampla experiência em estratégias digitais, SEO e campanhas de alta conversão.',
    competencias: ['SEO', 'Google Ads', 'Comunicação', 'Planejamento'],
    experiencias: [
      {
        empresa: 'Agência Smart',
        cargo: 'Analista de Marketing Digital',
        periodo: '2022 - 2024',
        atividades: 'Planejamento de campanhas, análise de métricas e aumento de conversão em 24%.',
      },
    ],
    formacoes: [
      {
        instituicao: 'Universidade Federal',
        curso: 'Publicidade e Propaganda',
        periodo: '2018 - 2021',
      },
    ],
    foto: '/avatar-placeholder.svg',
  },
  {
    id: '2',
    nome: 'Bruno Costa',
    cargo: 'Desenvolvedor Front-end',
    email: 'bruno.costa@email.com',
    telefone: '(21) 99876-5432',
    cpf: '987.654.321-00',
    resumo: 'Especialista em React e Next.js, com foco em interfaces acessíveis e performáticas.',
    competencias: ['React', 'Next.js', 'TypeScript', 'Tailwind'],
    experiencias: [
      {
        empresa: 'Tech Lab',
        cargo: 'Desenvolvedor Front-end',
        periodo: '2021 - 2024',
        atividades: 'Construção de painéis e sistemas modulares com React e Next.js.',
      },
    ],
    formacoes: [
      {
        instituicao: 'Instituto de Informática',
        curso: 'Ciência da Computação',
        periodo: '2017 - 2021',
      },
    ],
    foto: '/avatar-placeholder.svg',
  },
];
