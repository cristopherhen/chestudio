import { useEffect, useRef, useState } from "react";
import { BrandLogo } from "@/components/BrandLogo";

/**
 * Tela de abertura curta da CH Estudio: logo CH em laranja queimado sobre
 * fundo escuro, com barra de progresso. Some sozinha em ~1,65s e pode ser
 * pulada com toque, clique, Enter, Espaço ou Esc.
 */
export function IntroScreen({ onDone }: { onDone?: () => void }) {
  const [visible, setVisible] = useState(true);
  const [leaving, setLeaving] = useState(false);
  const rootRef = useRef<HTMLDivElement>(null);
  const dismissedRef = useRef(false);

  useEffect(() => {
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
      <BrandLogo layout="mark" size="lg" className="[&>svg]:h-28 [&>svg]:w-auto" />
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
