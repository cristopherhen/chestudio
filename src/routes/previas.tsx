import { createFileRoute, Link } from "@tanstack/react-router";
import { ArrowRight, Eye, Sparkles } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Marquee } from "@/components/Marquee";
import { PREVIEW_EXAMPLES, STUDIO_CONTACT } from "@/data/studio";

export const Route = createFileRoute("/previas")({
  head: () => ({
    meta: [
      { title: "Prévias demonstrativas — CH Estúdio Web" },
      {
        name: "description",
        content:
          "Veja exemplos demonstrativos de sites criados pela CH Estudio: petshop, barbearia, estética, oficina e lancheria com agendamento e pedido pelo WhatsApp.",
      },
      { property: "og:title", content: "Prévias demonstrativas — CH Estúdio Web" },
      {
        property: "og:description",
        content:
          "Exemplos de como o site do seu negócio pode ficar, com agendamento e pedido pelo WhatsApp funcionando.",
      },
      { property: "og:type", content: "website" },
      { name: "twitter:card", content: "summary_large_image" },
    ],
  }),
  component: PreviasPage,
});

function PreviasPage() {
  const previewWhatsApp = `https://wa.me/${STUDIO_CONTACT.whatsappDigits}?text=${encodeURIComponent(
    "Olá! Vi as prévias demonstrativas no site da CH Estudio e quero uma prévia para o meu negócio.",
  )}`;

  return (
    <div>
      <section className="relative overflow-hidden border-b border-border pt-28 pb-16 sm:pt-36 sm:pb-20">
        <div
          aria-hidden="true"
          className="pointer-events-none absolute -top-40 left-1/2 h-96 w-[42rem] -translate-x-1/2 rounded-full bg-primary/20 blur-3xl"
        />
        <div className="studio-container relative">
          <p className="studio-mono text-primary">04 — Prévias demonstrativas</p>
          <h1 className="mt-5 max-w-4xl font-display text-[clamp(2.4rem,6.5vw,4.5rem)] leading-[1.02] font-black tracking-tight text-foreground">
            <span className="block">Veja como o site</span>
            <span className="text-outline block">do seu negócio</span>
            <span className="block">pode ficar.</span>
          </h1>
          <p className="mt-6 max-w-2xl text-base leading-relaxed text-muted-foreground sm:text-lg">
            Estas são <strong className="text-foreground">prévias demonstrativas</strong> criadas
            pela empresa: negócios fictícios, preços e depoimentos de exemplo, mas com as
            interações funcionando de verdade — agendamento e pedido montando a mensagem do
            WhatsApp. É assim que você enxerga o seu site antes de fechar.
          </p>
        </div>
      </section>

      <section className="py-16 sm:py-24">
        <div className="studio-container">
          <div className="grid gap-8 md:grid-cols-2 xl:grid-cols-3">
            {PREVIEW_EXAMPLES.map((preview) => (
              <article
                key={preview.id}
                className="group flex flex-col overflow-hidden rounded-lg border border-border bg-card"
              >
                <div className="relative overflow-hidden">
                  <img
                    src={preview.imageUrl}
                    alt={preview.imageAlt}
                    loading="lazy"
                    className="aspect-[16/10] w-full object-cover transition duration-500 group-hover:scale-[1.03]"
                  />
                  <span className="absolute top-4 left-4 inline-flex items-center gap-1.5 rounded-full bg-neutral-950/85 px-3 py-1.5 text-xs font-semibold text-orange-300 backdrop-blur">
                    <Sparkles className="h-3.5 w-3.5" aria-hidden="true" />
                    Prévia demonstrativa
                  </span>
                </div>
                <div className="flex flex-1 flex-col p-6">
                  <p className="text-xs font-medium tracking-[0.2em] text-primary uppercase">
                    {preview.segment}
                  </p>
                  <h2 className="mt-2 text-2xl font-semibold text-foreground">{preview.title}</h2>
                  <p className="mt-3 flex-1 text-sm leading-relaxed text-muted-foreground">
                    {preview.summary}
                  </p>
                  <ul className="mt-5 flex flex-wrap gap-2">
                    {preview.features.map((feature) => (
                      <li
                        key={feature}
                        className="rounded-md border border-border bg-surface-elevated px-3 py-1 text-xs text-muted-foreground"
                      >
                        {feature}
                      </li>
                    ))}
                  </ul>
                  <div className="mt-7">
                    <Button asChild variant="hero" size="lg" className="w-full">
                      <Link to={preview.href as "/previas/petshop"}>
                        <Eye className="h-4 w-4" aria-hidden="true" />
                        Ver prévia
                      </Link>
                    </Button>
                  </div>
                </div>
              </article>
            ))}

            <article className="flex flex-col justify-center rounded-lg border border-dashed border-border bg-surface-band p-8">
              <p className="studio-mono text-primary">Seu segmento aqui</p>
              <h2 className="mt-3 text-2xl font-semibold text-foreground">
                Não achou o seu tipo de negócio?
              </h2>
              <p className="mt-3 text-sm leading-relaxed text-muted-foreground">
                Novos exemplos entram aqui com o tempo — e a prévia do seu negócio pode ser a
                próxima. Conte o que você vende e a empresa monta a direção visual da sua página
                inicial para você aprovar antes do pagamento final.
              </p>
              <div className="mt-7">
                <Button asChild variant="heroOutline" size="lg">
                  <a href={previewWhatsApp} target="_blank" rel="noopener noreferrer">
                    Pedir uma prévia
                    <ArrowRight className="h-4 w-4" aria-hidden="true" />
                  </a>
                </Button>
              </div>
            </article>
          </div>
        </div>
      </section>

      <Marquee />

      <section className="border-t border-border bg-surface-band py-16 sm:py-24">
        <div className="studio-container flex flex-col items-start justify-between gap-8 lg:flex-row lg:items-center">
          <div className="max-w-xl">
            <h2 className="text-2xl font-semibold text-foreground sm:text-3xl">
              Quer ver o seu negócio assim?
            </h2>
            <p className="mt-3 text-base text-muted-foreground">
              Chame no WhatsApp, conte o que você vende e receba uma prévia da direção visual do
              seu site — com landing pages a partir de R$ 600.
            </p>
          </div>
          <Button asChild variant="hero" size="xl" className="h-auto min-h-12 max-w-full py-3 text-center whitespace-normal">
            <a href={previewWhatsApp} target="_blank" rel="noopener noreferrer">
              Quero ver uma prévia do meu site
              <ArrowRight className="h-4 w-4" aria-hidden="true" />
            </a>
          </Button>
        </div>
      </section>
    </div>
  );
}
