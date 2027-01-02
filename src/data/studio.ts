
export type ServiceId =
  | "site-institucional"
  | "landing-page"
  | "loja-sob-medida"
  | "portfolio"
  | "full-stack"
  | "saas-gestao"
  | "manutencao";

export interface StudioService {
  id: ServiceId;
  index: string;
  title: string;
  tag: string;
  shortDescription: string;
  fullDescription: string;
  timeline: string;
  priceLabel?: string;
  deliverables: string[];
}

export interface ProcessStep {
  number: string;
  title: string;
  time: string;
  description: string;
}

export interface ShowcaseProject {
  id: string;
  name: string;
  category: string;
  imageUrl: string;
  fullImageUrl?: string;
  imageAlt: string;
  summary: string;
  deliverables: string[];
  serviceId: ServiceId;
  liveUrl?: string;
}

export interface PreviewExample {
  id: string;
  title: string;
  segment: string;
  imageUrl: string;
  imageAlt: string;
  summary: string;
  features: string[];
  href: string;
}

export const PREVIEW_EXAMPLES: PreviewExample[] = [
  {
    id: "petshop-agendamento",
    title: "Petshop com agendamento",
    segment: "Pet shop · Banho e tosa",
    imageUrl: "/previa-petshop.webp",
    imageAlt:
      "Prévia demonstrativa de site de petshop: tosadora segurando um cachorro pequeno enrolado em toalha após o banho",
    summary:
      "Exemplo de site para petshop com serviços, preços de referência e agendamento interativo que monta a mensagem e confirma pelo WhatsApp.",
    features: ["Agendamento online", "Preço por porte", "Confirmação no WhatsApp"],
    href: "/previas/petshop",
  },
  {
    id: "barbearia-agendamento",
    title: "Barbearia com agendamento",
    segment: "Barbearia · Corte e barba",
    imageUrl: "/previa-barbearia.webp",
    imageAlt: "Prévia demonstrativa de site de barbearia: barbeiro aparando a barba de um cliente",
    summary:
      "Exemplo de site para barbearia com serviços, preços, escolha do barbeiro e agendamento de horário confirmado pelo WhatsApp.",
    features: ["Escolha do barbeiro", "Horários livres/ocupados", "Confirmação no WhatsApp"],
    href: "/previas/barbearia",
  },
  {
    id: "estetica-agendamento",
    title: "Estética com agendamento",
    segment: "Estética · Beleza e bem-estar",
    imageUrl: "/previa-estetica.webp",
    imageAlt: "Prévia demonstrativa de site de estética: tratamento facial em ambiente claro e elegante",
    summary:
      "Exemplo de site para clínica de estética com procedimentos, pacotes e agendamento de avaliação pelo WhatsApp.",
    features: ["Procedimentos e pacotes", "Agendamento de avaliação", "Confirmação no WhatsApp"],
    href: "/previas/estetica",
  },
  {
    id: "oficina-orcamento",
    title: "Oficina com orçamento online",
    segment: "Oficina · Mecânica e estética automotiva",
    imageUrl: "/previa-oficina.webp",
    imageAlt: "Prévia demonstrativa de site de oficina: mecânico inspecionando um carro no elevador",
    summary:
      "Exemplo de site para oficina com serviços, agendamento de revisão e pedido de orçamento detalhado pelo WhatsApp.",
    features: ["Agendamento de revisão", "Orçamento pelo WhatsApp", "Serviços e prazos"],
    href: "/previas/oficina",
  },
  {
    id: "lancheria-cardapio",
    title: "Lancheria com cardápio digital",
    segment: "Lancheria · Cardápio e pedidos",
    imageUrl: "/previa-lancheria.webp",
    imageAlt: "Prévia demonstrativa de site de lancheria: hambúrguer artesanal com fritas sobre mesa de madeira",
    summary:
      "Exemplo de cardápio digital para lancheria: o cliente monta o pedido com quantidades e envia tudo pronto pelo WhatsApp.",
    features: ["Cardápio com preços", "Montar pedido", "Enviar pelo WhatsApp"],
    href: "/previas/lancheria",
  },
];

export interface FaqItem {
  question: string;
  answer: string;
}

export const STUDIO_CONTACT = {
  whatsappDigits: "5551982533328",
  whatsappDisplay: "(51) 98253-3328",
  whatsappUrl:
    "https://wa.me/5551982533328?text=Ol%C3%A1!%20Gostaria%20de%20pedir%20um%20or%C3%A7amento%20para%20um%20site%20com%20a%20CH%20Estudio.",
  email: "estudiochweb@gmail.com",
  emailUrl: "mailto:estudiochweb@gmail.com",
  location: "Atendimento remoto para todo o Brasil",
  responseTime: "Resposta em até 1 dia útil",
};

export const STUDIO_SERVICES: StudioService[] = [
  {
    id: "landing-page",
    index: "01",
    title: "Landing Pages de Conversão",
    tag: "Para campanhas",
    shortDescription:
      "Páginas diretas ao ponto, pensadas para campanhas de anúncios, lançamentos e captação de pedidos de orçamento.",
    fullDescription:
      "Uma página só, com um objetivo só: converter. Feita para campanhas, lançamentos, captação de leads e validação de ideias. Texto, ordem das seções e chamadas para ação são desenhados para conduzir o visitante até o clique — e a página carrega rápido o bastante para não perder ninguém no caminho.",
    timeline: "3 a 5 dias úteis",
    priceLabel: "A partir de R$ 399",
    deliverables: [
      "Estrutura focada em conversão",
      "Integração com formulário, WhatsApp e e-mail",
      "Pronta para anúncios e métricas",
      "Acompanhamento de métricas de acesso e cliques",
    ],
  },
  {
    id: "portfolio",
    index: "02",
    title: "Portfólio & Site Pessoal",
    tag: "Para profissionais",
    shortDescription:
      "Galeria, trajetória e depoimentos organizados para o seu trabalho ser visto — e contratado.",
    fullDescription:
      "Para fotógrafos, arquitetos, designers, advogados, criadores e qualquer profissional cujo trabalho precisa ser visto para ser contratado. Galeria, trajetória e depoimentos organizados com o mesmo cuidado que você coloca no seu trabalho.",
    timeline: "5 a 10 dias úteis",
    priceLabel: "A partir de R$ 799",
    deliverables: [
      "Galeria de trabalhos otimizada",
      "Página sobre e depoimentos",
      "Link direto para orçamento",
    ],
  },
  {
    id: "site-institucional",
    index: "03",
    title: "Sites Institucionais",
    tag: "Para empresas",
    shortDescription:
      "Presença digital sob medida para empresas, escritórios e clínicas transmitirem autoridade desde o primeiro acesso.",
    fullDescription:
      "A casa oficial da sua empresa na internet. Apresenta quem vocês são, o que fazem e por que confiar — com estrutura para o Google entender e para o visitante entrar em contato sem esforço. Ideal para prestadores de serviço, clínicas, escritórios, indústrias e comércios que hoje dependem só de rede social.",
    timeline: "1 a 2 semanas",
    priceLabel: "A partir de R$ 999",
    deliverables: [
      "Páginas Home, Sobre, Serviços e Contato",
      "Botão direto de WhatsApp e formulário de contato",
      "Mapa e informações integrados",
      "Configuração de domínio, SSL e publicação completa",
    ],
  },
  {
    id: "loja-sob-medida",
    index: "04",
    title: "Lojas & Projetos Sob Medida",
    tag: "Para vender online",
    shortDescription:
      "Catálogos digitais, e-commerces enxutos e interfaces personalizadas para negócios prontos para vender online.",
    fullDescription:
      "Para marcas que precisam ir além do básico: vitrines online organizadas, sistemas de agendamento ou áreas personalizadas construídas do zero, sob medida para a sua operação, com estrutura limpa e escalável.",
    timeline: "2 a 3 semanas",
    priceLabel: "A partir de R$ 1.499",
    deliverables: [
      "Vitrine de produtos ou catálogo interativo sob medida",
      "Fluxo de compra ou pedido simplificado no celular",
      "Painel organizado para atualizar conteúdos com autonomia",
      "Suporte dedicado nos primeiros 30 dias após o lançamento",
    ],
  },
  {
    id: "full-stack",
    index: "05",
    title: "Site & Sistema Full Stack",
    tag: "Além da vitrine",
    shortDescription:
      "Quando o site precisa fazer mais do que mostrar: área de membros, painel administrativo e banco de dados.",
    fullDescription:
      "Quando o site precisa fazer mais do que mostrar: área de membros com login, painel administrativo, cadastros, agendamentos, integrações e banco de dados. A gente constrói a parte que o visitante vê e também o que roda por trás dela — o sistema completo, funcionando de ponta a ponta.",
    timeline: "Sob consulta",
    priceLabel: "A partir de R$ 1.999",
    deliverables: [
      "Front-end + back-end integrados",
      "Login, cadastros e painel admin",
      "Banco de dados e integrações",
    ],
  },
  {
    id: "saas-gestao",
    index: "06",
    title: "Sistemas de Gestão sob Medida (SaaS)",
    tag: "Para operar melhor",
    shortDescription:
      "Painel com login para organizar a operação — estoque, agenda, clientes, pedidos e financeiro — por assinatura, sem planilha e sem caderno.",
    fullDescription:
      "Painel com login para organizar a operação sem planilha e sem caderno. Para revendas de veículos, já temos um sistema em operação — estoque, vitrine da loja, leads, vendas e financeiro. Para oficinas, clínicas e lojas, o sistema é desenvolvido sob medida a partir do seu processo. Implantação com treinamento; a mensalidade cobre hospedagem, backups, atualizações e suporte.",
    timeline: "Sob consulta",
    priceLabel: "Implantação a partir de R$ 1.500 + R$ 300/mês",
    deliverables: [
      "Sistema para revendas de veículos já em operação",
      "Sob medida para oficinas, clínicas e lojas",
      "Implantação com treinamento da equipe",
      "Mensalidade com hospedagem, backups, atualizações e suporte",
    ],
  },
  {
    id: "manutencao",
    index: "07",
    title: "Manutenção & Evolução",
    tag: "Para quem já tem site",
    shortDescription:
      "Atualizações, segurança, backups, ajustes e novas funcionalidades depois que o site está no ar.",
    fullDescription:
      "Site no ar não é site pronto para sempre: cuidamos de atualizações, segurança, backups e ajustes, e adicionamos funcionalidades quando o negócio pede. Valores por tipo de site: landing page a partir de R$ 100/mês, institucional ou portfólio a partir de R$ 150/mês, loja ou sistema a partir de R$ 250/mês. Funcionalidade maior é orçada à parte, combinada antes. Também reformulamos sites antigos.",
    timeline: "Mensal ou avulso",
    priceLabel: "A partir de R$ 100/mês",
    deliverables: [
      "Atualizações e backups",
      "Ajustes de texto, foto e páginas novas",
      "Novas funcionalidades sob demanda",
      "Reformulação de site existente",
    ],
  },
];

export const STUDIO_GUARANTEES = [
  {
    title: "Você vê antes de fechar",
    text: "Prévia da direção visual da página inicial antes do pagamento final.",
  },
  {
    title: "O site é seu",
    text: "Domínio e acessos registrados no seu nome, sem ficar refém de plataforma.",
  },
  {
    title: "30 dias de ajustes",
    text: "Depois do lançamento, refinamos junto o que foi entregue: textos, fotos, links e botões.",
  },
  {
    title: "Atraso tem consequência",
    text: "Atraso do estúdio gera desconto ou um mês de manutenção, combinado por escrito.",
  },
];

export const PROCESS_STEPS: ProcessStep[] = [
  {
    number: "01",
    title: "Briefing & direção",
    time: "Dia 1",
    description:
      "Conversamos sobre o negócio, os clientes e o objetivo do site. É dessa conversa — humana, sem formulário robótico — que sai a direção do projeto: escopo, páginas, referências e prazo, por escrito.",
  },
  {
    number: "02",
    title: "Construção acelerada",
    time: "Construção",
    description:
      "Com a direção definida, construímos o site do zero — estrutura, visual, textos e código — com apoio de inteligência artificial. Numa landing page, esta etapa ocupa os dias 2–3; em projetos maiores, ela se estica na mesma ordem, dentro do prazo anunciado para cada tipo de site.",
  },
  {
    number: "03",
    title: "Revisão humana",
    time: "Revisão",
    description:
      "Nada vai ao ar sem revisão. Conferimos conteúdo, visual e funcionamento, testamos em celular e computador e ajustamos até ficar do seu jeito. Numa landing page, a revisão fecha nos dias 4–5; você acompanha por um link de prévia e aprova a versão final.",
  },
  {
    number: "04",
    title: "Lançamento",
    time: "Entrega",
    description:
      "A empresa revisa cada detalhe, ajusta o que for preciso e publica no seu domínio, com formulários e velocidade testados.",
  },
];

export const SHOWCASE_PROJECTS: ShowcaseProject[] = [
  {
    id: "espaco-veicoli-pub",
    name: "Espaço Veicoli & Pub",
    category: "Site Institucional, Estoque & Cardápio Digital",
    imageUrl: "/projeto-veicoli-completo.webp",
    fullImageUrl: "/projeto-veicoli-completo.webp",
    imageAlt:
      "Tela inicial do site Espaço Veicoli & Pub destacando carros seminovos, clássicos e o ambiente do pub em Porto Alegre",
    summary:
      "Plataforma completa para concessionária de seminovos e clássicos integrada a pub com coquetelaria autoral em Porto Alegre, unindo vitrine de estoque, cardápio digital e painel administrativo.",
    deliverables: ["Vitrine de Veículos", "Cardápio Digital", "Painel Administrativo"],
    serviceId: "site-institucional",
    liveUrl: "https://veicoli-garage-pub.lovable.app",
  },
  {
    id: "patiovia",
    name: "Patiovia",
    category: "Sistema de Gestão (SaaS) para Revendas de Veículos",
    imageUrl: "/projeto-patiovia.webp",
    fullImageUrl: "/projeto-patiovia-completo.webp",
    imageAlt:
      "Painel do Patiovia mostrando o estoque de veículos por status: disponível, reservado, vendido e em preparação",
    summary:
      "Sistema completo de gestão para revendas de veículos, criado pela CH Estudio: estoque com vitrine pública para cada loja, leads de interessados, registro de vendas e financeiro num painel só — com sincronização automática de anúncios e loja de demonstração aberta para conhecer.",
    deliverables: ["Estoque & Vitrine da Loja", "Leads e Vendas", "Financeiro e Painel"],
    serviceId: "full-stack",
    liveUrl: "https://patiovia-production.up.railway.app",
  },
];

export const FAQ_ITEMS: FaqItem[] = [
  {
    question: "Quanto custa uma landing page?",
    answer:
      "Uma landing page simples, sob medida e com botão direto para o WhatsApp, começa em R$ 399. O valor final depende do que a página precisa fazer — formulário, agendamento, catálogo ou integrações entram no orçamento antes de começarmos, sem surpresa depois. Domínio e hospedagem ficam no seu nome e são pagos à parte, direto ao provedor.",
  },
  {
    question: "E depois que o site está no ar, posso adicionar coisas novas?",
    answer:
      "Pode. A manutenção é opcional e serve para isso: atualizações, backups, ajustes de conteúdo e novas funcionalidades conforme o negócio cresce. O valor depende do tipo de site — landing page a partir de R$ 100/mês, site institucional ou portfólio a partir de R$ 150/mês, loja ou sistema a partir de R$ 250/mês. Funcionalidade nova maior é orçada à parte, sempre com preço e prazo combinados antes. Também dá para pedir melhorias avulsas, sem plano.",
  },
  {
    question: "Tem mensalidade?",
    answer:
      "Não é obrigatória. Você paga pelo projeto e o site é seu, com domínio e acessos no seu nome. Domínio e hospedagem são pagos à parte, direto ao provedor. A manutenção mensal é opcional, para quem quer atualizações, backups, ajustes e novas funcionalidades sem se preocupar.",
  },
  {
    question: "E se eu não gostar do resultado?",
    answer:
      "Você não descobre só no final: mostramos uma prévia da direção visual da página inicial antes do pagamento final, e o projeto anda com a sua aprovação em cada etapa. Depois do lançamento, você ainda tem 30 dias de ajustes no que foi entregue.",
  },
  {
    question: "O que entra nos 30 dias de ajustes?",
    answer:
      "São coisas diferentes. Os 30 dias de ajustes são gratuitos, logo após o lançamento, e servem para refinar o que foi entregue: trocar textos e fotos, corrigir links e botões, ajustar espaçamentos e pequenos detalhes de layout. A manutenção é o cuidado contínuo depois disso — atualizações, backups e evolução do site, a partir de R$ 100/mês conforme o tipo de site. Página nova, funcionalidade nova ou mudança completa de visual entram na manutenção ou num orçamento avulso, sempre combinado antes.",
  },
  {
    question: "Já tenho Instagram. Preciso mesmo de site?",
    answer:
      "O Instagram é ótimo para aparecer, mas você não é dono dele: o alcance muda, a conta pode cair e quem procura no Google não te encontra. O site é a sua casa própria na internet — aparece na busca, passa confiança e joga o cliente direto pro seu WhatsApp. Os dois trabalham juntos.",
  },
  {
    question: "Como funciona o pagamento?",
    answer:
      "O valor e o prazo entram no escopo, por escrito, antes de começar. Você vê a prévia da direção visual antes do pagamento final. Se o atraso for do estúdio, vale o que foi combinado: desconto ou um mês de manutenção.",
  },
  {
    question: "Preciso ter domínio e hospedagem antes de começar?",
    answer:
      "Não. Se você ainda não tem, a gente indica onde registrar e configurar tudo no seu nome. Se já tem, aproveitamos o que existe. O importante é que tudo fique registrado para você — nunca para o estúdio.",
  },
  {
    question: "Eu preciso escrever os textos e arrumar as fotos?",
    answer:
      "Você conhece o negócio, a gente conhece a estrutura. Trabalhamos a partir do que você já tem — anotações, WhatsApp, rede social — e organizamos em texto claro para a web. Fotos podem ser suas ou de bancos de imagem profissionais, conforme o projeto.",
  },
  {
    question: "Quanto tempo leva para o site ficar pronto?",
    answer:
      "Depende do tipo: landing page de 3 a 5 dias úteis, portfólio ou site pessoal de 5 a 10 dias úteis, site institucional de 1 a 2 semanas, loja ou projeto sob medida de 2 a 3 semanas, e sistema full stack ou de gestão (SaaS) sob consulta. O prazo exato entra no escopo antes de começarmos — e use o montador de projeto acima para ter uma primeira estimativa agora.",
  },
  {
    question: "Vou conseguir atualizar o site sozinho depois?",
    answer:
      "Sim. Na entrega, ensinamos o que você precisa para o dia a dia. E se preferir não se preocupar com isso, o plano de manutenção cuida de atualizações, backups e ajustes por você.",
  },
  {
    question: "Meu site vai aparecer no Google?",
    answer:
      "Ele nasce com a base técnica certa: estrutura correta, velocidade, versão mobile e metadados. Isso não garante a primeira posição — ninguém honesto garante — mas garante que nada técnico esteja atrapalhando o seu site de ser encontrado.",
  },
  {
    question: "O site é feito por IA mesmo? Então onde entra o trabalho de vocês?",
    answer:
      "É feito por IA, sim — e dizemos isso abertamente. O trabalho da CH Estudio é dirigir essa IA: entender o seu negócio, definir estrutura e visual, dar as instruções certas, revisar tudo o que ela gera, testar o site funcionando e corrigir o que precisar. IA sem direção entrega site genérico; o que você contrata aqui é a direção, a revisão e a responsabilidade pelo resultado final.",
  },
  {
    question: "Se é IA, meu site vai ficar igual ao de todo mundo?",
    answer:
      "Não, porque nada aqui parte de template. Cada projeto nasce do zero, a partir do briefing do seu negócio: suas cores, seus textos, sua estrutura. E como a revisão é humana, qualquer coisa que saia com cara de 'mais do mesmo' é ajustada antes da entrega.",
  },
  {
    question: "Vocês fazem sistemas além de sites, tipo área de membros?",
    answer:
      "Fazemos. Além de landing pages e sites institucionais, construímos projetos full stack: a parte que o visitante vê e o sistema por trás — login, cadastros, painel administrativo, banco de dados e integrações. O escopo e o prazo são definidos caso a caso, na conversa de briefing.",
  },
];
