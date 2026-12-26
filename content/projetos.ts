export type Tela = {
  arquivo: string;
  alt: string;
  tipo: "computador" | "tablet" | "celular";
  largura: number;
  altura: number;
};

export type Projeto = {
  slug: string;
  nome: string;
  /** Frase curta que acompanha a corda na página inicial. */
  corda: string;
  resumo: string;
  situacao: string;
  periodo: string;
  papel: string;
  stack: string[];
  links: { texto: string; url: string }[];
  /** Cores tiradas da identidade de cada produto. */
  cores: { fundo: string; texto: string; apoio: string };
  /** Como as telas de destaque se arrumam na vitrine. */
  vitrine: "tablet-e-celular" | "celulares" | "computador";
  problema: string;
  solucao: string;
  resultado: string;
  decisoes: { titulo: string; texto: string }[];
  destaque: Tela[];
  /** Cada linha junta uma tela larga e uma de celular, com a mesma altura. */
  galeria: Tela[][];
};

const computador = (arquivo: string, alt: string, largura = 2200, altura = 1375): Tela => ({
  arquivo: `/projetos/${arquivo}.webp`,
  alt,
  tipo: "computador",
  largura,
  altura,
});

const tablet = (arquivo: string, alt: string, largura: number, altura: number): Tela => ({
  arquivo: `/projetos/${arquivo}.webp`,
  alt,
  tipo: "tablet",
  largura,
  altura,
});

const celular = (arquivo: string, alt: string, largura = 900, altura = 1948): Tela => ({
  arquivo: `/projetos/${arquivo}.webp`,
  alt,
  tipo: "celular",
  largura,
  altura,
});

export const projetos: Projeto[] = [
  {
    slug: "wardmed",
    nome: "WardMed",
    corda: "Usado por médicos",
    resumo: "O médico registra a evolução ao lado do leito e copia o texto pronto no computador do hospital.",
    situacao: "Site no ar, usado por médicos. App Android em análise na Google Play.",
    periodo: "Desde setembro de 2026",
    papel: "Único desenvolvedor, sócio do projeto",
    stack: ["NestJS", "Prisma", "PostgreSQL", "React Native (Expo)", "TypeScript", "Vitest", "Docker", "GitHub Actions"],
    links: [{ texto: "wardmed.com.br", url: "https://wardmed.com.br" }],
    cores: { fundo: "#052d39", texto: "#ffffff", apoio: "#a9e0cb" },
    vitrine: "tablet-e-celular",
    problema:
      "Todo dia, o médico de enfermaria escreve como está cada paciente: é a evolução. Ele examina ao lado do leito e depois precisa passar tudo para o sistema do hospital, no computador da sala.",
    solucao:
      "No iPad ou no celular, ele marca as opções e o texto da evolução sai pronto. Na sala, abre o site, confere e copia. A ideia nasceu de um amigo, que tinha um protótipo. Eu escrevi o sistema do zero: banco, API, site e app.",
    resultado:
      "O site está no ar e médicos já usam. O app Android está em análise na Google Play. É um projeto em sociedade, e eu cuido de todo o desenvolvimento.",
    decisoes: [
      {
        titulo: "Um código só para site e app",
        texto:
          "O mesmo projeto em React Native gera o site e o app Android, com layout próprio para celular, tablet e computador. Assim, uma pessoa só consegue manter todas as telas.",
      },
      {
        titulo: "Busca que acerta o código da doença",
        texto:
          "Os 12 mil códigos da CID-10 ficam em um índice na memória, com peso maior para as palavras raras. Em 26 hipóteses de teste, o código certo em primeiro lugar passou de 10 para 22, sem usar IA.",
      },
      {
        titulo: "IA com teto de gasto",
        texto:
          "O texto de alta pode ser escrito com IA, pela API da Anthropic. Cada conta tem limite de uso por dia e de custo por mês, em reais.",
      },
      {
        titulo: "Sessão que dá para derrubar",
        texto: "O token leva a versão da sessão. Quando a pessoa troca a senha, a versão sobe e os outros aparelhos saem da conta.",
      },
      {
        titulo: "Backup que se prova",
        texto: "Todo dia, de madrugada, o GitHub Actions gera uma cópia criptografada do banco e testa a restauração dela.",
      },
      {
        titulo: "Cerca de 1.500 testes",
        texto: "Eles cobrem as regras, a API e os textos gerados, e rodam antes de cada entrega.",
      },
    ],
    destaque: [
      tablet("wardmed-paciente", "Tela do paciente no WardMed, com as evoluções à esquerda e o texto do dia à direita", 2200, 1238),
      celular("wardmed-celular-evolucao", "Nova evolução no celular, com opções para marcar", 924, 1579),
    ],
    galeria: [
      [
        tablet("wardmed-censo", "Lista de pacientes internados, com leito, diagnóstico e situação do dia", 2000, 1125),
        celular("wardmed-celular-censo", "A mesma lista no celular", 924, 1579),
      ],
      [
        celular("wardmed-celular-texto", "Texto da evolução pronto para copiar", 924, 1579),
        tablet("wardmed-nova-evolucao", "Nova evolução no tablet, com as opções e o texto lado a lado", 2000, 1125),
      ],
    ],
  },
  {
    slug: "pianissima",
    nome: "Pianíssima",
    corda: "Na Google Play",
    resumo: "O aluno vê as aulas e paga a mensalidade por Pix. A escola cuida da agenda e das faturas no mesmo lugar.",
    situacao: "App na Google Play e versão web no ar.",
    periodo: "Desde junho de 2026",
    papel: "Único desenvolvedor",
    stack: ["NestJS", "Prisma", "PostgreSQL", "React Native (Expo)", "TypeScript", "Mercado Pago", "Jest", "Docker"],
    links: [
      { texto: "Google Play", url: "https://play.google.com/store/apps/details?id=com.henrique_militao.pianissima" },
      { texto: "Site da escola", url: "https://pianissima.com.br" },
    ],
    cores: { fundo: "#f1e6d3", texto: "#231d14", apoio: "#7a5521" },
    vitrine: "celulares",
    problema:
      "Uma escola de música precisa saber, todo dia, quem tem aula, quem faltou e quem pagou. O aluno precisa achar isso sem perguntar.",
    solucao:
      "Um app com três áreas: aluno, professor e administração. A matrícula gera as aulas e as faturas, e uma tarefa agendada renova o período. O aluno gera o Pix no app, e a fatura fica paga sozinha quando o Mercado Pago avisa.",
    resultado: "Está publicado na Google Play, com versão web para quem usa iPhone ou computador. É o app da escola em que dou aula.",
    decisoes: [
      {
        titulo: "Meio de pagamento trocável",
        texto:
          "O pagamento fica atrás de uma interface. Quando troquei a AbacatePay pelo Mercado Pago, escrevi uma classe nova e quase nada mudou no resto.",
      },
      {
        titulo: "Fatura que não se repete",
        texto: "Cada fatura tem uma chave formada pelo aluno e pelo período. Se a tarefa rodar duas vezes, não nasce cobrança em dobro.",
      },
      {
        titulo: "Aviso de pagamento conferido",
        texto: "O sistema só aceita o aviso do Mercado Pago quando a assinatura confere.",
      },
      {
        titulo: "Teste longe dos dados reais",
        texto: "A versão web escolhe a API pelo endereço em que foi aberta. Endereço desconhecido cai sempre no ambiente de testes.",
      },
    ],
    destaque: [
      celular("pianissima-inicio", "Início do aluno, com a próxima aula e a última anotação do professor"),
      celular("pianissima-pix", "Pagamento da mensalidade por Pix, com QR Code de exemplo"),
      celular("pianissima-faturas", "Faturas do aluno, pagas e em aberto"),
    ],
    galeria: [
      [
        computador("pianissima-agenda", "Agenda da semana no computador, com as aulas de cada professor"),
        celular("pianissima-aulas", "Próximas aulas do aluno"),
      ],
    ],
  },
  {
    slug: "sua-obra",
    nome: "Sua Obra",
    corda: "Para construtora",
    resumo: "O investidor acompanha cada etapa da obra por fotos. A construtora controla gastos e aportes.",
    situacao: "No ar. Só entra quem a construtora cadastra.",
    periodo: "Janeiro a junho de 2026",
    papel: "Único desenvolvedor",
    stack: ["NestJS", "Prisma", "PostgreSQL", "React", "TypeScript", "AWS S3", "Docker"],
    links: [],
    cores: { fundo: "#1d49b8", texto: "#ffffff", apoio: "#cfdcff" },
    vitrine: "computador",
    problema: "Quem investe em uma obra quer saber se ela anda e para onde vai o dinheiro, sem depender de foto solta em conversa.",
    solucao:
      "Uma plataforma com as etapas da obra, as fotos de cada avanço e o retorno previsto de cada investidor. A construtora lança os gastos e vê o total por categoria, por semana e por mês.",
    resultado: "Está no ar. A construtora cadastra cada pessoa como administrador, sócio ou investidor, e a tela muda conforme o papel.",
    decisoes: [
      {
        titulo: "Foto no disco ou na AWS",
        texto: "O armazenamento é uma classe trocável: disco no meu computador, S3 em produção. As imagens são reduzidas antes de salvar.",
      },
      {
        titulo: "Dinheiro em centavos",
        texto: "Todo valor é número inteiro, em centavos, para não perder precisão em soma e porcentagem.",
      },
      {
        titulo: "Registro de acesso enxuto",
        texto: "Cada pessoa tem os cinco últimos acessos guardados, com aparelho e navegador. Os antigos saem na mesma transação.",
      },
      {
        titulo: "Cada um vê o que pode",
        texto: "O administrador vê tudo. O sócio vê a obra e os gastos. O investidor vê a obra e o próprio investimento.",
      },
    ],
    destaque: [computador("sua-obra-gastos", "Gastos da obra por categoria e por semana, com o orçamento usado")],
    galeria: [
      [
        computador("sua-obra-visao-geral", "Visão geral da obra, com o investimento e o cronograma"),
        celular("sua-obra-celular", "A mesma visão no celular"),
      ],
      [
        celular("sua-obra-celular-gastos", "Gastos da obra no celular"),
        computador("sua-obra-investidores", "Lista de investidores, com o total combinado e o que falta receber"),
      ],
    ],
  },
  {
    slug: "robo-atendente",
    nome: "robo-atendente",
    corda: "Protótipo com IA",
    resumo: "Tira dúvidas, mostra os horários livres e marca o cliente em uma conversa de WhatsApp.",
    situacao: "Protótipo pronto para teste, ainda sem cliente.",
    periodo: "Dezembro de 2026",
    papel: "Projeto próprio",
    stack: ["NestJS", "Prisma", "PostgreSQL", "TypeScript", "API da Anthropic", "Vitest", "Docker"],
    links: [],
    cores: { fundo: "#ffc9c0", texto: "#4d0d2a", apoio: "#7a1541" },
    vitrine: "celulares",
    problema: "Em clínica pequena, quem responde o WhatsApp costuma ser quem está atendendo. A mensagem espera, e o horário fica vago.",
    solucao:
      "Um atendente com IA que conversa, consulta a agenda e marca. Quando não sabe a resposta, chama a equipe em vez de inventar. A clínica acompanha tudo em um painel.",
    resultado: "O robô, o painel e o site estão prontos, com 60 testes automatizados. O próximo passo é ligar no WhatsApp de uma clínica.",
    decisoes: [
      {
        titulo: "A IA conversa, o código decide",
        texto: "Horário livre, conflito e cancelamento são regras do sistema. A IA faz o pedido, e o sistema confere antes de marcar.",
      },
      {
        titulo: "Uma instalação, várias clínicas",
        texto: "Cada clínica é um arquivo com serviços, preços e regras. Do mesmo arquivo sai o site de apresentação dela.",
      },
      {
        titulo: "Testar sem gastar",
        texto: "Os testes conversam com uma IA de mentira, que responde no mesmo formato da verdadeira.",
      },
      {
        titulo: "Um “oi” não gasta IA",
        texto: "Saudação tem resposta pronta. A IA só entra quando existe algo para resolver.",
      },
    ],
    destaque: [
      celular("robo-conversa", "Conversa de exemplo: a cliente pergunta o preço, escolhe o horário e fica marcada", 900, 1835),
      celular("robo-agenda", "Agenda do painel da clínica, com os clientes do dia", 900, 1718),
      celular("robo-site", "Site de apresentação de uma clínica de exemplo, com os serviços e os preços"),
    ],
    galeria: [],
  },
];

export const acharProjeto = (slug: string) => projetos.find((p) => p.slug === slug);

export const proximoProjeto = (slug: string) => {
  const i = projetos.findIndex((p) => p.slug === slug);
  return projetos[(i + 1) % projetos.length];
};

export type OutroProjeto = {
  nome: string;
  ano: string;
  texto: string;
  stack: string;
  link: { texto: string; url: string };
  imagem: { arquivo: string; largura: number; altura: number; alt: string };
};

export const outrosProjetos: OutroProjeto[] = [
  {
    nome: "Brinde",
    ano: "2026",
    texto:
      "Paquera para usar dentro do bar: a pessoa escaneia o QR Code da mesa e brinda com quem curtir. É uma demonstração, com gente inventada.",
    stack: "React e TypeScript",
    link: { texto: "Abrir o site", url: "https://brinde-one.vercel.app" },
    imagem: {
      arquivo: "/projetos/brinde.webp",
      largura: 1400,
      altura: 900,
      alt: "Página inicial do Brinde, com uma bandeja de bar ilustrada",
    },
  },
  {
    nome: "Anjo de Plantão",
    ano: "2026",
    texto: "Mostra o risco de cada coisa do dia a dia, de moto a maratona, com humor e dado de verdade.",
    stack: "React e TypeScript",
    link: { texto: "Abrir o site", url: "https://anjo-de-plantao.vercel.app" },
    imagem: {
      arquivo: "/projetos/anjo-de-plantao.webp",
      largura: 1400,
      altura: 900,
      alt: "Página inicial do Anjo de Plantão, com placas de trânsito ilustradas",
    },
  },
  {
    nome: "Site da Pianíssima",
    ano: "2026",
    texto: "Site da escola de música, com piano, violão e bateria que dá para tocar no navegador.",
    stack: "Next.js e Tailwind CSS",
    link: { texto: "Abrir o site", url: "https://pianissima.com.br" },
    imagem: {
      arquivo: "/projetos/site-pianissima.webp",
      largura: 1400,
      altura: 900,
      alt: "Site da Pianíssima, com um piano que dá para tocar",
    },
  },
  {
    nome: "UpMoney",
    ano: "2025",
    texto: "Controle financeiro pessoal que calcula quanto dá para gastar em cada semana do mês.",
    stack: "Next.js, Prisma e PostgreSQL",
    link: { texto: "Ver o código", url: "https://github.com/henriquemilitao/custos-militao" },
    imagem: { arquivo: "/projetos/upmoney.webp", largura: 1400, altura: 900, alt: "Resumo do mês no UpMoney, com um gráfico de rosca" },
  },
];

export const landingPages = [
  { texto: "uma construtora", url: "https://sua-obra-invest.vercel.app" },
  { texto: "um curso de inglês", url: "https://max-fluence-lp.vercel.app" },
];
