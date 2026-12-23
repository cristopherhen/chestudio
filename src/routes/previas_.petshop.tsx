import { createFileRoute } from "@tanstack/react-router";
import { PreviewSite, type PreviewConfig } from "@/components/PreviewSite";

const config: PreviewConfig = {
  businessName: "AuAu Feliz Pet Shop",
  segmentLabel: "Pet shop · Banho e tosa",
  headline: "Seu pet limpo, cheiroso e feliz — sem fila e sem espera.",
  subheadline: "Banho, tosa e creche com agendamento online em poucos toques. Você escolhe o horário, a gente cuida do resto e avisa quando ele estiver pronto.",
  imageUrl: "/previa-petshop.jpg",
  imageAlt: "Tosadora segurando cachorro pequeno enrolado em toalha após o banho",
  accent: "#f0643c", accentDark: "#c74a26", soft: "#ffe9df", background: "#fff8f1", ink: "#263238",
  servicesTitle: "Serviços e preços",
  mode: "booking", bookingTitle: "Agende o banho do seu pet",
  optionLabel: "Porte do pet", options: ["Pequeno", "Médio", "Grande", "Gato"],
  extraFieldLabel: "Nome do pet", clientFieldLabel: "Seu nome (tutor)",
  services: [
    { name: "Banho", description: "Banho com shampoo neutro, secagem, escovação, limpeza de ouvidos e corte de unhas.", price: 55, prices: [55, 70, 90, 65] },
    { name: "Tosa higiênica", description: "Tosa das patinhas, barriga e região íntima, com acabamento cuidadoso.", price: 45, prices: [45, 55, 70, 60] },
    { name: "Banho + tosa completa", description: "O pacote completo: banho, tosa no padrão da raça ou na tesoura e hidratação leve.", price: 95, prices: [95, 120, 155, 110] },
    { name: "Hidratação e spa", description: "Hidratação profunda, massagem relaxante e perfume suave para pelos macios.", price: 65, prices: [65, 80, 100, 75] },
    { name: "Creche / hotelzinho", description: "Dia de brincadeira supervisionada ou pernoite com caminha própria e fotos para o tutor.", price: 50, unit: "dia", prices: [50, 60, 75, 55] },
    { name: "Ração e acessórios", description: "Rações premium, petiscos, brinquedos e acessórios com entrega no bairro.", price: 29 },
  ],
  steps: ["Escolha o serviço e o porte do pet", "Selecione dia e horário livre", "Confirme pelo WhatsApp e traga seu pet"],
  aboutTitle: "Cuidado de verdade, pertinho de você",
  about: "A AuAu Feliz nasceu no Jardim Carvalho com uma ideia simples: tratar cada pet pelo nome. Equipe treinada, produtos hipoalergênicos, ambiente climatizado e foto do antes e depois enviada para o tutor em todo atendimento.",
  testimonials: [
    { name: "Mariana e o Thor", text: "Agendo pelo site em menos de um minuto e recebo foto dele prontinho. Nunca mais fiquei esperando na fila." },
    { name: "Carlos e a Mel", text: "A Mel é medrosa e aqui ela entra abanando o rabo. O cuidado da equipe faz toda a diferença." },
    { name: "Fernanda e o Bento", text: "Preço claro antes de agendar, sem surpresa na hora de pagar. Virei cliente fiel." },
  ],
  faqs: [
    { question: "Preciso levar a carteirinha de vacinação?", answer: "Para creche e hotelzinho, sim — pedimos vacinação e vermífugo em dia. Para banho e tosa, basta avisar qualquer alergia ou cuidado especial no agendamento." },
    { question: "Vocês buscam e entregam em casa?", answer: "Buscamos e entregamos nos bairros próximos com taxa combinada pelo WhatsApp. É só mencionar no agendamento." },
    { question: "Posso remarcar o horário?", answer: "Pode, sem custo, avisando pelo WhatsApp com pelo menos 2 horas de antecedência." },
  ],
  address: "Rua Exemplo, 123 — Jardim Carvalho, Porto Alegre/RS",
  hours: "Seg a sáb, 8h30 às 18h30",
};

export const Route = createFileRoute("/previas_/petshop")({
  head: () => ({
    meta: [
      { title: "Petshop com agendamento — Prévia demonstrativa CH Estudio" },
      { name: "description", content: "Prévia demonstrativa de site de petshop com banho, tosa e agendamento pelo WhatsApp." },
      { property: "og:title", content: "Petshop com agendamento — Prévia demonstrativa" },
      { property: "og:description", content: "Prévia demonstrativa de site de petshop com banho, tosa e agendamento pelo WhatsApp." },
      { property: "og:type", content: "website" },
      { name: "twitter:card", content: "summary_large_image" },
    ],
  }),
  component: () => <PreviewSite config={config} />,
});
