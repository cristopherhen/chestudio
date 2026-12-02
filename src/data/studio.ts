import projetoArquitetura from "@/assets/projeto-arquitetura.jpg.asset.json";
import projetoClinica from "@/assets/projeto-clinica.jpg.asset.json";
import projetoCafe from "@/assets/projeto-cafe.jpg.asset.json";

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
      "Para marcas que precisam ir além do básico: vitrines online organizadas, sistemas de agendamento ou áreas personalizadas construídas com código limpo e escalável.",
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
      "Criamos um layout limpo e alinhado à sua marca para você aprovar cada detalhe antes do código.",
  },
  {
    number: "03",
    title: "Desenvolvimento",
    description:
      "Construímos o site com código moderno, carregamento rápido e adaptação precisa para celular e desktop.",
  },
  {
    number: "04",
    title: "Lançamento",
    description:
      "Publicamos no seu domínio, testamos formulários e velocidade e entregamos tudo pronto para gerar contatos.",
  },
];

export const SHOWCASE_PROJECTS: ShowcaseProject[] = [
  {
    id: "terra-forma",
    name: "Terra & Forma Arquitetura",
    category: "Site Institucional",
    imageUrl: projetoArquitetura.url,
    imageAlt: "Apresentação do site Terra & Forma Arquitetura em um notebook sobre base de pedra escura",
    summary:
      "Conceito de site institucional para escritório de arquitetura contemporânea, com galeria editorial limpa e pedido de reunião direto.",
    deliverables: ["Design Editorial", "Portfólio Interativo", "SEO Local"],
    serviceId: "site-institucional",
  },
  {
    id: "clinica-lumen",
    name: "Clínica Lumen",
    category: "Landing Page & Agendamento",
    imageUrl: projetoClinica.url,
    imageAlt: "Apresentação do site responsivo da Clínica Lumen em tablet e celular sobre superfície escura",
    summary:
      "Conceito de página de captação e pré-agendamento para clínica dermatológica, priorizando confiança e leitura rápida no celular.",
    deliverables: ["UX Mobile-First", "Formulário de Triagem", "Alta Velocidade"],
    serviceId: "landing-page",
  },
  {
    id: "serra-cafes",
    name: "Serra Cafés Especiais",
    category: "Loja Online",
    imageUrl: projetoCafe.url,
    imageAlt: "Apresentação da loja virtual Serra Cafés Especiais em monitor minimalista escuro",
    summary:
      "Conceito de vitrine e loja online para torrefação artesanal brasileira, valorizando origem dos grãos e compra em poucos cliques.",
    deliverables: ["Vitrine de Produtos", "Identidade Digital", "Checkout Enxuto"],
    serviceId: "loja-sob-medida",
  },
];