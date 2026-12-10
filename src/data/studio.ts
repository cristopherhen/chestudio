import projetoRicoImportados from "@/assets/projeto-rico-importados.png.asset.json";
import projetoVeicoliPub from "@/assets/projeto-veicoli-garage-pub.png.asset.json";

export type ServiceId = "site-institucional" | "landing-page" | "loja-sob-medida";

export interface StudioService {
  id: ServiceId;
  index: string;
  title: string;
  shortDescription: string;
  fullDescription: string;
  timeline: string;
  deliverables: string[];
}

export interface ProcessStep {
  number: string;
  title: string;
  description: string;
}

export interface ShowcaseProject {
  id: string;
  name: string;
  category: string;
  imageUrl: string;
  imageAlt: string;
  summary: string;
  deliverables: string[];
  serviceId: ServiceId;
}

export const STUDIO_CONTACT = {
  whatsappDigits: "5551982533328",
  whatsappDisplay: "(51) 98253-3328",
  whatsappUrl:
    "https://wa.me/5551982533328?text=Ol%C3%A1!%20Gostaria%20de%20pedir%20um%20or%C3%A7amento%20para%20um%20site%20com%20a%20CH%20Est%C3%BAdio%20Web.",
  location: "Atendimento remoto para todo o Brasil",
  responseTime: "Resposta em até 1 dia útil",
};

export const STUDIO_SERVICES: StudioService[] = [
  {
    id: "site-institucional",
    index: "01",
    title: "Sites Institucionais",
    shortDescription:
      "Presença digital sob medida para empresas, escritórios e clínicas transmitirem autoridade desde o primeiro acesso.",
    fullDescription:
      "Desenvolvemos sites completos e rápidos que apresentam sua empresa com clareza, fortalecem sua marca e facilitam o contato de novos clientes no celular ou no computador.",
    timeline: "2 a 3 semanas",
    deliverables: [
      "Design exclusivo baseado na sua identidade visual",
      "Páginas otimizadas para celular e mecanismos de busca (SEO)",
      "Formulários de orçamento e integração com WhatsApp",
      "Configuração de domínio, SSL e publicação completa",
    ],
  },
  {
    id: "landing-page",
    index: "02",
    title: "Landing Pages de Conversão",
    shortDescription:
      "Páginas diretas ao ponto, pensadas para campanhas de anúncios, lançamentos e captação de pedidos de orçamento.",
    fullDescription:
      "Estruturamos páginas focadas em uma única ação: transformar visitantes em contatos qualificados. Carregamento instantâneo, leitura clara e foco total no seu diferencial.",
    timeline: "7 a 10 dias",
    deliverables: [
      "Arquitetura persuasiva focada em captação de contatos",
      "Desempenho otimizado para tráfego pago (Google e Meta)",
      "Integração com formulário, CRM ou atendimento direto",
      "Acompanhamento de métricas de acesso e cliques",
    ],
  },
  {
    id: "loja-sob-medida",
    index: "03",
    title: "Lojas & Projetos Sob Medida",
    shortDescription:
      "Catálogos digitais, e-commerces enxutos e interfaces personalizadas para negócios prontos para vender online.",
    fullDescription:
      "Para marcas que precisam ir além do básico: vitrines online organizadas, sistemas de agendamento ou áreas personalizadas construídas do zero com IA sob direção humana, com estrutura limpa e escalável.",
    timeline: "3 a 5 semanas",
    deliverables: [
      "Vitrine de produtos ou catálogo interativo sob medida",
      "Fluxo de compra ou pedido simplificado no celular",
      "Painel organizado para atualizar conteúdos com autonomia",
      "Suporte dedicado nos primeiros 30 dias após o lançamento",
    ],
  },
];

export const PROCESS_STEPS: ProcessStep[] = [
  {
    number: "01",
    title: "Diagnóstico",
    description:
      "Entendemos seu negócio, seu público e o objetivo real do site antes de desenhar qualquer tela.",
  },
  {
    number: "02",
    title: "Direção Visual",
    description:
      "Você aprova o visual antes de qualquer construção: cores, textos e estrutura alinhados à sua marca.",
  },
  {
    number: "03",
    title: "IA constrói",
    description:
      "A IA constrói o site do zero a partir da direção aprovada: estrutura, textos e código em dias, não meses.",
  },
  {
    number: "04",
    title: "Lançamento",
    description:
      "O Cristopher revisa cada detalhe, ajusta o que for preciso e publica no seu domínio, com formulários e velocidade testados.",
  },
];

export const SHOWCASE_PROJECTS: ShowcaseProject[] = [
  {
    id: "rico-importados",
    name: "Rico Importados",
    category: "Catálogo Digital & Pedidos via WhatsApp",
    imageUrl: projetoRicoImportados.url,
    imageAlt:
      "Tela inicial do site Rico Importados com identidade escura e dourada para venda de perfumes importados originais",
    summary:
      "Vitrine digital para loja de perfumes importados originais em Porto Alegre, com filtro por categoria, sacola de produtos e fechamento direto pelo WhatsApp para tele-entrega no RS e envios para todo o Brasil.",
    deliverables: ["Catálogo por Categoria", "Sacola de Pedidos", "Fechamento via WhatsApp"],
    serviceId: "loja-sob-medida",
  },
  {
    id: "espaco-veicoli-pub",
    name: "Espaço Veicoli & Pub",
    category: "Site Institucional, Estoque & Cardápio Digital",
    imageUrl: projetoVeicoliPub.url,
    imageAlt:
      "Tela inicial do site Espaço Veicoli & Pub destacando carros seminovos, clássicos e o ambiente do pub em Porto Alegre",
    summary:
      "Plataforma completa para concessionária de seminovos e clássicos integrada a pub com coquetelaria autoral em Porto Alegre, unindo vitrine de estoque, cardápio digital e painel administrativo.",
    deliverables: ["Vitrine de Veículos", "Cardápio Digital", "Painel Administrativo"],
    serviceId: "site-institucional",
  },
];
