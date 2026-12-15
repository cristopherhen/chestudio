import { useEffect, useRef, useState, type CSSProperties, type ReactNode } from "react";

/**
 * Efeitos de scroll próprios (IntersectionObserver + rAF, sem dependências):
 * - Reveal: sobe ~28px com fade ao entrar na tela, uma única vez.
 * - Parallax: imagem interna move mais devagar que a moldura.
 * Ambos respeitam prefers-reduced-motion e mantêm o conteúdo visível
 * se o observer não existir ou o JS falhar (estado inicial é visível;
 * o estado oculto só é aplicado depois da montagem no cliente).
 */

function prefersReducedMotion() {
  return (
    typeof window !== "undefined" &&
    typeof window.matchMedia === "function" &&
    window.matchMedia("(prefers-reduced-motion: reduce)").matches
  );
}

interface RevealProps {
  children: ReactNode;
  className?: string;
  /** Atraso em ms para stagger entre irmãos. */
  delay?: number;
}

export function Reveal({ children, className, delay = 0 }: RevealProps) {
  const ref = useRef<HTMLDivElement>(null);
  const [armed, setArmed] = useState(false);
  const [visible, setVisible] = useState(false);

  useEffect(() => {
    const el = ref.current;
    if (!el || prefersReducedMotion() || typeof IntersectionObserver === "undefined") {
      setVisible(true);
      return;
    }
    // Só esconde depois de montar: sem JS/observer, o conteúdo fica visível.
    setArmed(true);
    const observer = new IntersectionObserver(
      (entries) => {
        for (const entry of entries) {
          if (entry.isIntersecting) {
            setVisible(true);
            observer.disconnect();
          }
        }
      },
      { threshold: 0.12, rootMargin: "0px 0px -8% 0px" },
    );
    observer.observe(el);
    // Rede de segurança: nunca deixa conteúdo preso invisível.
    const fallback = window.setTimeout(() => setVisible(true), 4000);
    return () => {
      observer.disconnect();
      window.clearTimeout(fallback);
    };
  }, []);

  const style: CSSProperties | undefined =
    armed && delay > 0 ? { transitionDelay: `${delay}ms` } : undefined;

  return (
    <div
      ref={ref}
      style={style}
      className={`${armed ? "reveal" : ""} ${visible ? "reveal-visible" : ""} ${className ?? ""}`}
    >
      {children}
    </div>
  );
}

interface ParallaxProps {
  src: string;
  alt: string;
  className?: string;
}

/** Moldura com imagem interna em parallax leve (~0.75x da rolagem). */
export function ParallaxImage({ src, alt, className }: ParallaxProps) {
  const frameRef = useRef<HTMLDivElement>(null);
  const imgRef = useRef<HTMLImageElement>(null);

  useEffect(() => {
    const frame = frameRef.current;
    const img = imgRef.current;
    if (!frame || !img || prefersReducedMotion()) return;

    let raf = 0;
    let ticking = false;

    function update() {
      ticking = false;
      if (!frame || !img) return;
      const rect = frame.getBoundingClientRect();
      const viewport = window.innerHeight || 1;
      if (rect.bottom < 0 || rect.top > viewport) return;
      // 0 quando a moldura entra por baixo, 1 quando sai por cima.
      const progress = (viewport - rect.top) / (viewport + rect.height);
      const shift = (progress - 0.5) * -56; // amplitude total de 56px
      img.style.transform = `translateY(${shift.toFixed(1)}px) scale(1.18)`;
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
    <div ref={frameRef} className={`relative overflow-hidden ${className ?? ""}`}>
      <img
        ref={imgRef}
        src={src}
        alt={alt}
        className="absolute inset-0 h-full w-full scale-[1.18] object-cover will-change-transform"
      />
    </div>
  );
}
