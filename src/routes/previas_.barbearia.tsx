import { createFileRoute } from "@tanstack/react-router";
import { PreviewSite, type PreviewConfig } from "@/components/PreviewSite";

const config: PreviewConfig = {
  businessName: "Barbearia Navalha de Ouro",
  segmentLabel: "Barbearia · Corte e barba",
  headline: "Corte alinhado, barba desenhada e horário garantido.",
  subheadline: "Nada de ficar esperando na cadeira do lado. Escolha o barbeiro, o serviço e o horário — e chegue só para sentar e relaxar.",
  imageUrl: "/previa-barbearia.jpg",
  imageAlt: "Barbeiro aparando a barba de um cliente em barbearia estilosa",
  accent: "#c98a2d", accentDark: "#9a6515", soft: "#f3e7cf", background: "#faf6ee", ink: "#1e2420",
  servicesTitle: "Serviços e preços",
  mode: "booking", bookingTitle: "Reserve sua cadeira",
  optionLabel: "Barbeiro", options: ["Sem preferência", "Rafa", "Diego", "Thiago"],
  clientFieldLabel: "Seu nome",
  services: [
    { name: "Corte social", description: "Corte na tesoura e máquina, lavagem e finalização com pomada.", price: 45 },
    { name: "Corte degradê (fade)", description: "Degradê navalhado ou sombreado, com desenho e acabamento na navalha.", price: 55 },
    { name: "Barba desenhada", description: "Toalha quente, navalha, desenho do contorno e óleo para barba.", price: 40 },
    { name: "Combo corte + barba", description: "O ritual completo: corte, barba, toalha quente e massagem capilar.", price: 85 },
    { name: "Pigmentação", description: "Correção de falhas da barba e do cabelo com pigmento natural.", price: 60 },
    { name: "Plano mensal ilimitado", description: "Corte e barba quantas vezes quiser no mês, com prioridade de horário.", price: 149, unit: "mês" },
  ],
  steps: ["Escolha o serviço e o barbeiro", "Selecione dia e horário livre", "Confirme pelo WhatsApp e chegue no horário"],
  aboutTitle: "Tradição de barbearia, pontualidade de relógio",
  about: "A Navalha de Ouro mistura o ritual clássico — toalha quente, navalha e conversa boa — com agendamento online e horário respeitado. Cerveja gelada, sinuca e um time que conhece seu corte pelo nome.",
  testimonials: [
    { name: "Lucas M.", text: "Agendo no almoço pelo celular e chego direto pra cadeira. Acabou a espera de sábado." },
    { name: "André P.", text: "O Rafa acerta meu degradê toda vez. O plano mensal se pagou na segunda visita." },
    { name: "Felipe R.", text: "Ambiente top e preço justo, já sei quanto vou gastar antes de sair de casa." },
  ],
  faqs: [
    { question: "Posso chegar sem agendar?", answer: "Pode, atendemos por ordem de chegada quando há cadeira livre — mas quem agenda tem prioridade no horário marcado." },
    { question: "Como funciona o plano mensal?", answer: "Você paga uma mensalidade e corta cabelo e barba quantas vezes quiser no mês, agendando pelo site ou WhatsApp." },
    { question: "Posso remarcar?", answer: "Sim, sem custo, avisando pelo WhatsApp com pelo menos 1 hora de antecedência." },
  ],
  address: "Av. Exemplo, 456 — Bom Jesus, Porto Alegre/RS",
  hours: "Seg a sáb, 9h às 20h",
};

export const Route = createFileRoute("/previas_/barbearia")({
  head: () => ({
    meta: [
      { title: "Barbearia com agendamento — Prévia demonstrativa CH Estudio" },
      { name: "description", content: "Prévia demonstrativa de site de barbearia com serviços, barbeiros e agendamento pelo WhatsApp." },
      { property: "og:title", content: "Barbearia com agendamento — Prévia demonstrativa" },
      { property: "og:description", content: "Prévia demonstrativa de site de barbearia com serviços, barbeiros e agendamento pelo WhatsApp." },
      { property: "og:type", content: "website" },
      { name: "twitter:card", content: "summary_large_image" },
    ],
  }),
  component: () => <PreviewSite config={config} />,
});
