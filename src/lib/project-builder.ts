import { STUDIO_CONTACT } from "@/data/studio";

export interface BuilderType {
  id: string;
  label: string;
  baseDays: number;
  /** Teto anunciado no site, em dias úteis. Sem teto = prazo sob consulta. */
  maxDays?: number;
}

export interface BuilderExtra {
  id: string;
  label: string;
  days: number;
}

export interface BuilderUrgency {
  id: string;
  label: string;
  factor: number;
}

// Tetos alinhados aos prazos anunciados nos cards: landing 3–5 dias úteis,
// portfólio 5–10 dias úteis, institucional 1–2 semanas (até 10 dias úteis),
// loja 2–3 semanas (até 15 dias úteis). Full stack e reformulação são
// sob consulta, sem teto anunciado.
export const BUILDER_TYPES: BuilderType[] = [
  { id: "institucional", label: "Site institucional", baseDays: 8, maxDays: 10 },
  { id: "landing", label: "Landing page", baseDays: 4, maxDays: 5 },
  { id: "loja", label: "Loja virtual", baseDays: 13, maxDays: 15 },
  { id: "full-stack", label: "Site / sistema full stack", baseDays: 35 },
  { id: "portfolio", label: "Portfólio / site pessoal", baseDays: 7, maxDays: 10 },
  { id: "reformulacao", label: "Reformulação de site existente", baseDays: 12 },
];

export const BUILDER_EXTRAS: BuilderExtra[] = [
  { id: "formulario", label: "Formulário de contato", days: 1 },
  { id: "whatsapp", label: "Botão de WhatsApp", days: 0 },
  { id: "blog", label: "Blog / área de notícias", days: 4 },
  { id: "membros", label: "Área de membros / login", days: 7 },
  { id: "idiomas", label: "Site em dois idiomas", days: 5 },
  { id: "agendamento", label: "Agendamento online", days: 4 },
];

export const BUILDER_URGENCIES: BuilderUrgency[] = [
  { id: "sem-pressa", label: "Sem pressa — prazo padrão", factor: 1 },
  { id: "com-data", label: "Preciso para uma data específica", factor: 0.85 },
  { id: "urgente", label: "Urgente — prioridade máxima", factor: 0.7 },
];

export interface BuilderInput {
  typeId: string;
  pages: number;
  extraIds: string[];
  urgencyId: string;
}

export interface BuilderEstimate {
  typeLabel: string;
  pages: number;
  extraLabels: string[];
  urgencyLabel: string;
  minDays: number;
  maxDays: number;
  etaLabel: string;
  complexity: "Essencial" | "Intermediária" | "Avançada";
  brief: string;
  whatsappUrl: string;
}

export function computeEstimate(input: BuilderInput): BuilderEstimate {
  const type = BUILDER_TYPES.find((t) => t.id === input.typeId) ?? BUILDER_TYPES[0];
  const urgency = BUILDER_URGENCIES.find((u) => u.id === input.urgencyId) ?? BUILDER_URGENCIES[0];
  const extras = BUILDER_EXTRAS.filter((e) => input.extraIds.includes(e.id));

  const extraDays = extras.reduce((sum, extra) => sum + extra.days, 0);
  const pageDays = Math.max(0, input.pages - 5) * 1.2;
  const total = Math.round((type.baseDays + extraDays + pageDays) * urgency.factor);
  // A estimativa nunca ultrapassa o teto anunciado para o tipo de site.
  const cap = type.maxDays ?? Number.POSITIVE_INFINITY;
  const maxDays = Math.min(cap, Math.round(total * 1.2));
  const minDays = Math.min(Math.max(3, Math.round(total * 0.8)), Math.max(3, maxDays - 1));
  const etaLabel = `${minDays} a ${maxDays} dias úteis`;

  const score = type.baseDays + extraDays + input.pages;
  const complexity: BuilderEstimate["complexity"] =
    score < 22 ? "Essencial" : score < 38 ? "Intermediária" : "Avançada";

  const extrasText =
    extras.length > 0
      ? extras.map((extra) => `  • ${extra.label}`).join("\n")
      : "  • Nenhum recurso extra por enquanto";

  const brief =
    "PROJETO — CH ESTUDIO\n" +
    "———————————————————\n" +
    `Tipo de site: ${type.label}\n` +
    `Páginas: ${input.pages}\n` +
    `Recursos:\n${extrasText}\n` +
    `Urgência: ${urgency.label}\n` +
    `Prazo estimado: ${etaLabel}\n` +
    "Modelo de trabalho: criado por IA,\n" +
    "com direção e revisão humana da CH Estudio.\n" +
    "———————————————————\n" +
    "Olá! Montei esse resumo no site da CH Estudio\n" +
    "e quero conversar sobre o projeto.";

  const whatsappUrl = `https://wa.me/${STUDIO_CONTACT.whatsappDigits}?text=${encodeURIComponent(brief)}`;

  return {
    typeLabel: type.label,
    pages: input.pages,
    extraLabels: extras.map((extra) => extra.label),
    urgencyLabel: urgency.label,
    minDays,
    maxDays,
    etaLabel,
    complexity,
    brief,
    whatsappUrl,
  };
}
