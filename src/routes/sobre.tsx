import { createFileRoute } from "@tanstack/react-router";
import { Button } from "@/components/ui/button";
import { Reveal } from "@/components/ScrollEffects";
import { STUDIO_CONTACT } from "@/data/studio";

export const Route = createFileRoute("/sobre")({
  head: () => ({
    meta: [
      { title: "Sobre — CH Estúdio Web" },
      {
        name: "description",
        content:
          "A CH Estudio é um estúdio independente de tecnologia criativa. Design autoral, código criativo e inteligência artificial para transformar ideias em experiências digitais de alto impacto.",
      },
      { property: "og:title", content: "Sobre — CH Estúdio Web" },
      {
        property: "og:description",
        content:
          "Estúdio independente de tecnologia criativa: cada marca tem uma história própria, e o nosso trabalho é transformar essa identidade em presença digital.",
      },
      { property: "og:type", content: "website" },
      { name: "twitter:card", content: "summary_large_image" },
    ],
  }),
  component: SobrePage,
});

function SobrePage() {
  return (
    <div>
      <section className="relative overflow-hidden border-b border-border pt-28 pb-16 sm:pt-36 sm:pb-20">
        <div
          aria-hidden="true"
          className="pointer-events-none absolute -top-48 right-[-10%] h-[420px] w-[640px] rounded-full opacity-60 blur-3xl"
          style={{
            background:
              "radial-gradient(closest-side, rgba(255,77,28,0.28), rgba(255,77,28,0) 100%)",
          }}
        />
        <div className="studio-container relative">
          <p className="studio-mono text-primary">06 — Sobre a empresa</p>
          <h1 className="mt-5 max-w-4xl font-display text-[clamp(2.4rem,6.5vw,4.5rem)] leading-[1.02] font-black tracking-tight text-foreground">
            <span className="block">Sobre a</span>
            <span className="text-outline block">CH Estudio</span>
          </h1>
        </div>
      </section>

      <section className="py-16 sm:py-24">
        <div className="studio-container grid items-start gap-12 lg:grid-cols-[1.1fr_0.9fr]">
          <Reveal className="max-w-3xl space-y-6 text-base leading-relaxed text-muted-foreground sm:text-lg">
            <p>
              A CH Estudio é um estúdio independente de tecnologia criativa. Combinamos design
              autoral, código criativo e inteligência artificial para transformar ideias em
              experiências digitais de alto impacto.
            </p>
            <p>
              Acreditamos que cada marca possui uma história própria. Nosso trabalho é transformar
              essa identidade em uma presença digital que comunica, conecta e diferencia.
            </p>
            <p>
              Não seguimos fórmulas prontas. Desenvolvemos soluções pensadas para cada desafio,
              unindo estética, funcionalidade e propósito.
            </p>
            <div className="flex flex-wrap items-center gap-4 pt-4">
              <Button asChild variant="hero" size="xl">
                <a
                  href={`https://wa.me/${STUDIO_CONTACT.whatsappDigits}?text=${encodeURIComponent("Olá! Quero ver uma prévia de como ficaria o site da minha empresa.")}`}
                  target="_blank"
                  rel="noreferrer"
                >
                  Quero ver uma prévia do meu site
                </a>
              </Button>
            </div>
          </Reveal>

          <figure className="relative mx-auto w-full max-w-md">
            <div
              aria-hidden="true"
              className="absolute -inset-6 rounded-[2rem] opacity-70 blur-3xl"
              style={{
                background:
                  "radial-gradient(closest-side, rgba(255,77,28,0.32), rgba(255,77,28,0) 100%)",
              }}
            />
            <img
              src="/hero-notebook-mesa.jpg"
              alt="Notebook em mesa de madeira à noite, com café e luminária laranja, mostrando um site escuro com o título Seu site no ar, sob medida, feito pra trazer cliente"
              width={896}
              height={1184}
              className="relative aspect-[4/5] w-full rounded-2xl border border-primary/30 object-cover shadow-brand"
              loading="lazy"
            />
          </figure>
        </div>
      </section>
    </div>
  );
}
