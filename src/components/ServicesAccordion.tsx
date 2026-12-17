import { useState, type CSSProperties } from "react";
import { Link } from "@tanstack/react-router";
import { ArrowRight, Plus } from "lucide-react";
import { STUDIO_SERVICES } from "@/data/studio";
import { Button } from "@/components/ui/button";

/**
 * Serviços em cards empilhados (stacking cards): ao rolar, cada card
 * gruda perto do topo e o seguinte sobe cobrindo o anterior, como um
 * baralho. Toque em um serviço para expandir descrição, entregas e prazo.
 * Com prefers-reduced-motion os cards voltam ao fluxo normal (styles.css).
 */
export function ServicesAccordion() {
  // Nenhum aberto por padrão: um card aberto é alto e, grudado no topo,
  // esconderia o próprio fim atrás do card seguinte ao rolar.
  const [openIndex, setOpenIndex] = useState(-1);

  return (
    <div className="flex flex-col gap-5 sm:gap-6">
      {STUDIO_SERVICES.map((service, index) => {
        const open = openIndex === index;
        return (
          <div
            key={service.id}
            style={{ "--stack-index": index, zIndex: index + 1 } as CSSProperties}
            className={`stack-card rounded-2xl border border-border px-5 shadow-[0_-12px_32px_-16px_rgba(0,0,0,0.65)] sm:px-8 ${
              index % 2 === 0 ? "bg-card" : "bg-surface-elevated"
            }`}
          >
            <button
              type="button"
              id={`service-btn-${service.id}`}
              aria-expanded={open}
              aria-controls={`service-panel-${service.id}`}
              onClick={() => setOpenIndex(open ? -1 : index)}
              className="flex w-full shrink-0 cursor-pointer items-center gap-4 py-6 text-left transition-colors hover:text-primary focus-visible:ring-2 focus-visible:ring-ring focus-visible:outline-hidden sm:gap-8"
            >
              <span className="studio-mono text-primary">S.{service.index}</span>
              <span className="flex-1 font-display text-xl font-bold tracking-tight text-foreground sm:text-2xl">
                {service.title}
              </span>
              <span className="hidden text-sm text-muted-foreground md:block">{service.tag}</span>
              <Plus
                aria-hidden="true"
                className={`h-5 w-5 shrink-0 text-primary transition-transform duration-300 ${
                  open ? "rotate-45" : ""
                }`}
              />
            </button>

            {!open && (
              <>
                <p className="max-w-2xl pl-0 text-base leading-relaxed text-muted-foreground sm:pl-14">
                  {service.shortDescription}
                </p>
                <div className="mt-5 flex items-center justify-between gap-4 pb-6 pl-0 sm:pl-14">
                  <span className="studio-mono text-muted-foreground">
                    Prazo médio: <span className="text-foreground">{service.timeline}</span>
                    {service.priceLabel && (
                      <>
                        {"  ·  "}
                        <span className="text-primary">{service.priceLabel}</span>
                      </>
                    )}
                  </span>
                  <span className="hidden text-sm text-muted-foreground sm:block">
                    {service.tag}
                  </span>
                </div>
              </>
            )}

            <div
              id={`service-panel-${service.id}`}
              role="region"
              aria-labelledby={`service-btn-${service.id}`}
              className={`grid min-h-0 transition-all duration-300 ease-in-out ${
                open ? "flex-1 grid-rows-[1fr] opacity-100" : "grid-rows-[0fr] opacity-0"
              }`}
            >
              <div className="min-h-0 overflow-y-auto overscroll-contain">
                <div className="pb-8 pl-0 sm:pl-14">
                  <p className="max-w-2xl text-base leading-relaxed text-muted-foreground">
                    {service.fullDescription}
                  </p>
                  <ul className="mt-5 space-y-2">
                    {service.deliverables.map((item) => (
                      <li
                        key={item}
                        className="flex items-start gap-3 text-sm text-foreground sm:text-base"
                      >
                        <span
                          aria-hidden="true"
                          className="mt-2 inline-block h-1.5 w-1.5 shrink-0 bg-primary"
                        />
                        <span>{item}</span>
                      </li>
                    ))}
                  </ul>
                  <p className="studio-mono mt-6 text-muted-foreground">
                    Prazo médio: <span className="text-foreground">{service.timeline}</span>
                    {service.priceLabel && (
                      <>
                        {"  ·  "}
                        <span className="text-primary">{service.priceLabel}</span>
                      </>
                    )}
                  </p>
                  <div className="mt-6">
                    <Button asChild variant="hero" size="lg">
                      <Link to="/contato">
                        Pedir orçamento para este formato
                        <ArrowRight className="h-4 w-4" aria-hidden="true" />
                      </Link>
                    </Button>
                  </div>
                </div>
              </div>
            </div>
          </div>
        );
      })}
    </div>
  );
}
