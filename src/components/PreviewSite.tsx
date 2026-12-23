import { useMemo, useState, type CSSProperties } from "react";
import { Link } from "@tanstack/react-router";
import {
  ArrowLeft,
  CalendarCheck,
  Check,
  Clock,
  Copy,
  MapPin,
  MessageCircle,
  Minus,
  Plus,
  ShoppingBag,
  Sparkles,
  Star,
} from "lucide-react";

export interface PreviewService {
  name: string;
  description: string;
  price: number;
  unit?: string;
  prices?: number[];
}

export interface PreviewConfig {
  businessName: string;
  segmentLabel: string;
  headline: string;
  subheadline: string;
  imageUrl: string;
  imageAlt: string;
  accent: string;
  accentDark: string;
  soft: string;
  background: string;
  ink: string;
  servicesTitle: string;
  services: PreviewService[];
  mode: "booking" | "order";
  bookingTitle: string;
  optionLabel?: string;
  options?: string[];
  extraFieldLabel?: string;
  clientFieldLabel?: string;
  steps: [string, string, string];
  aboutTitle: string;
  about: string;
  testimonials: { name: string; text: string }[];
  faqs: { question: string; answer: string }[];
  address: string;
  hours: string;
}

const DEMO_WHATSAPP = "5551999999999";
const STUDIO_WHATSAPP = "5551982533328";
const TIMES = ["09:00", "10:00", "11:00", "13:30", "14:30", "15:30", "16:30", "17:30", "18:30"];

function money(value: number) {
  return value.toLocaleString("pt-BR", { style: "currency", currency: "BRL" });
}

function nextDays() {
  const days: Date[] = [];
  const cursor = new Date();
  cursor.setHours(12, 0, 0, 0);
  while (days.length < 7) {
    if (cursor.getDay() !== 0) days.push(new Date(cursor));
    cursor.setDate(cursor.getDate() + 1);
  }
  return days;
}

function dayLabel(date: Date, index: number) {
  const weekday = date.toLocaleDateString("pt-BR", { weekday: "short" }).replace(".", "");
  const day = date.toLocaleDateString("pt-BR", { day: "2-digit", month: "2-digit" });
  return index === 0 ? `Hoje ${day}` : `${weekday} ${day}`;
}

function isOccupied(dayIndex: number, timeIndex: number, serviceIndex: number) {
  return (dayIndex * 3 + timeIndex * 5 + serviceIndex * 2) % 7 === 0;
}

export function PreviewSite({ config }: { config: PreviewConfig }) {
  const days = useMemo(nextDays, []);
  const [serviceIndex, setServiceIndex] = useState(0);
  const [optionIndex, setOptionIndex] = useState(0);
  const [dayIndex, setDayIndex] = useState(0);
  const [time, setTime] = useState<string | null>(null);
  const [clientName, setClientName] = useState("");
  const [extra, setExtra] = useState("");
  const [quantities, setQuantities] = useState<number[]>(() => config.services.map(() => 0));
  const [fulfillment, setFulfillment] = useState("Entrega");
  const [copied, setCopied] = useState(false);
  const [error, setError] = useState("");

  const service = config.services[serviceIndex];
  const bookingPrice = service.prices?.[optionIndex] ?? service.price;
  const orderItems = config.services
    .map((item, index) => ({ item, quantity: quantities[index] }))
    .filter(({ quantity }) => quantity > 0);
  const orderTotal = orderItems.reduce(
    (sum, { item, quantity }) => sum + item.price * quantity,
    0,
  );

  const message =
    config.mode === "booking"
      ? [
          `Olá, ${config.businessName}! Quero agendar:`,
          `• Serviço: ${service.name}`,
          config.options ? `• ${config.optionLabel}: ${config.options[optionIndex]}` : null,
          `• Dia: ${dayLabel(days[dayIndex], dayIndex)}`,
          time ? `• Horário: ${time}` : null,
          `• Valor estimado: ${money(bookingPrice)}${service.unit ? `/${service.unit}` : ""}`,
          clientName ? `• Nome: ${clientName}` : null,
          extra && config.extraFieldLabel ? `• ${config.extraFieldLabel}: ${extra}` : null,
        ]
          .filter(Boolean)
          .join("\n")
      : [
          `Olá, ${config.businessName}! Quero fazer um pedido (${fulfillment.toLowerCase()}):`,
          ...orderItems.map(
            ({ item, quantity }) =>
              `• ${quantity}x ${item.name} — ${money(item.price * quantity)}`,
          ),
          `Total estimado: ${money(orderTotal)}`,
          clientName ? `Nome: ${clientName}` : null,
          extra ? `Observações: ${extra}` : null,
        ]
          .filter(Boolean)
          .join("\n");

  function validate() {
    if (config.mode === "booking" && !time) {
      setError("Escolha um horário livre para continuar.");
      return false;
    }
    if (config.mode === "order" && orderItems.length === 0) {
      setError("Adicione pelo menos um item ao pedido.");
      return false;
    }
    if (!clientName.trim()) {
      setError("Informe seu nome para a empresa saber quem está chamando.");
      return false;
    }
    setError("");
    return true;
  }

  async function copyMessage() {
    if (!validate()) return;
    try {
      await navigator.clipboard.writeText(message);
    } catch {
      const textarea = document.createElement("textarea");
      textarea.value = message;
      document.body.appendChild(textarea);
      textarea.select();
      document.execCommand("copy");
      textarea.remove();
    }
    setCopied(true);
    window.setTimeout(() => setCopied(false), 2500);
  }

  const style = {
    "--pv-accent": config.accent,
    "--pv-accent-dark": config.accentDark,
    "--pv-soft": config.soft,
    "--pv-bg": config.background,
    "--pv-ink": config.ink,
  } as CSSProperties;

  return (
    <div style={style} className="bg-[var(--pv-bg)] text-[var(--pv-ink)]">
      <div className="mt-18 bg-neutral-950 text-white">
        <div className="studio-container flex flex-wrap items-center justify-between gap-3 py-3 text-sm">
          <p className="flex items-center gap-2">
            <Sparkles className="h-4 w-4 text-orange-400" aria-hidden="true" />
            <span>
              <strong>Prévia demonstrativa</strong> criada pela CH Estudio — negócio, preços e
              depoimentos são exemplos.
            </span>
          </p>
          <div className="flex flex-wrap gap-3">
            <Link to="/previas" className="inline-flex items-center gap-1 font-medium text-orange-300 hover:text-orange-200">
              <ArrowLeft className="h-4 w-4" aria-hidden="true" /> Todas as prévias
            </Link>
            <a
              href={`https://wa.me/${STUDIO_WHATSAPP}?text=${encodeURIComponent("Olá! Vi a prévia demonstrativa no site da CH Estudio e quero uma prévia para o meu negócio.")}`}
              target="_blank"
              rel="noopener noreferrer"
              className="font-medium text-orange-300 hover:text-orange-200"
            >
              Pedir uma prévia do meu negócio
            </a>
          </div>
        </div>
      </div>

      <section className="studio-container grid grid-cols-[minmax(0,1fr)] items-center gap-10 py-12 sm:py-16 lg:grid-cols-2">
        <div className="min-w-0">
          <p className="text-sm font-bold tracking-[0.18em] text-[var(--pv-accent-dark)] uppercase">
            {config.segmentLabel} · Porto Alegre
          </p>
          <h1 className="mt-4 text-[clamp(2.4rem,6vw,4.4rem)] leading-[1.02] font-black tracking-tight">
            {config.headline}
          </h1>
          <p className="mt-5 max-w-xl text-lg leading-relaxed opacity-75">{config.subheadline}</p>
          <div className="mt-8 flex flex-wrap gap-3">
            <a
              href="#agendar"
              className="inline-flex items-center gap-2 rounded-full bg-[var(--pv-accent)] px-6 py-3.5 font-bold text-white shadow-lg transition hover:brightness-95"
            >
              {config.mode === "booking" ? (
                <CalendarCheck className="h-5 w-5" aria-hidden="true" />
              ) : (
                <ShoppingBag className="h-5 w-5" aria-hidden="true" />
              )}
              {config.mode === "booking" ? "Agendar agora" : "Montar meu pedido"}
            </a>
            <a
              href="#servicos"
              className="inline-flex items-center rounded-full border-2 border-[var(--pv-ink)]/15 bg-white/70 px-6 py-3.5 font-bold"
            >
              {config.mode === "booking" ? "Ver serviços e preços" : "Ver cardápio"}
            </a>
          </div>
          <p className="mt-6 flex items-center gap-2 text-sm font-medium opacity-70">
            <MapPin className="h-4 w-4" aria-hidden="true" /> {config.address}
          </p>
        </div>
        <div className="relative min-w-0">
          <img
            src={config.imageUrl}
            alt={config.imageAlt}
            className="aspect-[4/3] w-full rounded-[2rem] object-cover shadow-2xl"
          />
          <div className="absolute -bottom-5 left-5 rounded-2xl bg-white px-5 py-4 shadow-xl">
            <p className="text-xs font-bold tracking-wide uppercase opacity-60">{config.businessName}</p>
            <p className="mt-1 flex items-center gap-1.5 font-bold">
              <Clock className="h-4 w-4 text-[var(--pv-accent-dark)]" aria-hidden="true" />
              {config.hours}
            </p>
          </div>
        </div>
      </section>

      <section id="servicos" className="bg-white/60 py-14 sm:py-20">
        <div className="studio-container">
          <p className="text-sm font-bold tracking-[0.18em] text-[var(--pv-accent-dark)] uppercase">
            {config.businessName}
          </p>
          <h2 className="mt-3 text-3xl font-black tracking-tight sm:text-4xl">{config.servicesTitle}</h2>
          <p className="mt-3 max-w-2xl opacity-70">
            Preços de exemplo para demonstrar como o site do seu negócio pode apresentar cada
            serviço com clareza.
          </p>
          <div className="mt-10 grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
            {config.services.map((item, index) => (
              <article key={item.name} className="flex min-w-0 flex-col rounded-3xl bg-white p-6 shadow-sm ring-1 ring-black/5">
                <h3 className="text-xl font-extrabold">{item.name}</h3>
                <p className="mt-2 flex-1 leading-relaxed opacity-70">{item.description}</p>
                <div className="mt-5 flex items-end justify-between gap-3">
                  <p className="text-2xl font-black text-[var(--pv-accent-dark)]">
                    {money(item.price)}
                    {item.unit ? <span className="text-sm font-bold opacity-60">/{item.unit}</span> : null}
                  </p>
                  <button
                    type="button"
                    onClick={() => {
                      if (config.mode === "booking") setServiceIndex(index);
                      else
                        setQuantities((current) =>
                          current.map((quantity, i) => (i === index ? quantity + 1 : quantity)),
                        );
                      document.getElementById("agendar")?.scrollIntoView({ behavior: "smooth" });
                    }}
                    className="rounded-full bg-[var(--pv-soft)] px-4 py-2 text-sm font-bold text-[var(--pv-accent-dark)]"
                  >
                    {config.mode === "booking" ? "Agendar" : "Adicionar"}
                  </button>
                </div>
              </article>
            ))}
          </div>
        </div>
      </section>

      <section className="studio-container py-14 sm:py-20">
        <h2 className="text-3xl font-black tracking-tight">Como funciona</h2>
        <div className="mt-8 grid gap-5 md:grid-cols-3">
          {config.steps.map((step, index) => (
            <div key={step} className="min-w-0 rounded-3xl bg-[var(--pv-soft)] p-6">
              <p className="text-4xl font-black text-[var(--pv-accent)]">{index + 1}</p>
              <p className="mt-3 text-lg font-bold">{step}</p>
            </div>
          ))}
        </div>
      </section>

      <section id="agendar" className="bg-[var(--pv-ink)] py-14 text-white sm:py-20">
        <div className="studio-container grid grid-cols-[minmax(0,1fr)] gap-10 lg:grid-cols-[0.85fr_1.15fr]">
          <div className="min-w-0">
            <p className="text-sm font-bold tracking-[0.18em] text-[var(--pv-accent)] uppercase">
              {config.mode === "booking" ? "Agendamento online" : "Pedido online"}
            </p>
            <h2 className="mt-3 text-3xl font-black tracking-tight sm:text-4xl">{config.bookingTitle}</h2>
            <p className="mt-4 leading-relaxed text-white/70">
              {config.mode === "booking"
                ? "Escolha o serviço, o dia e um horário livre. No final, a mensagem chega pronta no WhatsApp da empresa — sem cadastro e sem baixar aplicativo."
                : "Monte o pedido com quantidades e envie tudo pronto pelo WhatsApp — sem cadastro e sem baixar aplicativo."}
            </p>
            <div className="mt-8 rounded-3xl bg-white/10 p-6">
              <p className="text-sm font-bold tracking-wide text-white/60 uppercase">Resumo</p>
              {config.mode === "booking" ? (
                <>
                  <p className="mt-3 text-xl font-extrabold">{service.name}</p>
                  <p className="mt-1 text-white/70">
                    {config.options ? `${config.options[optionIndex]} · ` : ""}
                    {dayLabel(days[dayIndex], dayIndex)}
                    {time ? ` às ${time}` : " · escolha o horário"}
                  </p>
                  <p className="mt-4 text-3xl font-black">
                    {money(bookingPrice)}
                    {service.unit ? <span className="text-base text-white/60">/{service.unit}</span> : null}
                  </p>
                </>
              ) : (
                <>
                  {orderItems.length === 0 ? (
                    <p className="mt-3 text-white/70">Nenhum item ainda. Adicione do cardápio ao lado.</p>
                  ) : (
                    <ul className="mt-3 space-y-2">
                      {orderItems.map(({ item, quantity }) => (
                        <li key={item.name} className="flex justify-between gap-3">
                          <span>{quantity}x {item.name}</span>
                          <strong>{money(item.price * quantity)}</strong>
                        </li>
                      ))}
                    </ul>
                  )}
                  <p className="mt-4 text-3xl font-black">{money(orderTotal)}</p>
                </>
              )}
            </div>
          </div>

          <div className="min-w-0 rounded-[2rem] bg-white p-6 text-[var(--pv-ink)] shadow-2xl sm:p-8">
            {config.mode === "booking" ? (
              <>
                <label className="text-sm font-extrabold" htmlFor="preview-service">Serviço</label>
                <select
                  id="preview-service"
                  value={serviceIndex}
                  onChange={(event) => setServiceIndex(Number(event.target.value))}
                  className="mt-2 w-full min-w-0 rounded-2xl border border-black/10 bg-[var(--pv-bg)] px-4 py-3.5 font-medium"
                >
                  {config.services.map((item, index) => (
                    <option key={item.name} value={index}>{item.name} — {money(item.price)}</option>
                  ))}
                </select>

                {config.options ? (
                  <>
                    <p className="mt-6 text-sm font-extrabold">{config.optionLabel}</p>
                    <div className="mt-2 flex flex-wrap gap-2">
                      {config.options.map((option, index) => (
                        <button
                          key={option}
                          type="button"
                          onClick={() => setOptionIndex(index)}
                          className={`rounded-full px-4 py-2.5 text-sm font-bold ring-1 ring-black/10 ${index === optionIndex ? "bg-[var(--pv-accent)] text-white" : "bg-[var(--pv-bg)]"}`}
                        >
                          {option}
                        </button>
                      ))}
                    </div>
                  </>
                ) : null}

                <p className="mt-6 text-sm font-extrabold">Dia</p>
                <div className="mt-2 flex max-w-full min-w-0 gap-2 overflow-x-auto pb-1">
                  {days.map((day, index) => (
                    <button
                      key={day.toISOString()}
                      type="button"
                      onClick={() => { setDayIndex(index); setTime(null); }}
                      className={`shrink-0 rounded-2xl px-4 py-3 text-sm font-bold ring-1 ring-black/10 ${index === dayIndex ? "bg-[var(--pv-accent)] text-white" : "bg-[var(--pv-bg)]"}`}
                    >
                      {dayLabel(day, index)}
                    </button>
                  ))}
                </div>

                <p className="mt-6 text-sm font-extrabold">Horário</p>
                <div className="mt-2 grid grid-cols-3 gap-2 sm:grid-cols-5">
                  {TIMES.map((slot, index) => {
                    const occupied = isOccupied(dayIndex, index, serviceIndex);
                    return (
                      <button
                        key={slot}
                        type="button"
                        disabled={occupied}
                        onClick={() => setTime(slot)}
                        className={`rounded-2xl px-2 py-3 text-sm font-bold ring-1 ring-black/10 ${occupied ? "cursor-not-allowed bg-black/5 text-black/30 line-through" : time === slot ? "bg-[var(--pv-accent)] text-white" : "bg-[var(--pv-bg)]"}`}
                      >
                        {slot}
                      </button>
                    );
                  })}
                </div>
                <p className="mt-2 text-xs opacity-60">Horários riscados estão ocupados nesta demonstração.</p>
              </>
            ) : (
              <>
                <p className="text-sm font-extrabold">Seu pedido</p>
                <div className="mt-3 space-y-3">
                  {config.services.map((item, index) => (
                    <div key={item.name} className="flex items-center justify-between gap-3 rounded-2xl bg-[var(--pv-bg)] px-4 py-3">
                      <div>
                        <p className="font-bold">{item.name}</p>
                        <p className="text-sm opacity-60">{money(item.price)}</p>
                      </div>
                      <div className="flex items-center gap-2">
                        <button
                          type="button"
                          aria-label={`Diminuir ${item.name}`}
                          onClick={() => setQuantities((current) => current.map((q, i) => i === index ? Math.max(0, q - 1) : q))}
                          className="flex h-9 w-9 items-center justify-center rounded-full bg-white ring-1 ring-black/10"
                        >
                          <Minus className="h-4 w-4" aria-hidden="true" />
                        </button>
                        <strong className="w-6 text-center">{quantities[index]}</strong>
                        <button
                          type="button"
                          aria-label={`Adicionar ${item.name}`}
                          onClick={() => setQuantities((current) => current.map((q, i) => i === index ? q + 1 : q))}
                          className="flex h-9 w-9 items-center justify-center rounded-full bg-[var(--pv-accent)] text-white"
                        >
                          <Plus className="h-4 w-4" aria-hidden="true" />
                        </button>
                      </div>
                    </div>
                  ))}
                </div>
                <p className="mt-6 text-sm font-extrabold">Como você quer receber?</p>
                <div className="mt-2 flex gap-2">
                  {["Entrega", "Retirada no balcão"].map((option) => (
                    <button
                      key={option}
                      type="button"
                      onClick={() => setFulfillment(option)}
                      className={`rounded-full px-4 py-2.5 text-sm font-bold ring-1 ring-black/10 ${fulfillment === option ? "bg-[var(--pv-accent)] text-white" : "bg-[var(--pv-bg)]"}`}
                    >
                      {option}
                    </button>
                  ))}
                </div>
              </>
            )}

            <div className="mt-6 grid grid-cols-[minmax(0,1fr)] gap-4 sm:grid-cols-2">
              <div>
                <label className="text-sm font-extrabold" htmlFor="preview-client">
                  {config.clientFieldLabel ?? "Seu nome"}
                </label>
                <input
                  id="preview-client"
                  value={clientName}
                  onChange={(event) => setClientName(event.target.value)}
                  placeholder="Ex.: Maria Silva"
                  className="mt-2 w-full min-w-0 rounded-2xl border border-black/10 bg-[var(--pv-bg)] px-4 py-3.5"
                />
              </div>
              {config.extraFieldLabel ? (
                <div>
                  <label className="text-sm font-extrabold" htmlFor="preview-extra">{config.extraFieldLabel}</label>
                  <input
                    id="preview-extra"
                    value={extra}
                    onChange={(event) => setExtra(event.target.value)}
                    className="mt-2 w-full min-w-0 rounded-2xl border border-black/10 bg-[var(--pv-bg)] px-4 py-3.5"
                  />
                </div>
              ) : null}
            </div>

            {error ? <p className="mt-4 rounded-2xl bg-red-50 px-4 py-3 text-sm font-bold text-red-700">{error}</p> : null}

            <div className="mt-6 flex flex-col gap-3 sm:flex-row">
              <a
                href={`https://wa.me/${DEMO_WHATSAPP}?text=${encodeURIComponent(message)}`}
                target="_blank"
                rel="noopener noreferrer"
                onClick={(event) => { if (!validate()) event.preventDefault(); }}
                className="inline-flex flex-1 items-center justify-center gap-2 rounded-full bg-[#1faa55] px-6 py-4 font-extrabold text-white shadow-lg transition hover:brightness-95"
              >
                <MessageCircle className="h-5 w-5" aria-hidden="true" />
                {config.mode === "booking" ? "Confirmar pelo WhatsApp" : "Enviar pedido pelo WhatsApp"}
              </a>
              <button
                type="button"
                onClick={copyMessage}
                className="inline-flex items-center justify-center gap-2 rounded-full bg-[var(--pv-soft)] px-6 py-4 font-extrabold text-[var(--pv-accent-dark)]"
              >
                {copied ? <Check className="h-5 w-5" aria-hidden="true" /> : <Copy className="h-5 w-5" aria-hidden="true" />}
                {copied ? "Mensagem copiada!" : "Copiar mensagem"}
              </button>
            </div>
            <p className="mt-3 text-center text-xs opacity-60">
              Nesta prévia, o WhatsApp é demonstrativo (51 99999-9999). No site real, vai direto
              para o número da empresa.
            </p>
          </div>
        </div>
      </section>

      <section className="studio-container grid grid-cols-[minmax(0,1fr)] gap-10 py-14 sm:py-20 lg:grid-cols-2">
        <div>
          <h2 className="text-3xl font-black tracking-tight">{config.aboutTitle}</h2>
          <p className="mt-4 text-lg leading-relaxed opacity-75">{config.about}</p>
          <div className="mt-8 space-y-3 rounded-3xl bg-white p-6 shadow-sm ring-1 ring-black/5">
            <p className="flex items-center gap-2 font-bold"><MapPin className="h-5 w-5 text-[var(--pv-accent-dark)]" aria-hidden="true" /> {config.address}</p>
            <p className="flex items-center gap-2 font-bold"><Clock className="h-5 w-5 text-[var(--pv-accent-dark)]" aria-hidden="true" /> {config.hours}</p>
            <p className="flex items-center gap-2 font-bold"><MessageCircle className="h-5 w-5 text-[var(--pv-accent-dark)]" aria-hidden="true" /> WhatsApp (51) 99999-9999 <span className="text-sm font-medium opacity-60">(demonstrativo)</span></p>
          </div>
        </div>
        <div>
          <h2 className="text-3xl font-black tracking-tight">Quem já conhece, recomenda</h2>
          <p className="mt-2 text-sm opacity-60">Depoimentos de exemplo, só para demonstrar a seção.</p>
          <div className="mt-6 space-y-4">
            {config.testimonials.map((testimonial) => (
              <blockquote key={testimonial.name} className="rounded-3xl bg-white p-6 shadow-sm ring-1 ring-black/5">
                <p className="flex gap-1 text-amber-500" aria-label="5 estrelas">
                  {Array.from({ length: 5 }).map((_, index) => (
                    <Star key={index} className="h-4 w-4 fill-current" aria-hidden="true" />
                  ))}
                </p>
                <p className="mt-3 leading-relaxed opacity-80">“{testimonial.text}”</p>
                <footer className="mt-3 font-extrabold">{testimonial.name}</footer>
              </blockquote>
            ))}
          </div>
        </div>
      </section>

      <section className="bg-white/60 py-14 sm:py-20">
        <div className="studio-container max-w-3xl">
          <h2 className="text-3xl font-black tracking-tight">Perguntas frequentes</h2>
          <div className="mt-8 space-y-3">
            {config.faqs.map((faq) => (
              <details key={faq.question} className="rounded-3xl bg-white p-6 shadow-sm ring-1 ring-black/5">
                <summary className="cursor-pointer font-extrabold">{faq.question}</summary>
                <p className="mt-3 leading-relaxed opacity-75">{faq.answer}</p>
              </details>
            ))}
          </div>
        </div>
      </section>

      <footer className="bg-neutral-950 py-10 text-white">
        <div className="studio-container flex flex-col items-start justify-between gap-6 sm:flex-row sm:items-center">
          <div>
            <p className="text-xl font-black">{config.businessName}</p>
            <p className="mt-1 text-sm text-white/60">
              Prévia demonstrativa criada pela CH Estudio. Negócio, preços e depoimentos são exemplos.
            </p>
          </div>
          <div className="flex flex-wrap gap-3">
            <Link to="/previas" className="rounded-full border border-white/25 px-5 py-3 text-sm font-bold hover:bg-white/10">
              Ver outras prévias
            </Link>
            <a
              href={`https://wa.me/${STUDIO_WHATSAPP}?text=${encodeURIComponent("Olá! Vi uma prévia demonstrativa no site da CH Estudio e quero uma prévia para o meu negócio.")}`}
              target="_blank"
              rel="noopener noreferrer"
              className="rounded-full bg-orange-500 px-5 py-3 text-sm font-extrabold text-white hover:bg-orange-400"
            >
              Quero uma prévia do meu negócio
            </a>
          </div>
        </div>
      </footer>
    </div>
  );
}
