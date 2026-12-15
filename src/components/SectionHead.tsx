import type { ReactNode } from "react";
import { Reveal } from "@/components/ScrollEffects";

interface SectionHeadProps {
  index: string;
  title: ReactNode;
  description?: string;
}

/**
 * Cabeçalho de seção no estilo da landing original: número grande contornado,
 * título gigante e parágrafo de apoio.
 */
export function SectionHead({ index, title, description }: SectionHeadProps) {
  return (
    <Reveal className="flex items-start gap-5 sm:gap-8">
      <span
        aria-hidden="true"
        className="text-outline font-display text-5xl leading-none font-black tracking-tight select-none sm:text-6xl"
      >
        {index}
      </span>
      <div>
        <h2 className="max-w-3xl text-3xl leading-[1.05] font-extrabold tracking-tight text-foreground sm:text-5xl">
          {title}
        </h2>
        {description ? (
          <p className="mt-4 max-w-2xl text-base leading-relaxed text-muted-foreground sm:text-lg">
            {description}
          </p>
        ) : null}
      </div>
    </Reveal>
  );
}
