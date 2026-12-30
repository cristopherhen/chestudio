import { useCallback, useEffect, useRef, useState } from "react";

/**
 * Mockup 3D do hero: a cena do notebook na mesa (imagem do estúdio)
 * reestilizada, com o site das telas trocável por segmento de prévia.
 * Inclinação suave automática + arrasto horizontal, sem travar a
 * rolagem vertical no celular (touch-action: pan-y).
 */

const SEGMENTS = [
  {
    id: "barbearia",
    label: "Barbearia",
    src: "/hero-mockup-barbearia.webp",
    alt: "Notebook e celular em mesa de madeira à noite, com café e luminária laranja, mostrando o site demonstrativo da barbearia Navalha&Brasa",
  },
  {
    id: "petshop",
    label: "Petshop",
    src: "/hero-mockup-petshop.webp",
    alt: "Notebook e celular em mesa de madeira à noite, com café e luminária laranja, mostrando o site demonstrativo do pet shop AuAu Feliz",
  },
  {
    id: "estetica",
    label: "Estética",
    src: "/hero-mockup-estetica.webp",
    alt: "Notebook e celular em mesa de madeira à noite, com café e luminária laranja, mostrando o site demonstrativo do Studio Lume, de estética",
  },
  {
    id: "oficina",
    label: "Oficina",
    src: "/hero-mockup-oficina.webp",
    alt: "Notebook e celular em mesa de madeira à noite, com café e luminária laranja, mostrando o site demonstrativo da oficina Torque & Brilho",
  },
  {
    id: "lancheria",
    label: "Lancheria",
    src: "/hero-mockup-lancheria.webp",
    alt: "Notebook e celular em mesa de madeira à noite, com café e luminária laranja, mostrando o site demonstrativo da lancheria Sabor da Esquina",
  },
] as const;

type SegmentId = (typeof SEGMENTS)[number]["id"];

const MAX_TILT_Y = 10;
const MAX_TILT_X = 6;

export function HeroMockup() {
  const [active, setActive] = useState<SegmentId>("barbearia");
  const [loaded, setLoaded] = useState<ReadonlySet<SegmentId>>(
    () => new Set<SegmentId>(["barbearia"]),
  );
  const [tilt, setTilt] = useState({ x: 0, y: 0 });
  const dragRef = useRef<{ startX: number; startY: number; baseY: number; baseX: number; captured: boolean } | null>(null);
  const interactingRef = useRef(false);
  const reducedMotionRef = useRef(false);

  // Pré-carrega as outras variações só quando a página está ociosa,
  // para não pesar o carregamento inicial.
  useEffect(() => {
    const preload = () => {
      for (const segment of SEGMENTS) {
        const img = new Image();
        img.onload = () =>
          setLoaded((prev) => (prev.has(segment.id) ? prev : new Set(prev).add(segment.id)));
        img.src = segment.src;
      }
    };
    const idle = window as Window & {
      requestIdleCallback?: (cb: () => void, opts?: { timeout: number }) => number;
      cancelIdleCallback?: (id: number) => void;
    };
    if (idle.requestIdleCallback) {
      const id = idle.requestIdleCallback(preload, { timeout: 4000 });
      return () => idle.cancelIdleCallback?.(id);
    }
    const timer = window.setTimeout(preload, 2500);
    return () => window.clearTimeout(timer);
  }, []);

  // Inclinação automática lenta (desligada com prefers-reduced-motion
  // ou enquanto a pessoa arrasta).
  useEffect(() => {
    const media = window.matchMedia("(prefers-reduced-motion: reduce)");
    reducedMotionRef.current = media.matches;
    if (media.matches) return;
    let raf = 0;
    const start = performance.now();
    const tick = (now: number) => {
      if (!interactingRef.current) {
        const t = (now - start) / 1000;
        setTilt({
          y: Math.sin(t * 0.45) * 5,
          x: Math.cos(t * 0.35) * 2.5,
        });
      }
      raf = requestAnimationFrame(tick);
    };
    raf = requestAnimationFrame(tick);
    return () => cancelAnimationFrame(raf);
  }, []);

  const select = useCallback(
    (id: SegmentId) => {
      if (loaded.has(id)) {
        setActive(id);
        return;
      }
      const segment = SEGMENTS.find((s) => s.id === id);
      if (!segment) return;
      const img = new Image();
      img.onload = () => {
        setLoaded((prev) => new Set(prev).add(id));
        setActive(id);
      };
      img.src = segment.src;
    },
    [loaded],
  );

  const onPointerDown = (event: React.PointerEvent<HTMLDivElement>) => {
    dragRef.current = {
      startX: event.clientX,
      startY: event.clientY,
      baseY: tilt.y,
      baseX: tilt.x,
      captured: event.pointerType === "mouse",
    };
    if (event.pointerType === "mouse") {
      interactingRef.current = true;
      event.currentTarget.setPointerCapture(event.pointerId);
    }
  };

  const onPointerMove = (event: React.PointerEvent<HTMLDivElement>) => {
    const drag = dragRef.current;
    if (!drag) return;
    const dx = event.clientX - drag.startX;
    const dy = event.clientY - drag.startY;
    if (!drag.captured) {
      // No toque, só assume o gesto se ele for horizontal dominante;
      // gesto vertical continua sendo rolagem da página.
      if (Math.abs(dx) < 8 || Math.abs(dx) <= Math.abs(dy)) return;
      drag.captured = true;
      interactingRef.current = true;
      event.currentTarget.setPointerCapture(event.pointerId);
    }
    setTilt({
      y: Math.max(-MAX_TILT_Y, Math.min(MAX_TILT_Y, drag.baseY + dx * 0.06)),
      x: Math.max(-MAX_TILT_X, Math.min(MAX_TILT_X, drag.baseX - dy * 0.04)),
    });
  };

  const endDrag = () => {
    dragRef.current = null;
    interactingRef.current = false;
  };

  return (
    <figure className="relative mx-auto w-full max-w-md lg:sticky lg:top-28">
      <div
        aria-hidden="true"
        className="absolute -inset-6 rounded-[2rem] opacity-70 blur-3xl"
        style={{
          background:
            "radial-gradient(closest-side, rgba(255,77,28,0.32), rgba(255,77,28,0) 100%)",
        }}
      />
      <div style={{ perspective: "1100px" }} className="relative">
        <div
          role="img"
          aria-label={SEGMENTS.find((s) => s.id === active)?.alt}
          className="relative aspect-[6/5] w-full touch-pan-y overflow-hidden rounded-2xl border border-primary/30 shadow-brand select-none"
          style={{
            transform: `rotateY(${tilt.y}deg) rotateX(${tilt.x}deg)`,
            transformStyle: "preserve-3d",
            transition: interactingRef.current ? "none" : "transform 120ms linear",
            cursor: "grab",
          }}
          onPointerDown={onPointerDown}
          onPointerMove={onPointerMove}
          onPointerUp={endDrag}
          onPointerCancel={endDrag}
        >
          {SEGMENTS.filter((segment) => loaded.has(segment.id)).map((segment) => (
            <img
              key={segment.id}
              src={segment.src}
              alt=""
              aria-hidden="true"
              width={1280}
              height={1056}
              draggable={false}
              loading={segment.id === "barbearia" ? "eager" : "lazy"}
              className="absolute inset-0 h-full w-full object-cover transition-opacity duration-500"
              style={{ opacity: segment.id === active ? 1 : 0 }}
            />
          ))}
        </div>
      </div>

      <figcaption className="relative mt-4">
        <div
          className="flex flex-wrap items-center justify-center gap-2"
          role="group"
          aria-label="Trocar o site demonstrativo exibido no mockup"
        >
          {SEGMENTS.map((segment) => (
            <button
              key={segment.id}
              type="button"
              aria-pressed={segment.id === active}
              onClick={() => select(segment.id)}
              className={
                segment.id === active
                  ? "rounded-full border border-primary bg-primary px-3.5 py-1.5 text-xs font-bold text-primary-foreground transition-colors"
                  : "rounded-full border border-border bg-card px-3.5 py-1.5 text-xs font-semibold text-muted-foreground transition-colors hover:border-primary/60 hover:text-foreground"
              }
            >
              {segment.label}
            </button>
          ))}
        </div>
        <p className="studio-mono mt-3 text-center text-muted-foreground">
          Prévias demonstrativas · arraste pra girar
        </p>
      </figcaption>
    </figure>
  );
}
