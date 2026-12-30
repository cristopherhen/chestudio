import { useEffect, useRef, useState } from "react";
import { BrandLogo } from "@/components/BrandLogo";

const INTRO_SEEN_KEY = "ch-estudio-intro-vista";

/**
 * Tela de abertura curta da CH Estudio: logo CH em laranja queimado sobre
 * fundo escuro, com barra de progresso. Some sozinha em ~1,65s e pode ser
 * pulada com toque, clique, Enter, Espaço ou Esc. Aparece só na primeira
 * visita da sessão — voltar à home não mostra de novo.
 */
export function IntroScreen({ onDone }: { onDone?: () => void }) {
  const [visible, setVisible] = useState(true);
  const [leaving, setLeaving] = useState(false);
  const rootRef = useRef<HTMLDivElement>(null);
  const dismissedRef = useRef(false);

  useEffect(() => {
    let alreadySeen = false;
    try {
      alreadySeen = window.sessionStorage.getItem(INTRO_SEEN_KEY) === "1";
      if (!alreadySeen) window.sessionStorage.setItem(INTRO_SEEN_KEY, "1");
    } catch {
      // Sem acesso ao sessionStorage, mostra a abertura normalmente.
    }
    if (alreadySeen) {
      dismissedRef.current = true;
      setVisible(false);
      onDone?.();
      return;
    }

    document.body.style.overflow = "hidden";
    rootRef.current?.focus({ preventScroll: true });

    const reduceMotion = window.matchMedia?.("(prefers-reduced-motion: reduce)").matches ?? false;
    const timer = window.setTimeout(() => dismiss(), reduceMotion ? 120 : 1650);
    return () => {
      window.clearTimeout(timer);
      document.body.style.overflow = "";
    };
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

  function dismiss() {
    if (dismissedRef.current) return;
    dismissedRef.current = true;
    document.body.style.overflow = "";
    onDone?.();
    setLeaving(true);
    window.setTimeout(() => setVisible(false), 520);
  }

  function onKeyDown(event: React.KeyboardEvent<HTMLDivElement>) {
    if (event.key === "Tab") {
      event.preventDefault();
      rootRef.current?.focus({ preventScroll: true });
      return;
    }
    if (event.key === "Enter" || event.key === " " || event.key === "Escape") {
      event.preventDefault();
      dismiss();
    }
  }

  if (!visible) return null;

  return (
    <div
      ref={rootRef}
      role="dialog"
      aria-modal="true"
      aria-label="Tela de abertura da CH Estudio — toque para entrar no site"
      tabIndex={-1}
      onClick={dismiss}
      onKeyDown={onKeyDown}
      className={`fixed inset-0 z-[200] flex cursor-pointer flex-col items-center justify-center bg-background transition-opacity duration-500 focus:outline-none ${
        leaving ? "pointer-events-none opacity-0" : "opacity-100"
      }`}
    >
      <div className="relative" aria-hidden="true">
        {/* Linhas-guia de construção + traço da logo sendo desenhado */}
        <svg
          viewBox="-24 -24 172 152"
          className="animate-intro-guides absolute -inset-x-8 -inset-y-6 h-[calc(100%+3rem)] w-[calc(100%+4rem)]"
          fill="none"
        >
          <g stroke="currentColor" strokeWidth="0.6" className="text-muted-foreground/50">
            <path d="M-24 20 H148" strokeDasharray="3 4" />
            <path d="M-24 59 H148" strokeDasharray="3 4" />
            <path d="M-24 89 H148" strokeDasharray="3 4" />
            <path d="M26 -24 V128" strokeDasharray="3 4" />
            <path d="M65 -24 V128" strokeDasharray="3 4" />
            <path d="M94 -24 V128" strokeDasharray="3 4" />
            <circle cx="26" cy="55" r="25" strokeDasharray="3 4" />
            <circle cx="26" cy="55" r="2" />
            <path d="M55 75 L111 10" strokeDasharray="3 4" />
          </g>
          <g
            stroke="currentColor"
            strokeWidth="1.6"
            strokeLinejoin="miter"
            className="animate-intro-draw text-primary"
          >
            <path d="M 51 35 A 25 25 0 1 0 55 75 L 97 25" />
            <path d="M 65 20 L 65 89" />
            <path d="M 65 59 L 94 59" />
            <path d="M 94 42 L 94 89" />
            <path d="M111 10 L78 18 L106 42 Z" />
          </g>
        </svg>
        <div className="animate-intro-logo-in">
          <BrandLogo layout="mark" size="lg" className="[&>svg]:h-28 [&>svg]:w-auto" />
        </div>
      </div>
      <p className="mt-6 font-display text-2xl font-black tracking-tight text-foreground">
        CH
        <span className="mx-1 inline-block h-2.5 w-2.5 bg-primary" aria-hidden="true" />
        ESTUDIO <span className="studio-mono text-muted-foreground">Web Studio</span>
      </p>
      <div
        aria-hidden="true"
        className="mt-8 h-0.5 w-[210px] max-w-[58vw] overflow-hidden bg-border"
      >
        <div className="animate-intro-load h-full w-0 bg-gradient-to-r from-[#E63600] via-primary to-[#FF9E64]" />
      </div>
      <span className="studio-mono mt-6 text-muted-foreground">Toque para pular</span>
    </div>
  );
}
