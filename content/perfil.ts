export const perfil = {
  nome: "Henrique Militão",
  cargo: "Desenvolvedor back-end e full stack júnior",
  site: "https://henrique-militao-dev.vercel.app",
  email: "henriquemilitao35@gmail.com",
  linkedin: "https://www.linkedin.com/in/henrique-militao",
  github: "https://github.com/henriquemilitao",
  repositorio: "https://github.com/henriquemilitao/portfolio",
  curriculo: "/Curriculo_Henrique_Militao.pdf",
  resumo:
    "Em 2026 coloquei dois produtos no ar: um sistema usado por médicos e o app de uma escola de música. Busco vaga júnior, remota ou em Campo Grande, MS.",
  sobre: [
    "Moro em Campo Grande, MS, e me formei em Engenharia de Software pela UFMS em dezembro de 2025. Em 2026 trabalhei nos meus próprios projetos, do banco de dados à loja de aplicativos.",
    "Uso o Claude Code no dia a dia. Eu defino o que fazer, testo no computador e no celular, e nada vai para produção sem os testes passarem. Meu inglês é intermediário.",
    "Também sou professor de música e toco baixo. Por isso a página abre com quatro cordas, uma para cada projeto.",
  ],
};

export type Experiencia = {
  periodo: string;
  cargo: string;
  onde: string;
  itens: string[];
};

export const experiencias: Experiencia[] = [
  {
    periodo: "Setembro de 2026 até hoje",
    cargo: "Desenvolvedor full stack",
    onde: "WardMed, projeto próprio em sociedade",
    itens: [
      "Único desenvolvedor, do zero: API, banco, site, app e infraestrutura.",
      "Cerca de 1.500 testes automatizados, deploy na Railway e na Vercel e backup diário com GitHub Actions.",
    ],
  },
  {
    periodo: "Janeiro de 2026 até hoje",
    cargo: "Desenvolvedor full stack autônomo",
    onde: "Pianíssima, Sua Obra, sites e landing pages",
    itens: [
      "App de escola de música na Google Play, com mensalidade por Pix.",
      "Plataforma para construtora, com fotos na AWS e controle de gastos e aportes.",
    ],
  },
  {
    periodo: "Março a dezembro de 2025",
    cargo: "Desenvolvedor back-end",
    onde: "Núcleo de Práticas em Engenharia de Software, UFMS",
    itens: [
      "Transcornea, na área da saúde: API em NestJS, PostgreSQL com TypeORM e rotas documentadas em Swagger.",
      "Case Link, gestão de investigações: Laravel e SQL Server. Montei o ambiente Docker da equipe e os testes com Pest e Laravel Dusk.",
      "Extensão certificada de 544 horas, em equipe, com Scrum.",
    ],
  },
  {
    periodo: "Dezembro de 2025",
    cargo: "Bacharel em Engenharia de Software",
    onde: "Universidade Federal de Mato Grosso do Sul (UFMS)",
    itens: [],
  },
];

/** Cada tecnologia vem com o lugar em que foi usada de verdade. */
export const tecnologias: { nome: string; onde: string }[] = [
  { nome: "Node.js, NestJS e TypeScript", onde: "WardMed, Pianíssima, Sua Obra, robo-atendente e Transcornea" },
  { nome: "PostgreSQL e Prisma", onde: "WardMed, Pianíssima, Sua Obra, robo-atendente e UpMoney" },
  { nome: "React e Next.js", onde: "Sua Obra, UpMoney, site da Pianíssima e este site" },
  { nome: "React Native (Expo)", onde: "WardMed e Pianíssima, no celular e na web" },
  { nome: "Vitest, Jest, Pest e Laravel Dusk", onde: "Testes no WardMed, na Pianíssima, no robo-atendente e no Case Link" },
  { nome: "Docker, GitHub Actions, Railway e Vercel", onde: "WardMed, no ambiente local, nas entregas e nos backups" },
  { nome: "AWS S3", onde: "Fotos e vídeos da Sua Obra" },
  { nome: "API da Anthropic (IA)", onde: "Textos de alta no WardMed e conversa no robo-atendente" },
  { nome: "PHP, Laravel e SQL Server", onde: "Case Link" },
];
