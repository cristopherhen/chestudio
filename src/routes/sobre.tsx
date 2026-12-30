import { createFileRoute } from "@tanstack/react-router";
import { pageHead } from "@/lib/seo";
import { Button } from "@/components/ui/button";
import { Reveal } from "@/components/ScrollEffects";
import { PROCESS_STEPS, STUDIO_CONTACT, STUDIO_GUARANTEES } from "@/data/studio";

export const Route = createFileRoute("/sobre")({
  head: () =>
    pageHead({
      path: "/sobre",
      title: "Sobre a CH Estudio — Estúdio de Sites em Porto Alegre",
      description:
        "A CH Estudio é um estúdio independente de tecnologia criativa em Porto Alegre. Design autoral, código criativo e inteligência artificial para transformar ideias em experiências digitais de alto impacto.",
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
          <p className="studio-mono text-primary">05 — Sobre a empresa</p>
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

          <figure className="relative mx-auto w-full">
            <div
              aria-hidden="true"
              className="absolute -inset-6 rounded-[2rem] opacity-70 blur-3xl"
              style={{
                background:
                  "radial-gradient(closest-side, rgba(255,77,28,0.32), rgba(255,77,28,0) 100%)",
              }}
            />
            <img
              src="/sobre-estudio.webp"
              alt="Canto do estúdio à noite, com poltrona, estante, plantas e monitor com site escuro sob luz laranja"
              width={1440}
              height={810}
              className="relative aspect-video w-full rounded-2xl border border-primary/30 object-cover shadow-brand"
              loading="lazy"
            />
          </figure>
        </div>
      </section>

      <section className="border-t border-border bg-surface-band py-16 sm:py-24">
        <div className="studio-container">
          <p className="studio-mono text-primary">Como trabalhamos</p>
          <h2 className="mt-4 max-w-3xl font-display text-3xl font-black tracking-tight text-foreground sm:text-4xl">
            Do primeiro papo ao site no ar
          </h2>
          <p className="mt-4 max-w-2xl text-base leading-relaxed text-muted-foreground">
            Quatro etapas claras, sem etapa escondida. Você sabe o que está acontecendo em cada
            fase e aprova antes de avançarmos para a próxima.
          </p>
          <ol className="mt-10 grid gap-px overflow-hidden rounded-lg border border-border bg-border sm:grid-cols-2 lg:grid-cols-4">
            {PROCESS_STEPS.map((step, i) => (
              <Reveal key={step.number} delay={i * 110} className="bg-card p-6">
                <p className="studio-mono text-primary">
                  {step.number} · {step.time}
                </p>
                <h3 className="mt-3 font-display text-lg font-bold text-foreground">
                  {step.title}
                </h3>
                <p className="mt-2 text-sm leading-relaxed text-muted-foreground">
                  {step.description}
                </p>
              </Reveal>
            ))}
          </ol>
        </div>
      </section>

      <section className="border-t border-border py-16 sm:py-24">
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
        </div>
      </section>
    </div>
  );
}
