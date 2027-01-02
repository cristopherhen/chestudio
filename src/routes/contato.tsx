import { useState, type FormEvent } from "react";
import { createFileRoute } from "@tanstack/react-router";
import { pageHead } from "@/lib/seo";
import { trackMetaEvent } from "@/lib/meta-pixel";
import { CheckCircle2, MapPin, Clock, Phone, Mail, ExternalLink } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Textarea } from "@/components/ui/textarea";
import { WhatsAppIcon } from "@/components/WhatsAppIcon";
import { STUDIO_CONTACT, STUDIO_SERVICES, type ServiceId } from "@/data/studio";
import {
  validateQuoteForm,
  type QuoteFormData,
  type QuoteFormErrors,
} from "@/lib/quote-validation";

const BUDGET_OPTIONS = [
  "Ainda não defini",
  "Até R$ 1.000",
  "R$ 1.000 a R$ 2.500",
  "R$ 2.500 a R$ 5.000",
  "Acima de R$ 5.000",
];

const INITIAL_FORM: QuoteFormData = {
  name: "",
  email: "",
  phone: "",
  service: "site-institucional",
  budget: "Ainda não defini",
  message: "",
};

export const Route = createFileRoute("/contato")({
  head: () =>
    pageHead({
      path: "/contato",
      title: "Pedir Orçamento de Site em Porto Alegre — CH Estudio",
      description:
        "Solicite um orçamento sob medida para o site da sua empresa com a CH Estudio, estúdio de criação de sites em Porto Alegre com atendimento remoto para todo o Brasil.",
    }),
  component: ContatoPage,
});

function ContatoPage() {
  const [form, setForm] = useState<QuoteFormData>(INITIAL_FORM);
  const [errors, setErrors] = useState<QuoteFormErrors>({});
  const [submitted, setSubmitted] = useState<QuoteFormData | null>(null);

  function updateField<K extends keyof QuoteFormData>(key: K, value: QuoteFormData[K]) {
    setForm((prev) => ({ ...prev, [key]: value }));
    setErrors((prev) => {
      if (!prev[key]) return prev;
      const next = { ...prev };
      delete next[key];
      return next;
    });
  }

  function handleSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    const nextErrors = validateQuoteForm(form);
    if (Object.keys(nextErrors).length > 0) {
      setErrors(nextErrors);
      return;
    }
    setSubmitted(form);
    trackMetaEvent("Lead", { content_name: "formulario-contato" });
    const label =
      STUDIO_SERVICES.find((s) => s.id === form.service)?.title ?? "Site Institucional";
    const clean = (value: string) => value.replace(/\s*\n\s*/g, " ").trim();
    const text =
      `Olá! Quero um pedido de orçamento pelo site da CH Estudio.\n` +
      `Nome/Empresa: ${clean(form.name)}\nE-mail: ${clean(form.email)}\n` +
      (form.phone.trim() ? `WhatsApp: ${clean(form.phone)}\n` : "") +
      `Projeto: ${label}\nInvestimento: ${form.budget}\nDetalhes: ${form.message.trim()}`;
    window.open(
      `https://wa.me/${STUDIO_CONTACT.whatsappDigits}?text=${encodeURIComponent(text)}`,
      "_blank",
      "noreferrer",
    );
  }

  const selectedServiceLabel =
    STUDIO_SERVICES.find((s) => s.id === (submitted?.service ?? form.service))?.title ??
    "Site Institucional";

  const submittedWhatsappHref = submitted
    ? `https://wa.me/${STUDIO_CONTACT.whatsappDigits}?text=${encodeURIComponent(
        `Olá! Quero um pedido de orçamento pelo site da CH Estudio.\nNome/Empresa: ${submitted.name}\nE-mail: ${submitted.email}${submitted.phone ? `\nWhatsApp: ${submitted.phone}` : ""}\nProjeto: ${selectedServiceLabel}\nInvestimento: ${submitted.budget}\nDetalhes: ${submitted.message}`,
      )}`
    : STUDIO_CONTACT.whatsappUrl;

  return (
    <div className="pt-28 pb-20 sm:pt-36 sm:pb-28">
      <div className="studio-container grid grid-cols-[minmax(0,1fr)] gap-12 lg:grid-cols-12 lg:gap-16">
        <div className="min-w-0 lg:col-span-5">
          <p className="studio-mono text-primary">Orçamento</p>
          <h1 className="mt-5 font-display text-[clamp(2.4rem,6vw,4rem)] leading-[1.02] font-black tracking-tight text-foreground">
            <span className="block">Vamos tirar o seu novo site</span>
            <span className="text-outline block">do papel.</span>
          </h1>
          <p className="mt-5 text-base leading-relaxed text-muted-foreground">
            Escolha como prefere falar com a gente: envie seu pedido pelo formulário ao lado ou
            chame direto no WhatsApp para uma conversa rápida.
          </p>

          <div className="mt-7">
            <Button asChild variant="whatsapp" size="lg" className="h-auto min-h-11 max-w-full py-2.5 text-center whitespace-normal">
              <a href={STUDIO_CONTACT.whatsappUrl} target="_blank" rel="noreferrer">
                <WhatsAppIcon />
                Chamar no WhatsApp ({STUDIO_CONTACT.whatsappDisplay})
              </a>
            </Button>
          </div>

          <dl className="mt-10 space-y-5 border-t border-border pt-8 text-sm">
            <div className="flex items-start gap-3">
              <Phone className="mt-0.5 h-4 w-4 shrink-0 text-primary" aria-hidden="true" />
              <div>
                <dt className="text-xs tracking-[0.14em] text-muted-foreground uppercase">
                  WhatsApp
                </dt>
                <dd className="mt-0.5">
                  <a
                    href={STUDIO_CONTACT.whatsappUrl}
                    target="_blank"
                    rel="noreferrer"
                    className="text-foreground underline-offset-4 transition-colors hover:text-primary hover:underline"
                  >
                    {STUDIO_CONTACT.whatsappDisplay}
                  </a>
                </dd>
              </div>
            </div>
            <div className="flex items-start gap-3">
              <Mail className="mt-0.5 h-4 w-4 shrink-0 text-primary" aria-hidden="true" />
              <div>
                <dt className="text-xs tracking-[0.14em] text-muted-foreground uppercase">
                  E-mail
                </dt>
                <dd className="mt-0.5">
                  <a
                    href={STUDIO_CONTACT.emailUrl}
                    className="break-all text-foreground underline-offset-4 transition-colors hover:text-primary hover:underline"
                  >
                    {STUDIO_CONTACT.email}
                  </a>
                </dd>
              </div>
            </div>
            <div className="flex items-start gap-3">
              <MapPin className="mt-0.5 h-4 w-4 shrink-0 text-primary" aria-hidden="true" />
              <div>
                <dt className="text-xs tracking-[0.14em] text-muted-foreground uppercase">
                  Atendimento
                </dt>
                <dd className="mt-0.5 text-foreground">{STUDIO_CONTACT.location}</dd>
              </div>
            </div>
            <div className="flex items-start gap-3">
              <Clock className="mt-0.5 h-4 w-4 shrink-0 text-primary" aria-hidden="true" />
              <div>
                <dt className="text-xs tracking-[0.14em] text-muted-foreground uppercase">
                  Retorno
                </dt>
                <dd className="mt-0.5 text-foreground">{STUDIO_CONTACT.responseTime}</dd>
              </div>
            </div>
          </dl>

          <figure className="relative mt-10">
            <div
              aria-hidden="true"
              className="absolute -inset-6 rounded-[2rem] opacity-70 blur-3xl"
              style={{
                background:
                  "radial-gradient(closest-side, rgba(255,77,28,0.28), rgba(255,77,28,0) 100%)",
              }}
            />
            <img
              src="/contato-conversa.webp"
              alt="Celular e notebook sobre mesa de madeira à noite, com conversa aberta e luz laranja"
              width={1440}
              height={810}
              className="relative aspect-video w-full rounded-2xl border border-primary/30 object-cover shadow-brand"
              loading="lazy"
            />
          </figure>
        </div>

        <div className="min-w-0 lg:col-span-7">
          {submitted ? (
            <div className="rounded-lg border border-border bg-card p-8 sm:p-10">
              <CheckCircle2 className="h-9 w-9 text-primary" aria-hidden="true" />
              <h2 className="mt-4 text-2xl font-semibold text-foreground">
                Quase lá: confirme no WhatsApp
              </h2>
              <p className="mt-3 text-base text-muted-foreground">
                Obrigado, <span className="text-foreground">{submitted.name}</span>. Abrimos o
                WhatsApp com o resumo do seu pedido de{" "}
                <span className="text-foreground">{selectedServiceLabel}</span> — é só tocar em
                enviar por lá para a gente receber. Se a janela não abriu, use o botão abaixo.
              </p>
              <div className="mt-8 flex flex-wrap gap-3">
                <Button asChild variant="hero" size="lg">
                  <a href={submittedWhatsappHref} target="_blank" rel="noreferrer">
                    Enviar pedido no WhatsApp
                    <ExternalLink className="h-4 w-4" aria-hidden="true" />
                  </a>
                </Button>
                <Button
                  type="button"
                  variant="heroOutline"
                  size="lg"
                  onClick={() => {
                    setSubmitted(null);
                    setForm(INITIAL_FORM);
                  }}
                >
                  Enviar outro pedido
                </Button>
              </div>
            </div>
          ) : (
            <form
              onSubmit={handleSubmit}
              noValidate
              className="space-y-6 rounded-lg border border-border bg-card p-6 sm:p-10"
            >
              <div>
                <Label className="text-xs tracking-[0.14em] text-muted-foreground uppercase">
                  Tipo de projeto
                </Label>
                <div className="mt-3 grid gap-2.5 sm:grid-cols-3">
                  {STUDIO_SERVICES.map((service) => {
                    const active = form.service === service.id;
                    return (
                      <button
                        key={service.id}
                        type="button"
                        onClick={() => updateField("service", service.id as ServiceId)}
                        aria-pressed={active}
                        className={
                          active
                            ? "rounded-md border border-primary bg-accent px-3.5 py-2.5 text-left text-sm font-medium text-foreground transition-colors"
                            : "rounded-md border border-border bg-background px-3.5 py-2.5 text-left text-sm text-muted-foreground transition-colors hover:border-primary/50 hover:text-foreground"
                        }
                      >
                        {service.title}
                      </button>
                    );
                  })}
                </div>
              </div>

              <div className="grid gap-5 sm:grid-cols-2">
                <div className="space-y-2">
                  <Label htmlFor="quote-name">Nome ou empresa *</Label>
                  <Input
                    id="quote-name"
                    value={form.name}
                    onChange={(e) => updateField("name", e.target.value)}
                    placeholder="Ex.: Clínica Aurora"
                    maxLength={80}
                    autoComplete="organization"
                    aria-invalid={Boolean(errors.name)}
                  />
                  {errors.name && <p className="text-xs text-destructive">{errors.name}</p>}
                </div>
                <div className="space-y-2">
                  <Label htmlFor="quote-email">E-mail *</Label>
                  <Input
                    id="quote-email"
                    type="email"
                    value={form.email}
                    onChange={(e) => updateField("email", e.target.value)}
                    placeholder="voce@suaempresa.com.br"
                    maxLength={120}
                    autoComplete="email"
                    aria-invalid={Boolean(errors.email)}
                  />
                  {errors.email && <p className="text-xs text-destructive">{errors.email}</p>}
                </div>
              </div>

              <div className="grid gap-5 sm:grid-cols-2">
                <div className="space-y-2">
                  <Label htmlFor="quote-phone">WhatsApp (opcional)</Label>
                  <Input
                    id="quote-phone"
                    type="tel"
                    value={form.phone}
                    onChange={(e) => updateField("phone", e.target.value)}
                    placeholder="(11) 99999-9999"
                    maxLength={20}
                    autoComplete="tel"
                    aria-invalid={Boolean(errors.phone)}
                  />
                  {errors.phone && <p className="text-xs text-destructive">{errors.phone}</p>}
                </div>
                <div className="space-y-2">
                  <Label htmlFor="quote-budget">Investimento previsto</Label>
                  <select
                    id="quote-budget"
                    value={form.budget}
                    onChange={(e) => updateField("budget", e.target.value)}
                    className="flex h-9 w-full rounded-md border border-input bg-background px-3 py-1 text-sm text-foreground shadow-xs focus-visible:ring-1 focus-visible:ring-ring focus-visible:outline-hidden"
                  >
                    {BUDGET_OPTIONS.map((option) => (
                      <option key={option} value={option}>
                        {option}
                      </option>
                    ))}
                  </select>
                </div>
              </div>

              <div className="space-y-2">
                <Label htmlFor="quote-message">Sobre o seu projeto *</Label>
                <Textarea
                  id="quote-message"
                  rows={5}
                  value={form.message}
                  onChange={(e) => updateField("message", e.target.value)}
                  maxLength={1000}
                  placeholder="Conte o que sua empresa faz, se já possui domínio ou site atual e qual prazo imagina."
                  aria-invalid={Boolean(errors.message)}
                />
                {errors.message && <p className="text-xs text-destructive">{errors.message}</p>}
              </div>

              <Button type="submit" variant="hero" size="xl" className="w-full sm:w-auto">
                Enviar pedido de orçamento
              </Button>
            </form>
          )}
        </div>
      </div>
    </div>
  );
}
