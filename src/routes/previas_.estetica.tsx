import { createFileRoute } from "@tanstack/react-router";
import { PreviewSite, type PreviewConfig } from "@/components/PreviewSite";

const config: PreviewConfig = {
  businessName: "Studio Lume Estética",
  segmentLabel: "Estética · Beleza e bem-estar",
  headline: "Sua pele renovada, com avaliação gratuita e sem pressa.",
  subheadline: "Procedimentos faciais e corporais com protocolos personalizados. Agende sua avaliação online e descubra o tratamento ideal para você.",
  imageUrl: "/previa-estetica.jpg",
  imageAlt: "Tratamento facial relaxante em clínica de estética clara e elegante",
  accent: "#c96f8a", accentDark: "#a34d68", soft: "#fbe7ee", background: "#fdf7f5", ink: "#33262b",
  servicesTitle: "Procedimentos e pacotes",
  mode: "booking", bookingTitle: "Agende sua avaliação",
  optionLabel: "Profissional", options: ["Sem preferência", "Dra. Camila", "Juliana", "Renata"],
  clientFieldLabel: "Seu nome",
  services: [
    { name: "Avaliação gratuita", description: "Análise da pele e plano de tratamento personalizado, sem compromisso.", price: 0 },
    { name: "Limpeza de pele profunda", description: "Extração, peeling suave, máscara calmante e hidratação final.", price: 180 },
    { name: "Peeling químico", description: "Renovação celular para manchas, acne e textura irregular da pele.", price: 250 },
    { name: "Drenagem linfática", description: "Sessão completa para desinchar, relaxar e melhorar a circulação.", price: 140 },
    { name: "Massagem relaxante", description: "50 minutos de massagem terapêutica com óleos essenciais.", price: 160 },
    { name: "Pacote glow (4 sessões)", description: "Limpeza + 3 sessões de hidratação profunda para um glow duradouro.", price: 590 },
  ],
  steps: ["Escolha o procedimento", "Selecione dia e horário livre", "Confirme pelo WhatsApp e receba as orientações"],
  aboutTitle: "Beleza com ciência e acolhimento",
  about: "O Studio Lume une protocolos baseados em evidência com um atendimento humano e sem pressa. Cada pele é única: por isso todo tratamento começa com avaliação gratuita e plano sob medida, com produtos profissionais e ambiente pensado para relaxar.",
  testimonials: [
    { name: "Patrícia S.", text: "Fiz a avaliação gratuita sem compromisso e saí com um plano claro, sem empurrarem pacote. Minha pele mudou em 2 meses." },
    { name: "Aline M.", text: "Agendar pelo site é muito prático e o lembrete no WhatsApp me salva sempre." },
    { name: "Beatriz L.", text: "Ambiente lindo, equipe atenciosa e resultado visível já na primeira limpeza." },
  ],
  faqs: [
    { question: "A avaliação é gratuita mesmo?", answer: "É. Você conhece o espaço, fazemos a análise da sua pele e montamos o plano — só contrata se fizer sentido para você." },
    { question: "Posso parcelar os pacotes?", answer: "Sim, pacotes podem ser parcelados no cartão. As condições são combinadas pelo WhatsApp antes da primeira sessão." },
    { question: "Preciso de algum preparo antes da sessão?", answer: "Depende do procedimento. Ao confirmar o agendamento, enviamos as orientações pelo WhatsApp." },
  ],
  address: "Rua Exemplo, 789 — Jardim Carvalho, Porto Alegre/RS",
  hours: "Seg a sex, 9h às 19h · Sáb, 9h às 14h",
};

export const Route = createFileRoute("/previas_/estetica")({
  head: () => ({
    meta: [
      { title: "Estética com agendamento — Prévia demonstrativa CH Estudio" },
      { name: "description", content: "Prévia demonstrativa de site de estética com procedimentos, pacotes e agendamento pelo WhatsApp." },
      { property: "og:title", content: "Estética com agendamento — Prévia demonstrativa" },
      { property: "og:description", content: "Prévia demonstrativa de site de estética com procedimentos, pacotes e agendamento pelo WhatsApp." },
      { property: "og:type", content: "website" },
      { name: "twitter:card", content: "summary_large_image" },
    ],
  }),
  component: () => <PreviewSite config={config} />,
});
