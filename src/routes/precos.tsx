import { createFileRoute, Link } from "@tanstack/react-router";
import { pageHead } from "@/lib/seo";
import { ArrowRight } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Reveal } from "@/components/ScrollEffects";
import { STUDIO_CONTACT, STUDIO_GUARANTEES, STUDIO_SERVICES } from "@/data/studio";

export const Route = createFileRoute("/precos")({
  head: () =>
    pageHead({
      path: "/precos",
      title: "Preços de Criação de Sites em Porto Alegre — CH Estudio",
      description:
        "Quanto custa um site em Porto Alegre: landing page a partir de R$ 399, site institucional a partir de R$ 999 e manutenção a partir de R$ 100/mês. Domínio e hospedagem à parte, sem taxa escondida.",
    }),
  component: PrecosPage,
});

function PrecosPage() {
  return (
    <div>
      <section className="border-b border-border pt-28 pb-16 sm:pt-36 sm:pb-20">
        <div className="studio-container">
          <p className="studio-mono text-primary">Preços</p>
          <h1 className="mt-5 max-w-4xl font-display text-[clamp(2.4rem,6.5vw,4.5rem)] leading-[1.02] font-black tracking-tight text-foreground">
            <span className="block">Quanto custa</span>
            <span className="text-outline block">um site sob medida?</span>
          </h1>
          <p className="mt-6 max-w-2xl text-base leading-relaxed text-muted-foreground sm:text-lg">
            Valores de partida, sem letra miúda. O preço final depende do que o seu site precisa
            fazer e entra no escopo, por escrito, antes de começarmos. Domínio e hospedagem ficam
            no seu nome e são pagos à parte, direto ao provedor.
          </p>
        </div>
      </section>

      <section className="py-16 sm:py-24">
        <div className="studio-container">
          <div className="overflow-hidden rounded-2xl border border-border">
            {STUDIO_SERVICES.map((service, index) => (
              <Reveal
                key={service.id}
                delay={(index % 3) * 110}
                className={`grid gap-4 p-6 sm:p-8 lg:grid-cols-[1.2fr_1fr_auto] lg:items-center ${
                  service.id === "landing-page"
                    ? "bg-primary/[0.06] shadow-[inset_0_0_0_1px_rgba(255,77,28,0.45)]"
                    : index % 2 === 0
                      ? "bg-card"
                      : "bg-surface-elevated"
                } ${index > 0 ? "border-t border-border" : ""}`}
              >
                <div>
                  <p className="studio-mono flex flex-wrap items-center gap-2 text-primary">
                    <span>
                      S.{service.index} · {service.tag}
                    </span>
                    {service.id === "landing-page" && (
                      <span className="rounded-full border border-primary/50 bg-primary/10 px-2 py-0.5 text-[0.65rem] tracking-wide text-primary">
                        Para começar
                      </span>
                    )}
                  </p>
                  <h2 className="mt-2 font-display text-xl font-bold tracking-tight text-foreground sm:text-2xl">
                    {service.title}
                  </h2>
                  <p className="mt-2 max-w-xl text-sm leading-relaxed text-muted-foreground">
                    {service.fullDescription}
                  </p>
                </div>
                <ul className="space-y-1.5">
                  {service.deliverables.slice(0, 3).map((item) => (
                    <li key={item} className="flex items-start gap-2.5 text-sm text-foreground/85">
                      <span
                        aria-hidden="true"
                        className="mt-2 inline-block h-1.5 w-1.5 shrink-0 bg-primary"
                      />
                      <span>{item}</span>
                    </li>
                  ))}
                </ul>
                <div className="lg:text-right">
                  <p className="font-display text-2xl font-black tracking-tight text-primary">
                    {service.priceLabel}
                  </p>
                  <p className="studio-mono mt-1 text-muted-foreground">
                    Prazo: <span className="text-foreground">{service.timeline}</span>
                  </p>
                  <Button
                    asChild
                    variant={service.id === "landing-page" ? "hero" : "heroOutline"}
                    size="lg"
                    className="mt-4 w-full sm:w-auto"
                  >
                    <a
                      href={`https://wa.me/${STUDIO_CONTACT.whatsappDigits}?text=${encodeURIComponent(`Olá! Tenho interesse em: ${service.title} — ${service.priceLabel}. Pode me passar os próximos passos?`)}`}
                      target="_blank"
                      rel="noreferrer"
                      aria-label={`Pedir ${service.title} pelo WhatsApp`}
                    >
                      Quero esse
                      <ArrowRight className="h-4 w-4" aria-hidden="true" />
                    </a>
                  </Button>
                </div>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      <section className="border-t border-border bg-surface-band py-16 sm:py-24">
        <div className="studio-container">
          <p className="studio-mono text-primary">Sem risco pra começar</p>
          <div className="mt-6 grid gap-px overflow-hidden rounded-lg border border-border bg-border sm:grid-cols-2 lg:grid-cols-4">
            {STUDIO_GUARANTEES.map((item, i) => (
              <Reveal key={item.title} delay={i * 110} className="bg-card p-6">
                <h3 className="font-display text-lg font-bold text-foreground">{item.title}</h3>
                <p className="mt-2 text-sm leading-relaxed text-muted-foreground">{item.text}</p>
              </Reveal>
            ))}
          </div>

          <div className="mt-12 flex flex-col items-start justify-between gap-8 lg:flex-row lg:items-center">
            <div className="max-w-xl">
              <h2 className="text-2xl font-semibold text-foreground sm:text-3xl">
                Não sabe qual formato é o seu?
              </h2>
              <p className="mt-3 text-base text-muted-foreground">
                Chama no WhatsApp que a gente indica o caminho mais enxuto pro seu objetivo — e você
                vê uma prévia da direção visual antes do pagamento final.
              </p>
            </div>
            <div className="flex flex-wrap items-center gap-4">
              <Button asChild variant="hero" size="xl">
                <a
                  href={`https://wa.me/${STUDIO_CONTACT.whatsappDigits}?text=${encodeURIComponent("Olá! Quero ver uma prévia de como ficaria o site da minha empresa.")}`}
                  target="_blank"
                  rel="noreferrer"
                >
                  Quero ver uma prévia do meu site
                </a>
              </Button>
              <Button asChild variant="heroOutline" size="xl">
                <Link to="/servicos">
                  Ver os serviços
                  <ArrowRight className="h-4 w-4" aria-hidden="true" />
                </Link>
              </Button>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}
