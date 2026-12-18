import { useEffect, useRef, useState } from "react";
import { Expand, X } from "lucide-react";

/**
 * Imagem de projeto clicável: abre a captura inteira em tela cheia,
 * sem o recorte do card.
 */
export function ProjectImage({
  src,
  fullSrc,
  alt,
  name,
}: {
  src: string;
  fullSrc?: string | undefined;
  alt: string;
  name: string;
}) {
  const [open, setOpen] = useState(false);
  const closeRef = useRef<HTMLButtonElement>(null);
  const triggerRef = useRef<HTMLButtonElement>(null);

  useEffect(() => {
    if (!open) return;
    const onKey = (event: KeyboardEvent) => {
      if (event.key === "Escape") setOpen(false);
    };
    document.addEventListener("keydown", onKey);
    document.body.style.overflow = "hidden";
    closeRef.current?.focus();
    return () => {
      document.removeEventListener("keydown", onKey);
      document.body.style.overflow = "";
      triggerRef.current?.focus();
    };
  }, [open]);

  return (
    <>
      <button
        ref={triggerRef}
        type="button"
        onClick={() => setOpen(true)}
        aria-label={`Ver imagem inteira do projeto ${name}`}
        className="group relative block w-full cursor-zoom-in focus-visible:ring-ring focus-visible:ring-2 focus-visible:outline-hidden"
      >
        <img src={src} alt={alt} className="aspect-16/10 w-full object-cover" />
        <span className="absolute right-3 bottom-3 inline-flex items-center gap-1.5 rounded-md bg-background/85 px-2.5 py-1.5 text-xs font-medium text-foreground opacity-90 backdrop-blur-sm transition-opacity group-hover:opacity-100">
          <Expand className="h-3.5 w-3.5 text-primary" aria-hidden="true" />
          Ver imagem inteira
        </span>
      </button>

      {open && (
        <div
          role="dialog"
          aria-modal="true"
          aria-label={`Imagem inteira do projeto ${name}`}
          className="fixed inset-0 z-[100] flex flex-col bg-background/95 backdrop-blur-md"
          onClick={() => setOpen(false)}
        >
          <div className="flex items-center justify-between gap-4 px-4 py-3 sm:px-6">
            <p className="font-display text-base font-bold tracking-tight text-foreground sm:text-lg">
              {name}
            </p>
            <button
              ref={closeRef}
              type="button"
              onClick={() => setOpen(false)}
              aria-label="Fechar imagem"
              className="inline-flex h-10 w-10 items-center justify-center rounded-md border border-border text-foreground"
            >
              <X className="h-5 w-5" />
            </button>
          </div>
          <div className="flex flex-1 items-center justify-center overflow-auto px-4 pb-6 sm:px-6">
            <img
              src={fullSrc ?? src}
              alt={alt}
              className="max-h-full w-auto max-w-full rounded-lg border border-border object-contain"
              onClick={(event) => event.stopPropagation()}
            />
          </div>
        </div>
      )}
    </>
  );
}
