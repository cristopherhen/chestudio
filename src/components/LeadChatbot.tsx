import { useEffect, useRef, useState } from "react";
import { MessageCircle, Send, X } from "lucide-react";
import { STUDIO_CONTACT } from "@/data/studio";
import { WhatsAppIcon } from "@/components/WhatsAppIcon";
import { trackMetaCustomEvent, trackMetaEvent } from "@/lib/meta-pixel";

/**
 * Assistente virtual captador de leads (versão roteiro, sem API/custo).
 * Conversa guiada por botões e palavras-chave. Ao concluir o preenchimento,
 * o lead é salvo no servidor (área administrativa) e também pode ser enviado
 * pelo WhatsApp da empresa com o resumo preenchido.
 */

type Msg = { from: "bot" | "user"; text: string; link?: { href: string; label: string } };
type Step = "segmento" | "necessidade" | "logoDominio" | "nome" | "whatsapp" | "investimento" | "fim";

const SEGMENTOS: { label: string; previa: string }[] = [
  { label: "Barbearia", previa: "/previas/barbearia" },
  { label: "Petshop", previa: "/previas/petshop" },
  { label: "Estética", previa: "/previas/estetica" },
  { label: "Oficina", previa: "/previas/oficina" },
  { label: "Lancheria", previa: "/previas/lancheria" },
  { label: "Outro segmento", previa: "/previas" },
];

const NECESSIDADES = [
  "Quero um site novo",
  "Quero refazer meu site",
  "Quero aparecer no Google",
  "Loja ou sistema sob medida",
];

const LOGO_DOMINIO = ["Tenho os dois", "Só a logo", "Só o domínio", "Ainda não tenho"];

const INVESTIMENTOS = [
  "Até R$ 1.000",
  "R$ 1.000 a R$ 2.500",
  "R$ 2.500 a R$ 5.000",
  "Acima de R$ 5.000",
  "Ainda não defini",
];

const FAQ: { keys: string[]; answer: string }[] = [
  {
    keys: ["pagamento", "pagar", "pix", "cartão", "cartao", "parcela", "parcelar", "boleto"],
    answer:
      "O pagamento é via Pix ou cartão, e as condições são combinadas na proposta, por escrito, antes de fechar — sem surpresa. Você vê a prévia da direção visual da página inicial antes do pagamento final.",
  },
  {
    keys: ["preço", "preco", "valor", "custa", "quanto"],
    answer:
      "Nossos valores: Landing Page a partir de R$ 399, Portfólio a partir de R$ 799, Site Institucional a partir de R$ 999, Loja ou projeto sob medida a partir de R$ 1.499, sistema full stack a partir de R$ 1.999 e sistema de gestão sob medida (SaaS) com implantação a partir de R$ 1.500 + R$ 300/mês. O valor exato depende do que sua empresa precisa — por isso faço algumas perguntas rápidas aqui.",
  },
  {
    keys: ["prazo", "demora", "tempo", "dias"],
    answer:
      "Depende do tipo de site: landing page de 3 a 5 dias úteis, portfólio ou site pessoal de 5 a 10 dias úteis, site institucional de 1 a 2 semanas, loja ou projeto sob medida de 2 a 3 semanas, e sistema full stack ou de gestão (SaaS) sob consulta. O prazo exato entra no escopo, por escrito, antes de começarmos — e atraso nosso vira desconto ou mês de manutenção grátis.",
  },
  {
    keys: ["mensalidade", "manutenção", "manutencao", "mensal"],
    answer:
      "A manutenção é opcional, a partir de R$ 100/mês conforme o tipo de site: cuidamos de hospedagem, ajustes de texto e fotos e suporte. Não há mensalidade obrigatória para manter o site no ar.",
  },
  {
    keys: ["garantia", "risco", "confiança", "confianca"],
    answer:
      "Você vê a prévia da página inicial antes do pagamento final, o domínio e os acessos ficam no seu nome, e são 30 dias de ajustes do que foi entregue depois da publicação.",
  },
  {
    keys: ["e-mail", "email", "correio"],
    answer:
      "Você também pode falar com a gente pelo e-mail estudiochweb@gmail.com. Se preferir, continue por aqui que deixo seu pedido de prévia pronto para enviar pelo WhatsApp.",
  },
  {
    keys: ["prévia", "previa", "exemplo", "modelo"],
    answer:
      "Temos prévias demonstrativas por segmento em chestudio.com.br/previas — e a prévia do seu site, com a identidade da sua empresa, você vê antes de fechar.",
  },
];

/** Horário de atendimento: segunda a sexta, das 9h às 18h (America/Sao_Paulo). */
function foraDoHorarioComercial(now = new Date()): boolean {
  const parts = new Intl.DateTimeFormat("en-US", {
    timeZone: "America/Sao_Paulo",
    weekday: "short",
    hour: "numeric",
    hourCycle: "h23",
  }).formatToParts(now);
  const weekday = parts.find((p) => p.type === "weekday")?.value ?? "";
  const hour = Number(parts.find((p) => p.type === "hour")?.value ?? "12");
  if (weekday === "Sat" || weekday === "Sun") return true;
  return hour < 9 || hour >= 18;
}

function validWhatsApp(raw: string) {
  const digits = raw.replace(/\D/g, "");
  const local = digits.startsWith("55") && digits.length > 11 ? digits.slice(2) : digits;
  return local.length === 10 || local.length === 11;
}

export function LeadChatbot({ initialOpen = false }: { initialOpen?: boolean } = {}) {
  const [open, setOpen] = useState(initialOpen);
  const [step, setStep] = useState<Step>("segmento");
  const [input, setInput] = useState("");
  const [lead, setLead] = useState({ segmento: "", necessidade: "", logoDominio: "", nome: "", whatsapp: "", investimento: "" });
  const [msgs, setMsgs] = useState<Msg[]>([
    {
      from: "bot",
      text: "Olá! Sou o assistente virtual da CH Estudio. Posso mostrar uma prévia do segmento da sua empresa e montar o seu pedido de orçamento em menos de 1 minuto. Qual é o seu ramo de atuação?",
    },
  ]);
  const avisouForaDoHorario = useRef(false);
  const scrollRef = useRef<HTMLDivElement>(null);
  const inputRef = useRef<HTMLInputElement>(null);

  useEffect(() => {
    scrollRef.current?.scrollTo({ top: scrollRef.current.scrollHeight, behavior: "smooth" });
  }, [msgs, open]);

  useEffect(() => {
    if (open) trackMetaCustomEvent("ChatbotOpen");
    if (open && !avisouForaDoHorario.current) {
      avisouForaDoHorario.current = true;
      if (foraDoHorarioComercial()) {
        setMsgs((m) => [
          ...m,
          {
            from: "bot" as const,
            text: "Nosso horário de atendimento é de segunda a sexta, das 9h às 18h. Como agora estamos fora desse horário, a equipe responde no próximo dia útil — mas você pode deixar o seu pedido aqui que ele fica registrado.",
          },
        ]);
      }
    }
    if (open) inputRef.current?.focus();
    function onKey(e: KeyboardEvent) {
      if (e.key === "Escape") setOpen(false);
    }
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [open]);

  const bot = (text: string, link?: Msg["link"]) =>
    setMsgs((m) => [...m, link ? { from: "bot" as const, text, link } : { from: "bot" as const, text }]);
  const user = (text: string) => setMsgs((m) => [...m, { from: "user", text }]);

  function chooseSegmento(label: string) {
    const seg = SEGMENTOS.find((s) => s.label === label);
    user(label);
    setLead((l) => ({ ...l, segmento: label }));
    setStep("necessidade");
    setTimeout(() => {
      bot(
        label === "Outro segmento"
          ? "Sem problema. Veja as prévias que já temos — a sua será montada com a identidade da sua empresa."
          : `Ótimo. Já temos uma prévia demonstrativa de ${label.toLowerCase()} para você ver como ficaria.`,
        { href: seg?.previa ?? "/previas", label: "Ver a prévia" },
      );
      setTimeout(() => bot("E o que a sua empresa precisa hoje?"), 350);
    }, 300);
  }

  function chooseNecessidade(label: string) {
    user(label);
    setLead((l) => ({ ...l, necessidade: label }));
    setStep("logoDominio");
    setTimeout(() => bot("Você já tem logo e domínio da empresa?"), 300);
  }

  function chooseLogoDominio(label: string) {
    user(label);
    setLead((l) => ({ ...l, logoDominio: label }));
    setStep("nome");
    setTimeout(
      () =>
        bot(
          label === "Ainda não tenho"
            ? "Sem problema, orientamos você nessa parte também. Para montar o seu pedido, qual é o seu nome?"
            : "Ótimo, isso agiliza o começo. Para montar o seu pedido, qual é o seu nome?",
        ),
      300,
    );
  }

  function chooseInvestimento(label: string) {
    user(label);
    const final = { ...lead, investimento: label };
    setLead(final);
    setStep("fim");
    // Salva o lead na área administrativa; se o servidor ainda não estiver
    // configurado, o envio pelo WhatsApp continua funcionando normalmente.
    fetch("/api/leads", {
      method: "POST",
      headers: { "content-type": "application/json" },
      body: JSON.stringify(final),
    }).catch(() => {});
    trackMetaEvent("Lead", { content_name: "chatbot" });
    setTimeout(
      () =>
        bot(
          `Pronto, ${final.nome.split(" ")[0]}! Seu pedido já foi registrado aqui na CH Estudio. Toque no botão abaixo para enviar pelo WhatsApp e a gente continua por lá com a prévia do seu site — respondemos no próximo horário comercial.`,
        ),
      300,
    );
  }

  function answerFaq(text: string): boolean {
    const lower = text.toLowerCase();
    const hit = FAQ.find((f) => f.keys.some((k) => lower.includes(k)));
    if (!hit) return false;
    setTimeout(() => bot(hit.answer), 300);
    return true;
  }

  function submit(e: React.FormEvent) {
    e.preventDefault();
    const text = input.trim();
    if (!text) return;
    setInput("");
    user(text);

    if (step === "nome") {
      if (answerFaq(text)) return;
      setLead((l) => ({ ...l, nome: text }));
      setStep("whatsapp");
      setTimeout(
        () =>
          bot(
            `Prazer, ${text.split(" ")[0]}. Qual é o seu WhatsApp com DDD? É por ele que enviaremos a prévia. Seus dados serão usados apenas para o retorno do contato pela CH Estudio, sem compartilhamento com terceiros.`,
          ),
        300,
      );
      return;
    }
    if (step === "whatsapp") {
      if (!validWhatsApp(text)) {
        setTimeout(() => bot("Esse número não parece completo. Envie com DDD, por exemplo (51) 99999-9999."), 300);
        return;
      }
      setLead((l) => ({ ...l, whatsapp: text }));
      setStep("investimento");
      setTimeout(() => bot("Última pergunta: quanto você pretende investir no site?"), 300);
      return;
    }
    if (answerFaq(text)) return;
    setTimeout(
      () =>
        bot(
          "Essa pergunta é melhor respondida diretamente pela nossa equipe. Toque no botão de WhatsApp abaixo, ou continue respondendo às perguntas rápidas para deixar o seu pedido pronto.",
        ),
      300,
    );
  }

  const summary = encodeURIComponent(
    `Olá! Sou ${lead.nome}. Vim pelo site da CH Estudio.\nSegmento: ${lead.segmento}\nPreciso: ${lead.necessidade}\nLogo e domínio: ${lead.logoDominio}\nInvestimento previsto: ${lead.investimento}\nMeu WhatsApp: ${lead.whatsapp}\nQuero ver uma prévia do meu site.`,
  );
  const waUrl = `https://wa.me/${STUDIO_CONTACT.whatsappDigits}?text=${summary}`;

  const chips: { label: string; onClick: () => void }[] =
    step === "segmento"
      ? [
          ...SEGMENTOS.map((s) => ({ label: s.label, onClick: () => chooseSegmento(s.label) })),
          { label: "Ver preços", onClick: () => { user("Ver preços"); answerFaq("preço"); } },
        ]
      : step === "necessidade"
        ? NECESSIDADES.map((n) => ({ label: n, onClick: () => chooseNecessidade(n) }))
        : step === "logoDominio"
          ? LOGO_DOMINIO.map((n) => ({ label: n, onClick: () => chooseLogoDominio(n) }))
        : step === "investimento"
          ? INVESTIMENTOS.map((i) => ({ label: i, onClick: () => chooseInvestimento(i) }))
          : [];

  return (
    <>
      {open && (
        <section
          role="dialog"
          aria-label="Assistente virtual da CH Estudio"
          className="fixed right-4 bottom-24 z-50 flex max-h-[min(70dvh,560px)] w-[min(92vw,380px)] flex-col overflow-hidden rounded-2xl border border-border bg-card shadow-2xl sm:right-5"
        >
          <header className="flex items-center gap-3 bg-primary px-4 py-3">
            <img src="/ch-logo.svg" alt="" className="h-8 w-8 rounded-full bg-background/90 p-1" />
            <div className="min-w-0 flex-1">
              <p className="truncate text-sm font-bold text-primary-foreground">CH Estudio</p>
              <p className="text-xs text-primary-foreground/80">Assistente virtual · responde na hora</p>
            </div>
            <button
              type="button"
              onClick={() => setOpen(false)}
              aria-label="Fechar conversa"
              className="rounded-full p-1.5 text-primary-foreground transition hover:bg-background/20 focus-visible:ring-2 focus-visible:ring-ring focus-visible:outline-hidden"
            >
              <X className="h-5 w-5" />
            </button>
          </header>

          <div ref={scrollRef} className="min-h-0 flex-1 space-y-2.5 overflow-y-auto px-3.5 py-3.5">
            {msgs.map((m, i) => (
              <div key={i} className={m.from === "user" ? "flex justify-end" : "flex justify-start"}>
                <div
                  className={
                    m.from === "user"
                      ? "max-w-[85%] rounded-2xl rounded-br-md bg-primary px-3.5 py-2.5 text-sm text-primary-foreground"
                      : "max-w-[85%] rounded-2xl rounded-bl-md bg-muted px-3.5 py-2.5 text-sm text-foreground"
                  }
                >
                  <p className="whitespace-pre-line">{m.text}</p>
                  {m.link && (
                    <a
                      href={m.link.href}
                      className="mt-2 inline-block rounded-full bg-background px-3 py-1.5 text-xs font-semibold text-primary underline-offset-2 hover:underline"
                    >
                      {m.link.label} →
                    </a>
                  )}
                </div>
              </div>
            ))}

            {chips.length > 0 && (
              <div className="flex flex-wrap gap-1.5 pt-1">
                {chips.map((c) => (
                  <button
                    key={c.label}
                    type="button"
                    onClick={c.onClick}
                    className="rounded-full border border-primary/50 px-3 py-1.5 text-xs font-semibold text-primary transition hover:bg-primary hover:text-primary-foreground focus-visible:ring-2 focus-visible:ring-ring focus-visible:outline-hidden"
                  >
                    {c.label}
                  </button>
                ))}
              </div>
            )}

            {step === "fim" && (
              <a
                href={waUrl}
                target="_blank"
                rel="noreferrer"
                className="mt-1 flex items-center justify-center gap-2 rounded-full bg-whatsapp px-4 py-3 text-sm font-bold text-whatsapp-foreground transition hover:bg-whatsapp-hover"
              >
                <WhatsAppIcon className="h-5 w-5" /> Enviar pedido no WhatsApp
              </a>
            )}
          </div>

          <form onSubmit={submit} className="flex items-center gap-2 border-t border-border px-3 py-2.5">
            <input
              ref={inputRef}
              value={input}
              onChange={(e) => setInput(e.target.value)}
              placeholder={step === "nome" ? "Seu nome…" : step === "whatsapp" ? "(51) 99999-9999" : "Digite sua dúvida…"}
              aria-label="Sua mensagem"
              className="min-w-0 flex-1 rounded-full bg-muted px-3.5 py-2.5 text-sm text-foreground outline-hidden placeholder:text-muted-foreground focus-visible:ring-2 focus-visible:ring-ring"
            />
            <button
              type="submit"
              aria-label="Enviar mensagem"
              className="shrink-0 rounded-full bg-primary p-2.5 text-primary-foreground transition hover:opacity-90 focus-visible:ring-2 focus-visible:ring-ring focus-visible:outline-hidden"
            >
              <Send className="h-4 w-4" />
            </button>
          </form>
          <a
            href={STUDIO_CONTACT.whatsappUrl}
            target="_blank"
            rel="noreferrer"
            className="flex items-center justify-center gap-1.5 border-t border-border py-2 text-xs font-semibold text-muted-foreground transition hover:text-foreground"
          >
            <WhatsAppIcon className="h-3.5 w-3.5" /> Prefere falar diretamente? Chame no WhatsApp
          </a>
        </section>
      )}

      <button
        type="button"
        onClick={() => setOpen((o) => !o)}
        aria-expanded={open}
        aria-label={open ? "Fechar assistente virtual" : "Abrir assistente virtual da CH Estudio"}
        className="fixed right-5 bottom-5 z-50 inline-flex items-center gap-2.5 rounded-full bg-primary px-4 py-3 text-sm font-semibold text-primary-foreground shadow-2xl transition-transform hover:scale-105 focus-visible:ring-2 focus-visible:ring-ring focus-visible:outline-hidden"
      >
        {open ? <X className="h-5 w-5" /> : <MessageCircle className="h-5 w-5" />}
        <span className="hidden sm:inline">{open ? "Fechar" : "Peça uma prévia"}</span>
      </button>
    </>
  );
}
