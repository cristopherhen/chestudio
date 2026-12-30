import { useRef, useState } from "react";

const COMPARE_ROWS = [
  {
    title: "Estrutura",
    before: "A mesma de milhares de sites: o seu negócio se encaixa no molde.",
    afterBold: "Pensada para o seu negócio:",
    afterRest: "seções, ordem e destaques nascem do seu briefing.",
  },
  {
    title: "Textos",
    before: "“Bem-vindo ao nosso site” — frases que serviriam para qualquer empresa.",
    afterBold: "Escritos para o que você vende:",
    afterRest: "chamadas diretas, no tom da sua marca.",
  },
  {
    title: "Conversão",
    before: "Um botão “clique aqui” perdido no meio da página.",
    afterBold: "WhatsApp e agendamento em destaque",
    afterRest: "desde a primeira tela, onde o cliente decide.",
  },
];

/**
 * Comparador antes/depois no estilo da landing original: o mesmo negócio
 * fictício (barbearia) dos dois jeitos — template genérico vs. criado do zero.
 * As "capturas" são molduras em CSS, sem imagens.
 */
export function BeforeAfter() {
  const [position, setPosition] = useState(50);
  const boxRef = useRef<HTMLDivElement>(null);
  // No toque, o arrastar só "pega" o divisor depois de um movimento
  // horizontal dominante; movimento vertical fica para a rolagem da página
  // (touch-pan-y abaixo + pointercancel do navegador). Mouse pega na hora.
  const dragRef = useRef<{
    pointerId: number;
    startX: number;
    startY: number;
    active: boolean;
  } | null>(null);

  function setFromClientX(clientX: number) {
    const box = boxRef.current;
    if (!box) return;
    const rect = box.getBoundingClientRect();
    const value = ((clientX - rect.left) / rect.width) * 100;
    setPosition(Math.max(0, Math.min(100, value)));
  }

  return (
    <div>
      <div
        ref={boxRef}
        role="img"
        aria-label="Comparação deslizante entre um site de template genérico e um site criado do zero pela CH Estudio para a mesma barbearia fictícia"
        className="relative touch-pan-y overflow-hidden rounded-lg border border-border select-none"
        onPointerDown={(event) => {
          const active = event.pointerType === "mouse";
          dragRef.current = {
            pointerId: event.pointerId,
            startX: event.clientX,
            startY: event.clientY,
            active,
          };
          if (active) {
            event.currentTarget.setPointerCapture(event.pointerId);
            setFromClientX(event.clientX);
          }
        }}
        onPointerMove={(event) => {
          const drag = dragRef.current;
          if (!drag || drag.pointerId !== event.pointerId) return;
          if (!drag.active) {
            const dx = event.clientX - drag.startX;
            const dy = event.clientY - drag.startY;
            if (Math.abs(dy) > 8 && Math.abs(dy) >= Math.abs(dx)) {
              // Gesto vertical: é rolagem da página, solta o comparador.
              dragRef.current = null;
              return;
            }
            if (Math.abs(dx) <= 8 || Math.abs(dx) <= Math.abs(dy)) return;
            drag.active = true;
            event.currentTarget.setPointerCapture(event.pointerId);
          }
          setFromClientX(event.clientX);
        }}
        onPointerUp={() => {
          dragRef.current = null;
        }}
        onPointerCancel={() => {
          dragRef.current = null;
        }}
      >
        {/* Depois — CH Estudio (camada de baixo) */}
        <div className="bg-[#14100C] p-6 text-[#EDECE6] sm:p-10">
          <div className="flex flex-wrap items-center justify-between gap-3">
            <span className="font-display text-sm font-extrabold tracking-[0.18em] text-[#D9A441]">
              BARBEARIA CENTRAL
            </span>
            <span className="rounded-sm bg-[#D9A441] px-3 py-1.5 text-xs font-bold text-[#14100C]">
              Agendar horário
            </span>
          </div>
          <p className="mt-8 text-xs tracking-[0.18em] text-[#D9A441] uppercase">
            Barbearia &amp; estilo — no centro da cidade
          </p>
          <h3 className="mt-3 font-display text-3xl leading-tight font-black tracking-tight sm:text-5xl">
            Corte preciso.
            <br />
            Agenda cheia.
          </h3>
          <p className="mt-4 max-w-md text-sm leading-relaxed text-[#B8B6AE] sm:text-base">
            Escolha o seu barbeiro, marque online em menos de um minuto e chegue direto para a
            cadeira. Sem fila e sem espera.
          </p>
          <div className="mt-6 flex flex-wrap gap-3">
            <span className="rounded-sm bg-[#D9A441] px-4 py-2.5 text-sm font-bold text-[#14100C]">
              Agendar pelo WhatsApp
            </span>
            <span className="rounded-sm border border-[#D9A441]/60 px-4 py-2.5 text-sm font-semibold text-[#D9A441]">
              Ver serviços
            </span>
          </div>
          <div className="mt-6 flex flex-wrap gap-2">
            {["Degradê", "Barba desenhada", "Combo corte + barba", "Aberto até às 20h"].map(
              (chip) => (
                <span
                  key={chip}
                  className="rounded-full border border-[#3A352C] px-3 py-1 text-xs text-[#B8B6AE]"
                >
                  {chip}
                </span>
              ),
            )}
          </div>
        </div>

        {/* Antes — template (camada de cima, recortada) */}
        <div
          aria-hidden="true"
          className="absolute inset-0 bg-[#E8E6E1] p-6 text-[#4A4A44] sm:p-10"
          style={{ clipPath: `inset(0 ${100 - position}% 0 0)` }}
        >
          <div className="border-b border-[#C9C6BE] pb-2 text-xs tracking-wide">
            Barbearia Central — Página Inicial
          </div>
          <div className="mt-3 text-xs sm:text-sm">
            Início &nbsp;|&nbsp; Sobre Nós &nbsp;|&nbsp; Serviços &nbsp;|&nbsp; Galeria
            &nbsp;|&nbsp; Fale Conosco
          </div>
          <h3 className="mt-8 font-display text-2xl font-bold sm:text-4xl">
            Bem-vindo ao nosso site!
          </h3>
          <p className="mt-3 max-w-md text-sm leading-relaxed">
            Somos uma empresa especializada em oferecer serviços de qualidade para todos os nossos
            clientes. Navegue pelo nosso site e conheça melhor o nosso trabalho e a nossa equipe.
          </p>
          <span className="mt-5 inline-block rounded-sm bg-[#8A877E] px-4 py-2 text-sm font-semibold text-white">
            Clique aqui
          </span>
          <div className="mt-6 grid grid-cols-3 gap-2 text-center text-xs sm:text-sm">
            <div className="border border-[#C9C6BE] bg-[#F2F0EB] px-2 py-4">Serviço 1</div>
            <div className="border border-[#C9C6BE] bg-[#F2F0EB] px-2 py-4">Serviço 2</div>
            <div className="border border-[#C9C6BE] bg-[#F2F0EB] px-2 py-4">Serviço 3</div>
          </div>
          <p className="mt-6 text-[0.68rem] text-[#8A877E]">
            © Barbearia Central — Todos os direitos reservados · Feito com TemplateFree 2.0
          </p>
        </div>

        {/* Rótulos e alça */}
        <span className="absolute top-3 left-3 rounded-sm bg-black/70 px-2.5 py-1 text-[0.68rem] font-semibold tracking-[0.12em] text-white uppercase">
          Antes — template
        </span>
        <span className="absolute top-3 right-3 rounded-sm bg-primary px-2.5 py-1 text-[0.68rem] font-semibold tracking-[0.12em] text-primary-foreground uppercase">
          Depois — CH Estudio
        </span>
        <div
          aria-hidden="true"
          className="absolute inset-y-0 w-0.5 bg-primary"
          style={{ left: `${position}%` }}
        >
          <span className="absolute top-1/2 left-1/2 flex h-9 w-9 -translate-x-1/2 -translate-y-1/2 items-center justify-center rounded-full bg-primary text-sm font-bold text-primary-foreground shadow-lg">
            ‹ ›
          </span>
        </div>
      </div>

      <div className="mt-5 flex items-center gap-4">
        <span className="studio-mono hidden text-muted-foreground sm:block">← Template pronto</span>
        <input
          type="range"
          min={0}
          max={100}
          value={Math.round(position)}
          step={1}
          onChange={(event) => setPosition(Number(event.target.value))}
          aria-label="Comparar antes e depois: arraste para revelar o site criado pela CH Estudio"
          className="w-full accent-[var(--color-primary)]"
        />
        <span className="studio-mono hidden text-muted-foreground sm:block">Criado do zero →</span>
      </div>
      <p className="mt-3 text-xs text-muted-foreground">
        Exemplo ilustrativo — negócio fictício, criado para mostrar a diferença de abordagem.
      </p>

      {/* Tabela comparativa */}
      <div className="mt-12 border-t border-border">
        <div aria-hidden="true" className="hidden grid-cols-[1fr_1fr_1fr] gap-6 py-4 sm:grid">
          <span />
          <span className="studio-mono text-muted-foreground">Template pronto</span>
          <span className="studio-mono text-primary">Criado do zero — CH Estudio</span>
        </div>
        {COMPARE_ROWS.map((row) => (
          <div
            key={row.title}
            className="grid gap-3 border-t border-border py-6 sm:grid-cols-[1fr_1fr_1fr] sm:gap-6"
          >
            <h3 className="font-display text-lg font-bold text-foreground">{row.title}</h3>
            <p className="text-sm leading-relaxed text-muted-foreground">
              <span className="studio-mono mb-1 block text-muted-foreground sm:hidden">
                Template pronto
              </span>
              {row.before}
            </p>
            <p className="text-sm leading-relaxed text-foreground">
              <span className="studio-mono mb-1 block text-primary sm:hidden">Criado do zero</span>
              <b>{row.afterBold}</b> {row.afterRest}
            </p>
          </div>
        ))}
      </div>
    </div>
  );
}
