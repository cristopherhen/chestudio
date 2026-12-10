import { createFileRoute, Link } from "@tanstack/react-router";
import { ArrowRight, ArrowUpRight } from "lucide-react";
import studioHero from "@/assets/studio-hero.jpg.asset.json";
import { Button } from "@/components/ui/button";
import { WhatsAppIcon } from "@/components/WhatsAppIcon";
import { PROCESS_STEPS, SHOWCASE_PROJECTS, STUDIO_CONTACT, STUDIO_SERVICES } from "@/data/studio";

export const Route = createFileRoute("/")({
  head: () => ({
    meta: [
      { title: "CH Estúdio — Sites criados por IA, dirigidos por humanos" },
      {
        name: "description",
        content:
          "A IA constrói seu site do zero em dias, não em meses — e o Cristopher dirige cada detalhe, do diagnóstico ao lançamento.",
      },
      { property: "og:title", content: "CH Estúdio — Sites criados por IA, dirigidos por humanos" },
      {
        property: "og:description",
        content:
          "Sites criados por IA, dirigidos por humanos. Rápido, claro e autoral, para transformar visitas em pedidos de orçamento.",
      },
      { property: "og:type", content: "website" },
      { name: "twitter:card", content: "summary_large_image" },
    ],
  }),
  component: Index,
});

function Index() {
  return (
    <div>
      {/* Full-bleed Studio Hero */}
      <section className="relative flex min-h-[min(86vh,46rem)] items-center overflow-hidden pt-24 pb-20 sm:pt-32 sm:pb-28">
        <img
          src={studioHero.url}
          alt="Ambiente arquitetônico escuro da CH Estúdio Web com feixe de luz laranja"
          className="absolute inset-0 h-full w-full object-cover object-right"
        />
        <div className="hero-scrim absolute inset-0" aria-hidden="true" />

        <div className="studio-container relative z-10">
          <div className="max-w-2xl">
            <p className="studio-eyebrow">IA construindo — dirigido por humanos</p>
            <h1 className="mt-5 text-4xl leading-[1.06] font-semibold tracking-tight text-foreground sm:text-6xl lg:text-7xl">
              Sites criados por IA, dirigidos por humanos.
            </h1>
            <p className="mt-6 max-w-xl text-base leading-relaxed text-muted-foreground sm:text-lg">
              A IA constrói seu site do zero em dias, não em meses — e o Cristopher dirige cada
              detalhe, do diagnóstico ao lançamento. Rápido, claro e autoral, para clínicas,
              escritórios, comércios e prestadores de serviço transformarem visitas em pedidos de
              orçamento.
            </p>
            <div className="mt-9 flex flex-wrap items-center gap-4">
              <Button asChild variant="hero" size="xl">
                <Link to="/contato">
                  Pedir orçamento
                  <ArrowRight className="h-4 w-4" aria-hidden="true" />
                </Link>
              </Button>
              <Button asChild variant="whatsappOutline" size="xl">
                <a href={STUDIO_CONTACT.whatsappUrl} target="_blank" rel="noreferrer">
                  <WhatsAppIcon className="text-whatsapp" />
                  Chamar no WhatsApp
                </a>
              </Button>
            </div>
          </div>
        </div>
      </section>

      {/* Faixa de estatísticas */}
      <section className="border-b border-border bg-surface-band py-10">
        <div className="studio-container grid gap-8 sm:grid-cols-3">
          <div>
            <p className="font-display text-3xl font-semibold text-foreground">12+</p>
            <p className="mt-1 text-sm text-muted-foreground">Projetos entregues</p>
          </div>
          <div>
            <p className="font-display text-3xl font-semibold text-foreground">2 semanas</p>
            <p className="mt-1 text-sm text-muted-foreground">Prazo médio de entrega</p>
          </div>
          <div>
            <p className="font-display text-3xl font-semibold text-foreground">
              Direto com o estúdio
            </p>
            <p className="mt-1 text-sm text-muted-foreground">Suporte</p>
          </div>
        </div>
      </section>

      {/* Serviços */}
      <section className="border-t border-border py-20 sm:py-28">
        <div className="studio-container">
          <div className="flex flex-col justify-between gap-6 sm:flex-row sm:items-end">
            <div className="max-w-xl">
              <h2 className="text-3xl font-semibold text-foreground sm:text-4xl">
                O que construímos para o seu negócio
              </h2>
              <p className="mt-3 text-base text-muted-foreground">
                Estruturas digitais enxutas, sob medida para a realidade de quem precisa gerar
                confiança e contatos todos os dias.
              </p>
            </div>
            <Link
              to="/servicos"
              className="inline-flex items-center gap-1.5 text-sm font-medium text-primary transition-colors hover:text-primary-glow"
            >
              Ver todos os detalhes
              <ArrowUpRight className="h-4 w-4" aria-hidden="true" />
            </Link>
          </div>

          <div className="mt-12 grid gap-6 lg:grid-cols-3">
            {STUDIO_SERVICES.map((service) => (
              <article
                key={service.id}
                className="flex flex-col justify-between rounded-lg border border-border bg-card p-7 transition-colors hover:border-primary/50"
              >
                <div>
                  <span className="font-display text-sm font-medium tracking-[0.2em] text-primary">
                    {service.index}
                  </span>
                  <h3 className="mt-4 text-xl font-semibold text-foreground">{service.title}</h3>
                  <p className="mt-3 text-sm leading-relaxed text-muted-foreground">
                    {service.shortDescription}
                  </p>
                </div>
                <p className="mt-8 border-t border-border pt-4 text-xs tracking-[0.14em] text-muted-foreground uppercase">
                  Prazo médio: <span className="text-foreground">{service.timeline}</span>
                </p>
              </article>
            ))}
          </div>
        </div>
      </section>

      {/* Processo */}
      <section className="border-t border-border bg-surface-band py-20 sm:py-28">
        <div className="studio-container">
          <div className="max-w-xl">
            <h2 className="text-3xl font-semibold text-foreground sm:text-4xl">
              Um processo direto, do diagnóstico ao ar
            </h2>
            <p className="mt-3 text-base text-muted-foreground">
              Você acompanha cada etapa sem termos complicados e aprova o visual antes de publicar.
            </p>
          </div>

          <ol className="mt-14 grid gap-8 sm:grid-cols-2 lg:grid-cols-4">
            {PROCESS_STEPS.map((step) => (
              <li key={step.number} className="border-t border-border pt-6">
                <span className="font-display text-sm font-medium tracking-[0.2em] text-primary">
                  {step.number}
                </span>
                <h3 className="mt-3 text-lg font-semibold text-foreground">{step.title}</h3>
                <p className="mt-2.5 text-sm leading-relaxed text-muted-foreground">
                  {step.description}
                </p>
              </li>
            ))}
          </ol>
        </div>
      </section>

      {/* Como funciona — transparência sobre a IA */}
      <section className="border-t border-border py-20 sm:py-28">
        <div className="studio-container max-w-3xl">
          <p className="studio-eyebrow">Como funciona</p>
          <h2 className="mt-4 text-3xl font-semibold text-foreground sm:text-4xl">
            Criado por IA, dirigido por humanos.
          </h2>
          <p className="mt-4 text-base leading-relaxed text-muted-foreground sm:text-lg">
            Nada de template pronto: cada site nasce do zero, construído por IA a partir do
            diagnóstico do seu negócio — e cada decisão passa pelo Cristopher antes de ir ao ar.
            Você acompanha tudo e aprova o visual antes do lançamento.
          </p>
        </div>
      </section>

      {/* Projetos Realizados */}
      <section className="border-t border-border py-20 sm:py-28">
        <div className="studio-container">
          <div className="flex flex-col justify-between gap-6 sm:flex-row sm:items-end">
            <div className="max-w-xl">
              <h2 className="text-3xl font-semibold text-foreground sm:text-4xl">
                Projetos realizados
              </h2>
              <p className="mt-3 text-base text-muted-foreground">
                Sites reais desenvolvidos pela CH Estúdio Web com foco em identidade própria,
                leitura clara e geração de vendas e contatos.
              </p>
            </div>
            <Link
              to="/projetos"
              className="inline-flex items-center gap-1.5 text-sm font-medium text-primary transition-colors hover:text-primary-glow"
            >
              Ver detalhes dos projetos
              <ArrowUpRight className="h-4 w-4" aria-hidden="true" />
            </Link>
          </div>

          <div className="mt-12 grid gap-8 lg:grid-cols-2">
            {SHOWCASE_PROJECTS.map((project) => (
              <article
                key={project.id}
                className="group overflow-hidden rounded-lg border border-border bg-card transition-colors hover:border-primary/50"
              >
                <div className="overflow-hidden">
                  <img
                    src={project.imageUrl}
                    alt={project.imageAlt}
                    className="aspect-16/10 w-full object-cover transition-transform duration-500 group-hover:scale-[1.03]"
                  />
                </div>
                <div className="p-6">
                  <p className="text-xs font-medium tracking-[0.18em] text-primary uppercase">
                    {project.category}
                  </p>
                  <h3 className="mt-2 text-xl font-semibold text-foreground">{project.name}</h3>
                  <p className="mt-2.5 text-sm leading-relaxed text-muted-foreground">
                    {project.summary}
                  </p>
                </div>
              </article>
            ))}
          </div>
        </div>
      </section>

      {/* Quem faz */}
      <section className="border-t border-border bg-surface-band py-20 sm:py-28">
        <div className="studio-container max-w-3xl">
          <p className="studio-eyebrow">Quem faz</p>
          <h2 className="mt-4 text-3xl font-semibold text-foreground sm:text-4xl">
            Dirigido pelo Cristopher, do primeiro diagnóstico ao lançamento
          </h2>
          <p className="mt-4 text-base leading-relaxed text-muted-foreground sm:text-lg">
            O CH Estúdio é dirigido pelo Cristopher Henrique, de Porto Alegre/RS. Ele usa IA para
            construir cada site do zero e dirige pessoalmente cada projeto — do primeiro diagnóstico
            ao lançamento — com atendimento remoto para todo o Brasil.
          </p>
          <div className="mt-8">
            <Button asChild variant="whatsapp" size="xl">
              <a href={STUDIO_CONTACT.whatsappUrl} target="_blank" rel="noreferrer">
                <WhatsAppIcon />
                Chamar no WhatsApp
              </a>
            </Button>
          </div>
        </div>
      </section>

      {/* CTA Final */}
      <section className="border-t border-border bg-surface-band py-20 sm:py-28">
        <div className="studio-container flex flex-col items-start justify-between gap-8 lg:flex-row lg:items-center">
          <div className="max-w-2xl">
            <h2 className="text-3xl font-semibold text-foreground sm:text-5xl">
              Pronto para ter um site à altura do seu trabalho?
            </h2>
            <p className="mt-4 text-base text-muted-foreground sm:text-lg">
              Conte o que sua empresa precisa e receba uma proposta clara de prazo e investimento.
            </p>
          </div>
          <div className="flex flex-wrap items-center gap-4">
            <Button asChild variant="hero" size="xl">
              <Link to="/contato">
                Pedir orçamento
                <ArrowRight className="h-4 w-4" aria-hidden="true" />
              </Link>
            </Button>
            <Button asChild variant="whatsapp" size="xl">
              <a href={STUDIO_CONTACT.whatsappUrl} target="_blank" rel="noreferrer">
                <WhatsAppIcon />
                Chamar no WhatsApp
              </a>
            </Button>
          </div>
        </div>
      </section>
    </div>
  );
}
