import { createFileRoute } from "@tanstack/react-router";
import { PreviewSite, type PreviewConfig } from "@/components/PreviewSite";

const config: PreviewConfig = {
  businessName: "Oficina Torque & Brilho",
  segmentLabel: "Oficina · Mecânica e estética automotiva",
  headline: "Seu carro revisado com preço fechado antes de começar.",
  subheadline: "Agende a revisão online, receba o orçamento detalhado pelo WhatsApp e aprove só o que fizer sentido. Sem surpresa na hora de pagar.",
  imageUrl: "/previa-oficina.jpg",
  imageAlt: "Mecânico inspecionando carro no elevador em oficina moderna",
  accent: "#2563eb", accentDark: "#1d4ed8", soft: "#dbeafe", background: "#f4f7fb", ink: "#17233b",
  servicesTitle: "Serviços e valores de referência",
  mode: "booking", bookingTitle: "Agende sua revisão ou orçamento",
  optionLabel: "Tipo de veículo", options: ["Hatch/Sedan", "SUV/Picape", "Moto"],
  extraFieldLabel: "Modelo e ano do veículo", clientFieldLabel: "Seu nome",
  services: [
    { name: "Revisão completa", description: "Checklist de 40 itens: freios, suspensão, fluidos, correias e parte elétrica.", price: 249, prices: [249, 299, 149] },
    { name: "Troca de óleo e filtro", description: "Óleo sintético, filtro novo e descarte ecológico do óleo usado.", price: 189, prices: [189, 229, 99] },
    { name: "Freios (pastilhas)", description: "Troca de pastilhas dianteiras com sangria e teste de frenagem.", price: 320, prices: [320, 390, 180] },
    { name: "Alinhamento e balanceamento", description: "Alinhamento 3D e balanceamento das quatro rodas.", price: 160, prices: [160, 190, 90] },
    { name: "Polimento e vitrificação", description: "Correção de pintura, polimento técnico e proteção cerâmica.", price: 899, prices: [899, 1199, 449] },
    { name: "Diagnóstico eletrônico", description: "Scanner completo e laudo dos códigos de falha do veículo.", price: 150, prices: [150, 150, 100] },
  ],
  steps: ["Escolha o serviço e o veículo", "Selecione dia e horário livre", "Receba o orçamento e aprove pelo WhatsApp"],
  aboutTitle: "Transparência do orçamento à entrega",
  about: "Na Torque & Brilho, você recebe fotos e vídeos do que foi encontrado no seu carro antes de aprovar qualquer serviço. Peças com garantia, prazo combinado por escrito e o carro entregue lavado — mecânica e estética automotiva no mesmo lugar.",
  testimonials: [
    { name: "Roberto A.", text: "Mandaram foto da pastilha gasta antes de trocar. Primeira oficina que me mostra em vez de só falar." },
    { name: "Daniela F.", text: "Agendei a revisão pelo site, deixei o carro de manhã e peguei no fim do dia, lavado." },
    { name: "Marcos T.", text: "Orçamento fechado pelo WhatsApp e valor final igual ao combinado. Recomendo." },
  ],
  faqs: [
    { question: "O orçamento é gratuito?", answer: "A avaliação inicial e o orçamento são gratuitos. Você só paga se aprovar o serviço." },
    { question: "Vocês dão garantia?", answer: "Sim: peças e mão de obra com garantia por escrito, conforme o serviço executado." },
    { question: "Posso esperar no local?", answer: "Pode. Temos sala de espera com Wi-Fi e café, e serviços rápidos ficam prontos em até 1 hora." },
  ],
  address: "Av. Exemplo, 1010 — Protásio Alves, Porto Alegre/RS",
  hours: "Seg a sex, 8h às 18h · Sáb, 8h às 12h",
};

export const Route = createFileRoute("/previas_/oficina")({
  head: () => ({
    meta: [
      { title: "Oficina com orçamento online — Prévia demonstrativa CH Estudio" },
      { name: "description", content: "Prévia demonstrativa de site de oficina mecânica com agendamento de revisão e orçamento pelo WhatsApp." },
      { property: "og:title", content: "Oficina com orçamento online — Prévia demonstrativa" },
      { property: "og:description", content: "Prévia demonstrativa de site de oficina mecânica com agendamento de revisão e orçamento pelo WhatsApp." },
      { property: "og:type", content: "website" },
      { name: "twitter:card", content: "summary_large_image" },
    ],
  }),
  component: () => <PreviewSite config={config} />,
});
