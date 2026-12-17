import { createFileRoute, Link } from "@tanstack/react-router";
import { ArrowRight } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Reveal } from "@/components/ScrollEffects";
import { STUDIO_CONTACT, STUDIO_SERVICES } from "@/data/studio";

export const Route = createFileRoute("/precos")({
  head: () => ({
    meta: [
      { title: "Preços — CH Estúdio Web" },
      {
        name: "description",
        content:
          "Landing page de R$ 600 por R$ 500 na condição de lançamento, site institucional a partir de R$ 1.500 e manutenção a partir de R$ 100/mês. Valores de partida, prazo e o que está incluído, sem letra miúda.",
      },
      { property: "og:title", content: "Preços — CH Estúdio Web" },
      {
        property: "og:description",
        content:
          "Quanto custa um site sob medida: valores a partir de, prazos e garantias da CH Estudio.",
      },
      { property: "og:type", content: "website" },
      { name: "twitter:card", content: "summary_large_image" },
    ],
  }),
  component: PrecosPage,
});

const GUARANTEES = [
  {
    title: "Você vê antes de fechar",
    text: "Prévia da direção visual da página inicial antes do pagamento final.",
  },
  {
    title: "O site é seu",
    text: "Domínio e acessos registrados no seu nome, sem ficar refém de plataforma.",
  },
  {
    title: "30 dias de ajustes",
    text: "Depois do lançamento, refinamos junto o que foi entregue: textos, fotos, links e botões.",
  },
  {
    title: "Atraso tem consequência",
    text: "Atraso do estúdio gera desconto ou um mês de manutenção, combinado por escrito.",
  },
];

// Preços em ordem crescente; manutenção fica por último.
const PRICE_ORDER = [
  "landing-page",
  "portfolio",
  "site-institucional",
  "loja-sob-medida",
  "full-stack",
  "manutencao",
] as const;

const ORDERED_SERVICES = PRICE_ORDER.map((id) =>
  STUDIO_SERVICES.find((service) => service.id === id),
).filter((service) => service !== undefined);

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
            {ORDERED_SERVICES.map((service, index) => (
              <Reveal
                key={service.id}
                delay={(index % 3) * 110}
                className={`grid gap-4 p-6 sm:p-8 lg:grid-cols-[1.2fr_1fr_auto] lg:items-center ${
                  index % 2 === 0 ? "bg-card" : "bg-surface-elevated"
                } ${index > 0 ? "border-t border-border" : ""}`}
              >
                <div>
                  <p className="studio-mono text-primary">
                    S.{service.index} · {service.tag}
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
                </div>
              </Reveal>
            ))}
          </div>

          <p className="mt-6 max-w-3xl text-sm leading-relaxed text-muted-foreground">
            A manutenção varia conforme o tipo de site: landing page a partir de R$ 100/mês, site
            institucional ou portfólio a partir de R$ 150/mês, loja ou sistema a partir de R$
            250/mês. A mensalidade cobre o cuidado contínuo e ajustes pequenos de conteúdo;
            funcionalidade nova maior é orçada à parte, sempre combinada antes.
          </p>
        </div>
      </section>

      <section className="border-t border-border py-16 sm:py-24">
        <div className="studio-container">
          <p className="studio-mono text-primary">Além do site</p>
          <h2 className="mt-4 max-w-3xl font-display text-3xl font-black tracking-tight text-foreground sm:text-4xl">
            Sistemas de gestão sob medida <span className="text-primary">(SaaS)</span>
          </h2>
          <p className="mt-4 max-w-3xl text-base leading-relaxed text-muted-foreground">
            Quando a planilha e o caderno não dão mais conta, a gente constrói o sistema da sua
            operação: painel com login, dados organizados e acesso de qualquer lugar, por
            mensalidade. Cada sistema nasce do seu processo — não é um programa genérico que você
            precisa se adaptar para usar.
          </p>

          <div className="mt-10 grid gap-px overflow-hidden rounded-lg border border-border bg-border md:grid-cols-2">
            {[
              {
                title: "Gestão para revenda de veículos",
                text: "Estoque de veículos com fotos, vitrine pública da loja, leads de interessados, registro de vendas e financeiro — tudo num painel só, com a loja aparecendo na internet e o controle por trás.",
                items: ["Estoque e vitrine online da loja", "Leads e propostas pelo WhatsApp", "Vendas, financeiro e relatórios"],
              },
              {
                title: "Gestão para oficina e estética automotiva",
                text: "Ordens de serviço, agenda de horários, cadastro de clientes e veículos, controle de peças e histórico de cada carro que passou pela oficina.",
                items: ["Ordens de serviço e agenda", "Clientes, veículos e histórico", "Peças, serviços e financeiro"],
              },
              {
                title: "Gestão para clínicas e prestadores",
                text: "Agendamento online, cadastro de pacientes ou clientes, lembretes e controle de atendimentos — menos falta, menos papel, mais horário vendido.",
                items: ["Agenda e agendamento online", "Cadastro e histórico de clientes", "Lembretes e controle de atendimentos"],
              },
              {
                title: "Gestão para lojas e comércios",
                text: "Catálogo de produtos, pedidos, controle de estoque e financeiro enxuto para vender online e na loja sem perder o controle.",
                items: ["Catálogo e pedidos online", "Estoque e financeiro", "Painel simples para o dia a dia"],
              },
            ].map((item, i) => (
              <Reveal key={item.title} delay={(i % 2) * 110} className="bg-card p-6 sm:p-8">
                <h3 className="font-display text-xl font-bold tracking-tight text-foreground">
                  {item.title}
                </h3>
                <p className="mt-2 text-sm leading-relaxed text-muted-foreground">{item.text}</p>
                <ul className="mt-4 space-y-1.5">
                  {item.items.map((line) => (
                    <li key={line} className="flex items-start gap-2.5 text-sm text-foreground/85">
                      <span
                        aria-hidden="true"
                        className="mt-2 inline-block h-1.5 w-1.5 shrink-0 bg-primary"
                      />
                      <span>{line}</span>
                    </li>
                  ))}
                </ul>
              </Reveal>
            ))}
          </div>

          <div className="mt-8 flex flex-col items-start justify-between gap-6 rounded-2xl border border-border bg-surface-elevated p-6 sm:p-8 lg:flex-row lg:items-center">
            <div className="max-w-2xl">
              <p className="font-display text-2xl font-black tracking-tight text-primary">
                Implantação a partir de R$ 1.500 <span className="text-base font-bold text-foreground">+ mensalidade a partir de R$ 300/mês</span>
              </p>
              <p className="mt-2 text-sm leading-relaxed text-muted-foreground">
                A entrada é menor porque o sistema é por assinatura: implantação sob medida para
                o seu processo, com treinamento da equipe, e a mensalidade cobre hospedagem do
                sistema, backups, atualizações e suporte. Não
                achou o seu ramo aqui? Se a sua operação tem cadastro, agenda, estoque ou pedidos,
                provavelmente dá para sistematizar — chama no WhatsApp e conta como funciona hoje.
              </p>
            </div>
            <Button asChild variant="hero" size="xl">
              <a
                href={`https://wa.me/${STUDIO_CONTACT.whatsappDigits}?text=${encodeURIComponent("Olá! Quero saber mais sobre um sistema de gestão para o meu negócio.")}`}
                target="_blank"
                rel="noreferrer"
              >
                Falar sobre meu sistema
              </a>
            </Button>
          </div>
        </div>
      </section>

      <section className="border-t border-border bg-surface-band py-16 sm:py-24">
        <div className="studio-container">
          <p className="studio-mono text-primary">Sem risco pra começar</p>
          <div className="mt-6 grid gap-px overflow-hidden rounded-lg border border-border bg-border sm:grid-cols-2 lg:grid-cols-4">
            {GUARANTEES.map((item, i) => (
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
