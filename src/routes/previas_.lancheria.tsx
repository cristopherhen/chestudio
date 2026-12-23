import { createFileRoute } from "@tanstack/react-router";
import { PreviewSite, type PreviewConfig } from "@/components/PreviewSite";

const config: PreviewConfig = {
  businessName: "Lancheria Sabor da Esquina",
  segmentLabel: "Lancheria · Cardápio e pedidos",
  headline: "Bateu a fome? Monta o pedido e chama no WhatsApp.",
  subheadline: "Cardápio completo com preços, pedido montado em poucos toques e confirmação rápida. Entrega no bairro ou retirada no balcão.",
  imageUrl: "/previa-lancheria.jpg",
  imageAlt: "Hambúrguer artesanal com fritas sobre mesa de madeira",
  accent: "#d9480f", accentDark: "#b23a0c", soft: "#ffe4d1", background: "#fff7ed", ink: "#331f14",
  servicesTitle: "Cardápio",
  mode: "order", bookingTitle: "Monte seu pedido",
  extraFieldLabel: "Observações (ponto da carne, sem cebola...)", clientFieldLabel: "Seu nome",
  services: [
    { name: "Smash da Casa", description: "Dois smash de 90g, queijo prato, picles, cebola caramelizada e molho da casa no brioche.", price: 32 },
    { name: "Xis Salada Gaúcho", description: "O clássico prensado: bife, queijo, presunto, ovo, alface, tomate e maionese caseira.", price: 28 },
    { name: "Xis Bacon", description: "Bife, bacon crocante, queijo, ovo e maionese temperada no pão prensado.", price: 34 },
    { name: "Porção de fritas", description: "Fritas crocantes com páprica defumada e maionese da casa.", price: 22 },
    { name: "Açaí 500ml", description: "Açaí cremoso com granola, banana e leite condensado.", price: 24 },
    { name: "Refrigerante lata", description: "Coca-Cola, Guaraná ou Sprite bem gelados, 350ml.", price: 7 },
  ],
  steps: ["Escolha os itens do cardápio", "Confira o total do pedido", "Envie pelo WhatsApp e aguarde a confirmação"],
  aboutTitle: "Sabor de bairro, capricho de sempre",
  about: "A Sabor da Esquina serve o bairro há anos com xis prensado na chapa, smash suculento e maionese feita todo dia. Agora com cardápio digital: você monta o pedido sem pressa, vê o total na hora e confirma pelo WhatsApp.",
  testimonials: [
    { name: "Juliana C.", text: "Monto o pedido pelo site e quando chego já está quase pronto. O xis salada é o melhor do bairro." },
    { name: "Pedro H.", text: "Preço claro no cardápio, sem surpresa. A maionese caseira é viciante." },
    { name: "Camila R.", text: "Peço toda sexta pelo WhatsApp depois de montar no site. Entrega rápida e lanche quente." },
  ],
  faqs: [
    { question: "Qual o valor da entrega?", answer: "A taxa varia por distância e é confirmada pelo WhatsApp antes de fechar o pedido. Retirada no balcão é gratuita." },
    { question: "Quais formas de pagamento?", answer: "Pix, cartão de crédito e débito na entrega ou no balcão." },
    { question: "Até que horas vocês entregam?", answer: "Entregas até as 23h, de segunda a sábado. Domingo só retirada até as 22h." },
  ],
  address: "Rua Exemplo, 321 — Bom Jesus, Porto Alegre/RS",
  hours: "Seg a sáb, 11h às 23h · Dom, 17h às 22h",
};

export const Route = createFileRoute("/previas_/lancheria")({
  head: () => ({
    meta: [
      { title: "Lancheria com cardápio digital — Prévia demonstrativa CH Estudio" },
      { name: "description", content: "Prévia demonstrativa de cardápio digital de lancheria com pedido pelo WhatsApp." },
      { property: "og:title", content: "Lancheria com cardápio digital — Prévia demonstrativa" },
      { property: "og:description", content: "Prévia demonstrativa de cardápio digital de lancheria com pedido pelo WhatsApp." },
      { property: "og:type", content: "website" },
      { name: "twitter:card", content: "summary_large_image" },
    ],
  }),
  component: () => <PreviewSite config={config} />,
});
