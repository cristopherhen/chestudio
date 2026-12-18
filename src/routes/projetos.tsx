import { createFileRoute, Link } from "@tanstack/react-router";
import { ArrowRight, ArrowUpRight } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Marquee } from "@/components/Marquee";
import { SHOWCASE_PROJECTS } from "@/data/studio";
import { ProjectImage } from "@/components/ProjectImage";

export const Route = createFileRoute("/projetos")({
  head: () => ({
    meta: [
      { title: "Projetos — CH Estúdio Web" },
      {
        name: "description",
        content:
          "Conheça projetos reais desenvolvidos pela CH Estúdio Web, como o Espaço Veicoli & Pub.",
      },
      { property: "og:title", content: "Projetos — CH Estúdio Web" },
      {
        property: "og:description",
        content:
          "Projetos reais desenvolvidos pela CH Estúdio Web com foco em identidade própria, organização e conversão.",
      },
      { property: "og:type", content: "website" },
      { name: "twitter:card", content: "summary_large_image" },
    ],
  }),
  component: ProjetosPage,
});

function ProjetosPage() {
  return (
    <div>
      <section className="border-b border-border pt-28 pb-16 sm:pt-36 sm:pb-20">
        <div className="studio-container">
          <p className="studio-mono text-primary">05 — Portfólio</p>
          <h1 className="mt-5 max-w-4xl font-display text-[clamp(2.4rem,6.5vw,4.5rem)] leading-[1.02] font-black tracking-tight text-foreground">
            <span className="block">Projetos reais</span>
            <span className="text-outline block">feitos sob medida</span>
            <span className="block">para cada negócio.</span>
          </h1>
          <p className="mt-6 max-w-2xl text-base leading-relaxed text-muted-foreground sm:text-lg">
            Cada site nasce da identidade e da operação real do cliente — do catálogo com fechamento
            no WhatsApp a plataformas completas com vitrine e cardápio digital.
          </p>
        </div>
      </section>

      <section className="py-16 sm:py-24">
        <div className="studio-container space-y-16 sm:space-y-24">
          {SHOWCASE_PROJECTS.map((project, index) => (
            <article
              key={project.id}
              className="grid gap-8 lg:grid-cols-12 lg:items-center lg:gap-12"
            >
              <div
                className={
                  index % 2 === 1
                    ? "overflow-hidden rounded-lg border border-border bg-card lg:order-2 lg:col-span-7"
                    : "overflow-hidden rounded-lg border border-border bg-card lg:col-span-7"
                }
              >
                <ProjectImage
                  src={project.imageUrl}
                  fullSrc={project.fullImageUrl}
                  alt={project.imageAlt}
                  name={project.name}
                />
              </div>

              <div className={index % 2 === 1 ? "lg:order-1 lg:col-span-5" : "lg:col-span-5"}>
                <p className="text-xs font-medium tracking-[0.2em] text-primary uppercase">
                  {project.category}
                </p>
                <h2 className="mt-3 text-2xl font-semibold text-foreground sm:text-3xl">
                  {project.name}
                </h2>
                <p className="mt-4 text-base leading-relaxed text-muted-foreground">
                  {project.summary}
                </p>
                <ul className="mt-6 flex flex-wrap gap-2">
                  {project.deliverables.map((item) => (
                    <li
                      key={item}
                      className="rounded-md border border-border bg-surface-elevated px-3 py-1 text-xs text-muted-foreground"
                    >
                      {item}
                    </li>
                  ))}
                </ul>
                <div className="mt-8 flex flex-wrap items-center gap-4">
                  <Button asChild variant="heroOutline" size="lg">
                    <Link to="/contato">
                      Quero um projeto neste padrão
                      <ArrowRight className="h-4 w-4" aria-hidden="true" />
                    </Link>
                  </Button>
                  {project.liveUrl ? (
                    <a
                      href={project.liveUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex items-center gap-1.5 text-sm font-medium text-primary transition-colors hover:text-primary-glow"
                    >
                      Ver projeto ao vivo
                      <ArrowUpRight className="h-4 w-4" aria-hidden="true" />
                    </a>
                  ) : null}
                </div>
                {project.liveUrl ? (
                  <p className="mt-3 text-xs text-muted-foreground">
                    Projeto em finalização — por enquanto no endereço temporário, até o domínio
                    oficial entrar no ar.
                  </p>
                ) : null}
              </div>
            </article>
          ))}
        </div>
      </section>

      <Marquee />

      <section className="border-t border-border bg-surface-band py-16 sm:py-24">
        <div className="studio-container flex flex-col items-start justify-between gap-8 lg:flex-row lg:items-center">
          <div className="max-w-xl">
            <h2 className="text-2xl font-semibold text-foreground sm:text-3xl">
              Quer um projeto neste padrão?
            </h2>
            <p className="mt-3 text-base text-muted-foreground">
              Conte o que sua empresa precisa e receba uma proposta clara de prazo e investimento.
            </p>
          </div>
          <Button asChild variant="hero" size="xl">
            <Link to="/contato">
              Pedir orçamento
              <ArrowRight className="h-4 w-4" aria-hidden="true" />
            </Link>
          </Button>
        </div>
      </section>
    </div>
  );
}
