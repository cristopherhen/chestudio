import { createFileRoute, Link } from "@tanstack/react-router";
import { ArrowRight } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Marquee } from "@/components/Marquee";
import { ServicesAccordion } from "@/components/ServicesAccordion";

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
          <p className="studio-mono text-primary">02 — Serviços</p>
          <h1 className="mt-5 max-w-4xl font-display text-[clamp(2.4rem,6.5vw,4.5rem)] leading-[1.02] font-black tracking-tight text-foreground">
            <span className="block">Soluções web</span>
            <span className="text-outline block">sob medida</span>
            <span className="block">para cada fase do seu negócio.</span>
          </h1>
          <p className="mt-6 max-w-2xl text-base leading-relaxed text-muted-foreground sm:text-lg">
            Sem pacotes engessados nem modelos prontos. Desenhamos e construímos cada site sob
            medida, com foco em clareza, velocidade e geração real de contatos para sua empresa.
          </p>
          <figure className="relative mt-12">
            <div
              aria-hidden="true"
              className="absolute -inset-6 rounded-[2rem] opacity-70 blur-3xl"
              style={{
                background:
                  "radial-gradient(closest-side, rgba(255,77,28,0.28), rgba(255,77,28,0) 100%)",
              }}
            />
            <img
              src="/servicos-mesa-trabalho.jpg"
              alt="Mesa de trabalho do estúdio à noite, com notebook, esboços de site e luz laranja"
              width={1440}
              height={810}
              className="relative aspect-video w-full rounded-2xl border border-primary/30 object-cover shadow-brand"
              loading="lazy"
            />
          </figure>
        </div>
      </section>

      <section className="py-16 sm:py-24">
        <div className="studio-container">
          <ServicesAccordion />
        </div>
      </section>

      <Marquee />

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
