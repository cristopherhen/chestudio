import { useEffect, useState } from "react";
import { createFileRoute, Link } from "@tanstack/react-router";
import { ArrowUpRight } from "lucide-react";
import { Button } from "@/components/ui/button";
import { BeforeAfter } from "@/components/BeforeAfter";
import { FaqList } from "@/components/FaqList";
import { IntroScreen } from "@/components/IntroScreen";
import { Marquee } from "@/components/Marquee";
import { ProjectBuilder } from "@/components/ProjectBuilder";
import { SectionHead } from "@/components/SectionHead";
import { ServicesAccordion } from "@/components/ServicesAccordion";
import { ParallaxImage, Reveal } from "@/components/ScrollEffects";
import { PROCESS_STEPS, SHOWCASE_PROJECTS, STUDIO_CONTACT } from "@/data/studio";
import { ProjectImage } from "@/components/ProjectImage";

export const Route = createFileRoute("/")({
  head: () => ({
    meta: [
      { title: "CH Estúdio — Sites sob medida que trazem cliente" },
      {
        name: "description",
        content:
          "Site sob medida, sem cara de template, no ar em dias — feito para transformar visita em contato no WhatsApp. Criado com IA, dirigido por humanos.",
      },
      { property: "og:title", content: "CH Estúdio — Sites sob medida que trazem cliente" },
      {
        property: "og:description",
        content:
          "Site sob medida e rápido, sem template pronto, para transformar visitas em pedidos de orçamento.",
      },
      { property: "og:type", content: "website" },
      { property: "og:image", content: "https://chestudio.com.br/og-ch-estudio-v2.jpg" },
      { name: "twitter:card", content: "summary_large_image" },
      { name: "twitter:image", content: "https://chestudio.com.br/og-ch-estudio-v2.jpg" },
    ],
  }),
  component: Index,
});

const PRINCIPLES = [
  {
    number: "P—01",
    title: "Transparência no processo",
    text: "Você sabe exatamente como o seu site é feito e em que etapa ele está: usamos inteligência artificial para construir rápido, com direção e revisão humanas. Sem caixa-preta e sem teatro — o valor está no resultado, não em fingir digitação manual.",
  },
  {
    number: "P—02",
    title: "Velocidade sem perder qualidade",
    text: "Prazo curto sem abrir mão de qualidade: a construção acelerada encurta a entrega, e a revisão humana garante que o site não saia com cara de rascunho.",
  },
  {
    number: "P—03",
    title: "Original, não replicado",
    text: "Cada projeto começa do zero, a partir do seu negócio. Nada de layout reaproveitado do concorrente: direção diferente gera resultado diferente.",
  },
  {
    number: "P—04",
    title: "Performance e SEO desde a base",
    text: "Código enxuto, imagens otimizadas, estrutura semântica e metadados configurados desde o primeiro dia — para o site abrir rápido até no 4G e o Google conseguir encontrar e entender o seu negócio.",
  },
  {
    number: "P—05",
    title: "Você é dono do site",
    text: "Domínio, hospedagem e conteúdo no seu nome, sempre. Nada de refém de agência — nem de ferramenta: se um dia quiser levar o site para outro lugar, ele vai com você.",
  },
];

const HERO_FACTS = [
  {
    term: "Foco",
    value: "Sites & sistemas web",
    detail: "landing pages até full stack",
  },
  {
    term: "Como é feito",
    value: "Sob medida, do zero",
    detail: "sem template, sem construtor pronto",
  },
  {
    term: "Direção",
    value: "Humana, em cada etapa",
    detail: "briefing, revisão e aprovação sua",
  },
  {
    term: "Investimento",
    value: "Landing page a partir de R$ 600",
    detail: "valor de partida, sem letra miúda",
  },
];

function useLocalClock() {
  const [time, setTime] = useState("--:--");
  useEffect(() => {
    function tick() {
      try {
        setTime(
          new Intl.DateTimeFormat("pt-BR", {
            hour: "2-digit",
            minute: "2-digit",
          }).format(new Date()),
        );
      } catch {
        setTime("");
      }
    }
    tick();
    const id = window.setInterval(tick, 20000);
    return () => window.clearInterval(id);
  }, []);
  return time;
}

/**
 * Etapas do processo: a coluna do título fica fixa (sticky) no desktop
 * enquanto as etapas rolam. A bolinha de uma etapa só acende quando ela
 * cruza o centro vertical da tela — assim a mudança de cor acontece com
 * a etapa no meio da página, visível para o usuário, e não quando o bloco
 * ainda está entrando pela parte de baixo. No mobile empilha normalmente.
 * Sem JS, nenhuma etapa acende, mas todo o conteúdo continua visível.
 */
function ProcessSteps() {
  const [active, setActive] = useState(-1);

  useEffect(() => {
    const items = Array.from(document.querySelectorAll<HTMLElement>("[data-process-step]"));
    if (items.length === 0) return;

    let raf = 0;
    let ticking = false;

    function update() {
      ticking = false;
      const center = window.innerHeight / 2;
      // Última etapa cuja bolinha já cruzou o centro da tela.
      // A bolinha fica a 40px do topo do item (top-10) + metade da altura.
      let next = -1;
      items.forEach((item, index) => {
        const dotY = item.getBoundingClientRect().top + 47;
        if (dotY <= center) next = index;
      });
      // Fallback: se a página não rola mais e a última etapa nunca
      // centralizaria, acende a última mesmo assim.
      const doc = document.documentElement;
      if (window.scrollY + window.innerHeight >= doc.scrollHeight - 2) {
        next = items.length - 1;
      }
      setActive((prev) => (prev === next ? prev : next));
    }

    function onScroll() {
      if (!ticking) {
        ticking = true;
        raf = window.requestAnimationFrame(update);
      }
    }

    update();
    window.addEventListener("scroll", onScroll, { passive: true });
    window.addEventListener("resize", onScroll);
    return () => {
      window.cancelAnimationFrame(raf);
      window.removeEventListener("scroll", onScroll);
      window.removeEventListener("resize", onScroll);
    };
  }, []);

  return (
    <ol className="relative border-l border-border">
      {PROCESS_STEPS.map((step, stepIndex) => {
        const isActive = active === stepIndex;
        return (
          <li
            key={step.number}
            data-process-step={stepIndex}
            className="relative py-8 pl-8 first:pt-2 sm:pl-12"
          >
            <span
              aria-hidden="true"
              className={`absolute top-10 -left-[7px] h-3.5 w-3.5 rounded-full border-2 transition-all duration-300 ${
                isActive
                  ? "border-primary bg-primary shadow-[0_0_16px_rgba(232,93,31,0.8)]"
                  : "border-border bg-background"
              }`}
            />
            <div className="flex items-baseline justify-between gap-3">
              <span className="font-display text-sm font-medium tracking-[0.2em] text-primary">
                {step.number}
              </span>
              <span className="studio-mono text-muted-foreground">{step.time}</span>
            </div>
            <h3
              className={`mt-3 text-xl font-semibold transition-colors duration-300 sm:text-2xl ${
                isActive ? "text-primary-glow" : "text-foreground"
              }`}
            >
              {step.title}
            </h3>
            <p className="mt-2.5 max-w-xl text-sm leading-relaxed text-muted-foreground sm:text-base">
              {step.description}
            </p>
          </li>
        );
      })}
    </ol>
  );
}

function Index() {
  const [introDone, setIntroDone] = useState(false);
  const clock = useLocalClock();

  return (
    <div>
      <IntroScreen onDone={() => setIntroDone(true)} />

      <div inert={!introDone} aria-hidden={!introDone}>
        {/* Hero */}
        <section id="topo" className="relative overflow-hidden pt-28 pb-16 sm:pt-36 sm:pb-20">
          {/* Brilho laranja suave atrás do título */}
          <div
            aria-hidden="true"
            className="pointer-events-none absolute -top-48 right-[-10%] h-[420px] w-[640px] rounded-full opacity-60 blur-3xl"
            style={{
              background:
                "radial-gradient(closest-side, rgba(255,77,28,0.28), rgba(255,77,28,0) 100%)",
            }}
          />
          <div className="studio-container relative">
            <div className="flex flex-wrap items-center gap-x-6 gap-y-2">
              <span className="studio-mono flex items-center gap-2 text-foreground">
                <span
                  aria-hidden="true"
                  className="inline-block h-2 w-2 animate-pulse rounded-full bg-primary"
                />
                Aceitando novos projetos
              </span>
              <span className="studio-mono text-muted-foreground">
                Landing pages a partir de R$ 600
              </span>
              <span className="studio-mono text-muted-foreground">{clock} — hora local</span>
            </div>

            <h1 className="mt-8 font-display text-[clamp(2.9rem,8.5vw,6.75rem)] leading-[0.98] font-black tracking-tight text-foreground">
              <span className="block">Seu site no ar,</span>
              <span className="text-outline block">sob medida,</span>
              <span className="block">
                feito pra trazer <span className="text-primary">cliente.</span>
              </span>
            </h1>

            <div className="mt-12 grid items-start gap-12 lg:grid-cols-[1.1fr_0.9fr]">
              <div>
                <p className="max-w-2xl text-base leading-relaxed text-muted-foreground sm:text-lg">
                  A <strong className="text-foreground">CH Estudio</strong> cria sites{" "}
                  <strong className="text-foreground">do zero, sem template pronto</strong> — com a
                  cara do seu negócio e botão direto pro seu WhatsApp. Usamos{" "}
                  <strong className="text-foreground">inteligência artificial</strong> para
                  construir rápido, e direção humana onde importa:{" "}
                  <strong className="text-foreground">
                    entender o seu negócio, revisar cada entrega e garantir que o resultado
                    funcione de verdade
                  </strong>
                  . De uma landing page a um site full stack completo.
                </p>
                <div className="mt-8 flex flex-wrap items-center gap-4">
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
                    <a href="#montar">Montar meu projeto ↓</a>
                  </Button>
                </div>
              </div>

              <figure className="relative mx-auto w-full max-w-md lg:sticky lg:top-28">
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
                  loading="eager"
                />
              </figure>
            </div>

            <dl className="mt-12 grid gap-px overflow-hidden rounded-lg border border-border bg-border sm:grid-cols-2 lg:grid-cols-4">
                {HERO_FACTS.map((fact) => (
                  <div
                    key={fact.term}
                    className="bg-card p-5"
                  >
                    <dt className="studio-mono shrink-0 text-muted-foreground">{fact.term}</dt>
                    <dd className="mt-2">
                      <span className="block text-sm font-bold text-foreground sm:text-base">
                        {fact.value}
                      </span>
                      <span className="mt-0.5 block text-xs text-muted-foreground">
                        {fact.detail}
                      </span>
                    </dd>
                  </div>
                ))}
            </dl>
          </div>
        </section>

        <Marquee />

        {/* Garantias */}
        <section className="border-b border-border py-12 sm:py-16">
          <div className="studio-container">
            <p className="studio-mono text-primary">Sem risco pra começar</p>
            <div className="mt-6 grid gap-px overflow-hidden rounded-lg border border-border bg-border sm:grid-cols-2 lg:grid-cols-4">
              {[
                {
                  title: "Você vê antes de fechar",
                  text: "Prévia da direção visual da página inicial antes do pagamento final. Você aprova o caminho antes de o projeto andar.",
                },
                {
                  title: "O site é seu",
                  text: "Domínio e acessos registrados no seu nome. Nada de ficar refém do estúdio ou de mensalidade de plataforma.",
                },
                {
                  title: "30 dias de ajustes",
                  text: "Depois do lançamento, refinamos junto: textos, fotos, links, botões e pequenos ajustes no que foi entregue.",
                },
                {
                  title: "Atraso tem consequência",
                  text: "Se o atraso for do estúdio, você ganha desconto ou um mês de manutenção — combinado no escopo, por escrito.",
                },
              ].map((item, i) => (
                <Reveal key={item.title} delay={i * 110} className="bg-card p-6">
                  <h3 className="font-display text-lg font-bold text-foreground">{item.title}</h3>
                  <p className="mt-2 text-sm leading-relaxed text-muted-foreground">{item.text}</p>
                </Reveal>
              ))}
            </div>
          </div>
        </section>

        {/* 01 — Manifesto */}
        <section id="estudio" className="scroll-mt-24 py-20 sm:py-28">
          <div className="studio-container">
            <SectionHead
              index="01"
              title="Um estúdio enxuto, feito pra entregar rápido."
              description="Sem estrutura inchada de agência e sem fila de meses: a CH Estudio usa inteligência artificial para construir e direção humana para decidir. Você ganha velocidade sem abrir mão de critério, revisão e alguém de verdade respondendo pelo projeto."
            />

            <Reveal>
              <blockquote className="mt-12 max-w-4xl font-display text-3xl leading-tight font-extrabold tracking-tight text-foreground sm:text-4xl">
                “Site genérico não vende.{" "}
                <em className="text-primary not-italic">Site sob medida</em>, com a sua cara, é o
                que faz o cliente chamar.”
              </blockquote>
            </Reveal>

            <div className="mt-12 grid gap-px overflow-hidden rounded-lg border border-border bg-border md:grid-cols-3">
              {[
                {
                  num: "/ A",
                  title: "Transparência total",
                  text: "Você sabe como o site é feito desde a primeira conversa: construção acelerada com inteligência artificial, direção e revisão humanas. Nada de fingir digitação manual para cobrar mais caro.",
                },
                {
                  num: "/ B",
                  title: "Do zero, não de template",
                  text: "Seu site não nasce de um modelo pronto que mil empresas já usaram. Cada projeto começa de uma página em branco, a partir do seu negócio: estrutura, visual, textos e funções pensados para você.",
                },
                {
                  num: "/ C",
                  title: "Direção e revisão humanas",
                  text: "Nenhuma entrega vai ao ar sem revisão humana: conferir o conteúdo, ajustar o visual, testar no celular e no computador. Você aprova antes de publicar.",
                },
              ].map((cell, cellIndex) => (
                <Reveal key={cell.num} delay={cellIndex * 110} className="bg-card p-7">
                  <span className="studio-mono text-primary">{cell.num}</span>
                  <h3 className="mt-4 font-display text-xl font-bold text-foreground">
                    {cell.title}
                  </h3>
                  <p className="mt-3 text-sm leading-relaxed text-muted-foreground">{cell.text}</p>
                </Reveal>
              ))}
            </div>
          </div>
        </section>

        {/* 02 — Serviços */}
        <section
          id="servicos"
          className="scroll-mt-24 border-t border-border bg-surface-band py-20 sm:py-28"
        >
          <div className="studio-container">
            <SectionHead
              index="02"
              title="O que a gente constrói para você"
              description="Todos os projetos abaixo são criados do zero, sob medida para o seu negócio. Toque em cada serviço para ver o que está incluído, o que você recebe no final e o prazo médio. Sem pacote misterioso e sem letra miúda."
            />
            <div className="mt-12">
              <ServicesAccordion />
            </div>
            <p className="mt-8">
              <Link
                to="/servicos"
                className="inline-flex items-center gap-1.5 text-sm font-medium text-primary transition-colors hover:text-primary-glow"
              >
                Ver todos os serviços em uma página
                <ArrowUpRight className="h-4 w-4" aria-hidden="true" />
              </Link>
            </p>
          </div>
        </section>

        {/* 03 — Processo */}
        <section id="processo" className="scroll-mt-24 border-t border-border py-20 sm:py-28">
          <div className="studio-container grid gap-12 lg:grid-cols-[1fr_1.15fr] lg:gap-20">
            <div className="lg:sticky lg:top-28 lg:self-start">
              <SectionHead
                index="03"
                title="Do primeiro papo ao site no ar"
                description="Quatro etapas claras, sem etapa escondida. Você sabe o que está acontecendo em cada fase e aprova antes de avançarmos para a próxima."
              />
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
                  src="/processo-planejamento.jpg"
                  alt="Quadro de planejamento do estúdio à noite, com esboços e notas em tons de laranja"
                  width={1440}
                  height={810}
                  className="relative aspect-video w-full rounded-2xl border border-primary/30 object-cover shadow-brand"
                  loading="lazy"
                />
              </figure>
            </div>
            <ProcessSteps />
          </div>
        </section>

        {/* 04 — Princípios */}
        <section
          id="principios"
          className="scroll-mt-24 border-t border-border bg-surface-band py-20 sm:py-28"
        >
          <div className="studio-container">
            <SectionHead
              index="04"
              title="Como a gente trabalha"
              description="Não são “diferenciais de marketing”. São os compromissos que definem o modelo da CH Estudio — e que entram em todo projeto, sem você precisar pedir."
            />
            <div className="mt-12 grid gap-6 md:grid-cols-2 lg:grid-cols-3">
              {PRINCIPLES.map((principle, principleIndex) => (
                <Reveal
                  key={principle.number}
                  delay={(principleIndex % 3) * 110}
                  className="rounded-lg border border-border bg-card p-7"
                >
                  <span className="studio-mono text-primary">{principle.number}</span>
                  <h3 className="mt-4 font-display text-xl font-bold text-foreground">
                    {principle.title}
                  </h3>
                  <p className="mt-3 text-sm leading-relaxed text-muted-foreground">
                    {principle.text}
                  </p>
                </Reveal>
              ))}
            </div>
          </div>
        </section>

        {/* 05 — Projetos */}
        <section id="projetos" className="scroll-mt-24 border-t border-border py-20 sm:py-28">
          <div className="studio-container">
            <SectionHead
              index="05"
              title="Projetos realizados"
              description="Sites reais desenvolvidos pela CH Estúdio Web com foco em identidade própria, leitura clara e geração de vendas e contatos."
            />
            <div className="mt-12 grid gap-8 lg:grid-cols-2">
              {SHOWCASE_PROJECTS.map((project) => (
                <article
                  key={project.id}
                  className="group overflow-hidden rounded-lg border border-border bg-card transition-colors hover:border-primary/50"
                >
                  <ProjectImage
                    src={project.imageUrl}
                    fullSrc={project.fullImageUrl}
                    alt={project.imageAlt}
                    name={project.name}
                  />
                  <div className="p-6">
                    <p className="text-xs font-medium tracking-[0.18em] text-primary uppercase">
                      {project.category}
                    </p>
                    <h3 className="mt-2 text-xl font-semibold text-foreground">{project.name}</h3>
                    <p className="mt-2.5 text-sm leading-relaxed text-muted-foreground">
                      {project.summary}
                    </p>
                    {project.liveUrl ? (
                      <p className="mt-4">
                        <a
                          href={project.liveUrl}
                          target="_blank"
                          rel="noopener noreferrer"
                          className="inline-flex items-center gap-1.5 text-sm font-medium text-primary transition-colors hover:text-primary-glow"
                        >
                          Ver projeto ao vivo
                          <ArrowUpRight className="h-4 w-4" aria-hidden="true" />
                        </a>
                        <span className="mt-1.5 block text-xs text-muted-foreground">
                          Projeto em finalização — por enquanto no endereço temporário, até o
                          domínio oficial entrar no ar.
                        </span>
                      </p>
                    ) : null}
                  </div>
                </article>
              ))}
            </div>
            <p className="mt-8">
              <Link
                to="/projetos"
                className="inline-flex items-center gap-1.5 text-sm font-medium text-primary transition-colors hover:text-primary-glow"
              >
                Ver detalhes dos projetos
                <ArrowUpRight className="h-4 w-4" aria-hidden="true" />
              </Link>
            </p>
          </div>
        </section>

        {/* 06 — Antes & depois */}
        <section
          id="antes-depois"
          className="scroll-mt-24 border-t border-border bg-surface-band py-20 sm:py-28"
        >
          <div className="studio-container">
            <SectionHead
              index="06"
              title="Antes e depois: template pronto × criado do zero"
              description="Arraste o controle e compare o mesmo negócio dos dois jeitos: à esquerda, um site montado a partir de um template genérico, igual ao de milhares de empresas; à direita, o site criado do zero pela CH Estudio, com a cara e os textos daquele negócio."
            />
            <div className="mt-12">
              <BeforeAfter />
            </div>
          </div>
        </section>

        {/* 07 — Montar projeto */}
        <section id="montar" className="scroll-mt-24 border-t border-border py-20 sm:py-28">
          <div className="studio-container">
            <SectionHead
              index="07"
              title="Monte seu projeto em 30 segundos"
              description="Escolha o tipo de site, o tamanho e o que ele precisa ter. A gente gera um resumo pronto para você enviar — e já estima o prazo do projeto."
            />
            <div className="mt-12">
              <ProjectBuilder />
            </div>
          </div>
        </section>

        {/* 08 — FAQ */}
        <section
          id="faq"
          className="scroll-mt-24 border-t border-border bg-surface-band py-20 sm:py-28"
        >
          <div className="studio-container">
            <SectionHead
              index="08"
              title="Perguntas de quem está começando"
              description="As dúvidas que ouvimos de todo cliente de primeiro site — respondidas sem rodeio."
            />
            <div className="mt-12">
              <FaqList />
            </div>
          </div>
        </section>

        {/* CTA final */}
        <section className="border-t border-border py-20 sm:py-28">
          <div className="studio-container">
            <Reveal>
              <p className="studio-mono text-primary">Próximo passo — 09</p>
              <h2 className="mt-5 max-w-4xl font-display text-[clamp(2.4rem,6.5vw,4.5rem)] leading-[1.02] font-black tracking-tight text-foreground">
                <span className="block">Seu concorrente</span>
                <span className="block">já tem um site.</span>
                <span className="text-outline block">E o seu?</span>
              </h2>
              <p className="mt-6 max-w-2xl text-base leading-relaxed text-muted-foreground sm:text-lg">
                Landing page sob medida a partir de R$ 600, no ar em 7 a 10 dias — com prévia
                antes do pagamento final. A primeira conversa é só uma conversa: entender o que
                você precisa e dizer, com franqueza, o que dá pra fazer, quanto custa e em quanto
                tempo seu site pode estar no ar.
              </p>
              <div className="mt-9 flex flex-wrap items-center gap-4">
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
                  <a href="#montar">Montar meu projeto ↑</a>
                </Button>
              </div>
            </Reveal>
          </div>
        </section>
      </div>
    </div>
  );
}
