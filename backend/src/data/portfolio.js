const portfolioProfile = {
  name: 'Seu Nome',
  role: 'Desenvolvedor Full Stack',
  location: 'Brasil',
  email: 'seu-email@exemplo.com',
  bio: 'Construo produtos digitais com foco em performance, experiencia do usuario e codigo limpo.'
};

const portfolioStats = [
  { label: 'Anos de experiencia', value: '3+' },
  { label: 'Projetos entregues', value: '20+' },
  { label: 'Tecnologias principais', value: 'React, Node.js, SQL' }
];

const portfolioProjects = [
  {
    id: 'analytics-hub',
    name: 'Analytics Hub',
    description:
      'Painel para acompanhamento de indicadores de negocio com filtros, graficos e exportacao de relatorios.',
    stack: ['React', 'Node.js', 'PostgreSQL'],
    repoUrl: 'https://github.com/seu-usuario/analytics-hub',
    demoUrl: 'https://analytics-hub.demo',
    status: 'Producao'
  },
  {
    id: 'fintrack-api',
    name: 'FinTrack API',
    description:
      'API REST para gestao financeira com autenticacao JWT, logs estruturados e testes automatizados.',
    stack: ['Node.js', 'Express', 'MongoDB'],
    repoUrl: 'https://github.com/seu-usuario/fintrack-api',
    demoUrl: 'https://fintrack-api.docs',
    status: 'Open Source'
  },
  {
    id: 'hiring-portal',
    name: 'Hiring Portal',
    description:
      'Plataforma de vagas com fluxo completo de candidatura, painel administrativo e notificacoes por email.',
    stack: ['Next.js', 'Prisma', 'PostgreSQL'],
    repoUrl: 'https://github.com/seu-usuario/hiring-portal',
    demoUrl: 'https://hiring-portal.demo',
    status: 'MVP'
  }
];

const integrations = [
  {
    id: 'github',
    name: 'GitHub API',
    description:
      'Leitura de perfil e repositorios publicos para exibir contribuicoes recentes e stacks utilizadas.'
  },
  {
    id: 'email',
    name: 'Contato via API',
    description: 'Endpoint de contato pronto para plugar em servicos como Resend, SendGrid ou AWS SES.'
  },
  {
    id: 'monitoring',
    name: 'Observabilidade',
    description: 'Estrutura preparada para metricas e logs com ferramentas como Sentry, Datadog e OpenTelemetry.'
  }
];

export { integrations, portfolioProfile, portfolioProjects, portfolioStats };
