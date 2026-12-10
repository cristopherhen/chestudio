import { createFileRoute, Link } from "@tanstack/react-router";
import { ArrowRight, Check } from "lucide-react";
import { Button } from "@/components/ui/button";
import { STUDIO_SERVICES } from "@/data/studio";

export const Route = createFileRoute("/servicos")({
  head: () => ({
    meta: [
      { title: "Serviços — CH Estúdio Web" },
      {
        name: "description",
        content:
          "Sites institucionais, landing pages de conversão e lojas sob medida para pequenos negócios e marcas em crescimento.",
      },
      { property: "og:title", content: "Serviços — CH Estúdio Web" },
      {
        property: "og:description",
        content:
          "Sites institucionais, landing pages de conversão e lojas sob medida desenvolvidos pela CH Estúdio Web.",
      },
      { property: "og:type", content: "website" },
      { name: "twitter:card", content: "summary_large_image" },
    ],
  }),
  component: ServicosPage,
});

function ServicosPage() {
  return (
    <div>
      <section className="border-b border-border pt-28 pb-16 sm:pt-36 sm:pb-20">
        <div className="studio-container">
          <p className="studio-eyebrow">Serviços</p>
          <h1 className="mt-4 max-w-3xl text-4xl font-semibold tracking-tight text-foreground sm:text-5xl lg:text-6xl">
            Soluções web sob medida para cada fase do seu negócio.
          </h1>
          <p className="mt-6 max-w-2xl text-base leading-relaxed text-muted-foreground sm:text-lg">
            Sem pacotes engessados nem modelos prontos. Desenhamos e construímos cada site com IA,
            sob direção humana, com foco em clareza, velocidade e geração real de contatos para sua
            empresa.
          </p>
        </div>
      </section>

      <section className="py-16 sm:py-24">
        <div className="studio-container space-y-10">
          {STUDIO_SERVICES.map((service) => (
            <article
              key={service.id}
              className="grid gap-8 rounded-lg border border-border bg-card p-6 sm:p-10 lg:grid-cols-12 lg:items-start"
            >
              <div className="lg:col-span-5">
                <span className="font-display text-sm font-medium tracking-[0.2em] text-primary">
                  {service.index}
                </span>
                <h2 className="mt-3 text-2xl font-semibold text-foreground sm:text-3xl">
                  {service.title}
                </h2>
                <p className="mt-4 text-sm leading-relaxed text-muted-foreground sm:text-base">
                  {service.fullDescription}
                </p>
                <p className="mt-6 text-xs font-medium tracking-[0.16em] text-muted-foreground uppercase">
                  Prazo médio: <span className="text-foreground">{service.timeline}</span>
                </p>
              </div>

              <div className="border-t border-border pt-6 lg:col-span-7 lg:border-t-0 lg:border-l lg:pt-0 lg:pl-10">
                <h3 className="text-sm font-medium tracking-[0.14em] text-muted-foreground uppercase">
                  O que está incluído
                </h3>
                <ul className="mt-5 space-y-3.5">
                  {service.deliverables.map((item) => (
                    <li
                      key={item}
                      className="flex items-start gap-3 text-sm text-foreground sm:text-base"
                    >
                      <Check className="mt-0.5 h-4 w-4 shrink-0 text-primary" aria-hidden="true" />
                      <span>{item}</span>
                    </li>
                  ))}
                </ul>
                <div className="mt-8">
                  <Button asChild variant="hero" size="lg">
                    <Link to="/contato">
                      Pedir orçamento para este formato
                      <ArrowRight className="h-4 w-4" aria-hidden="true" />
                    </Link>
                  </Button>
                </div>
              </div>
            </article>
          ))}
        </div>
      </section>

      <section className="border-t border-border bg-surface-band py-16 sm:py-24">
        <div className="studio-container flex flex-col items-start justify-between gap-8 lg:flex-row lg:items-center">
          <div className="max-w-xl">
            <h2 className="text-2xl font-semibold text-foreground sm:text-3xl">
              Não tem certeza de qual formato faz mais sentido?
            </h2>
            <p className="mt-3 text-base text-muted-foreground">
              Conte rapidamente o momento da sua empresa e indicamos a estrutura mais enxuta para o
              seu objetivo.
            </p>
          </div>
          <Button asChild variant="hero" size="xl">
            <Link to="/contato">
              Solicitar diagnóstico gratuito
              <ArrowRight className="h-4 w-4" aria-hidden="true" />
            </Link>
          </Button>
        </div>
      </section>
    </div>
  );
}
