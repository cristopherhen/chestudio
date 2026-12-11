import { Plus } from "lucide-react";
import { FAQ_ITEMS } from "@/data/studio";

/**
 * Perguntas frequentes no estilo da landing original: itens expansíveis
 * com o texto completo da resposta.
 */
export function FaqList() {
  return (
    <div className="border-t border-border">
      {FAQ_ITEMS.map((item) => (
        <details key={item.question} className="group border-b border-border">
          <summary className="flex cursor-pointer list-none items-center justify-between gap-4 py-6 text-left focus-visible:ring-2 focus-visible:ring-ring focus-visible:outline-hidden [&::-webkit-details-marker]:hidden">
            <span className="font-display text-lg font-bold tracking-tight text-foreground sm:text-xl">
              {item.question}
            </span>
            <Plus
              aria-hidden="true"
              className="h-5 w-5 shrink-0 text-primary transition-transform duration-300 group-open:rotate-45"
            />
          </summary>
          <p className="max-w-3xl pb-7 text-base leading-relaxed text-muted-foreground">
            {item.answer}
          </p>
        </details>
      ))}
    </div>
  );
}
