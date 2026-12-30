import { useMemo, useState } from "react";
import { WhatsAppIcon } from "@/components/WhatsAppIcon";
import {
  BUILDER_EXTRAS,
  BUILDER_TYPES,
  BUILDER_URGENCIES,
  computeEstimate,
} from "@/lib/project-builder";

/**
 * Montador de projeto no estilo da landing original: o visitante escolhe o
 * tipo de site, o número de páginas, os recursos e a urgência; o componente
 * estima o prazo e gera um resumo pronto para enviar pelo WhatsApp.
 */
export function ProjectBuilder() {
  const [typeId, setTypeId] = useState(BUILDER_TYPES[0].id);
  const [pages, setPages] = useState(5);
  const [extraIds, setExtraIds] = useState<string[]>(["formulario"]);
  const [urgencyId, setUrgencyId] = useState(BUILDER_URGENCIES[0].id);

  const estimate = useMemo(
    () => computeEstimate({ typeId, pages, extraIds, urgencyId }),
    [typeId, pages, extraIds, urgencyId],
  );

  function toggleExtra(id: string) {
    setExtraIds((prev) => (prev.includes(id) ? prev.filter((item) => item !== id) : [...prev, id]));
  }

  return (
    <div className="grid gap-6 lg:grid-cols-2">
      <div className="space-y-8 rounded-lg border border-border bg-card p-6 sm:p-8">
        <div>
          <span className="studio-mono text-muted-foreground">01 — Tipo de site</span>
          <div className="mt-3 flex flex-wrap gap-2" role="group" aria-label="Tipo de site">
            {BUILDER_TYPES.map((type) => {
              const active = typeId === type.id;
              return (
                <button
                  key={type.id}
                  type="button"
                  aria-pressed={active}
                  onClick={() => setTypeId(type.id)}
                  className={
                    active
                      ? "cursor-pointer rounded-full border border-primary bg-primary/15 px-4 py-2 text-sm font-semibold text-foreground transition-colors"
                      : "cursor-pointer rounded-full border border-border bg-background px-4 py-2 text-sm text-muted-foreground transition-colors hover:border-primary/50 hover:text-foreground"
                  }
                >
                  {type.label}
                </button>
              );
            })}
          </div>
        </div>

        <div>
          <div className="flex items-baseline justify-between gap-4">
            <span className="studio-mono text-muted-foreground">02 — Número de páginas</span>
            <span className="text-sm text-foreground">
              <span className="font-display text-xl font-bold">{pages}</span>{" "}
              <span className="text-muted-foreground">páginas</span>
            </span>
          </div>
          <input
            type="range"
            min={1}
            max={20}
            value={pages}
            step={1}
            onChange={(event) => setPages(Number(event.target.value))}
            aria-label="Número de páginas"
            className="mt-3 w-full accent-[var(--color-primary)]"
          />
        </div>

        <div>
          <span className="studio-mono text-muted-foreground">03 — O site precisa de…</span>
          <div className="mt-3 flex flex-wrap gap-2" role="group" aria-label="Recursos extras">
            {BUILDER_EXTRAS.map((extra) => {
              const active = extraIds.includes(extra.id);
              return (
                <button
                  key={extra.id}
                  type="button"
                  aria-pressed={active}
                  onClick={() => toggleExtra(extra.id)}
                  className={
                    active
                      ? "cursor-pointer rounded-full border border-primary bg-primary/15 px-4 py-2 text-sm font-semibold text-foreground transition-colors"
                      : "cursor-pointer rounded-full border border-border bg-background px-4 py-2 text-sm text-muted-foreground transition-colors hover:border-primary/50 hover:text-foreground"
                  }
                >
                  {extra.label}
                </button>
              );
            })}
          </div>
        </div>

        <div>
          <span className="studio-mono text-muted-foreground">04 — Urgência</span>
          <div className="mt-3 flex flex-wrap gap-2" role="group" aria-label="Urgência">
            {BUILDER_URGENCIES.map((urgency) => {
              const active = urgencyId === urgency.id;
              return (
                <button
                  key={urgency.id}
                  type="button"
                  aria-pressed={active}
                  onClick={() => setUrgencyId(urgency.id)}
                  className={
                    active
                      ? "cursor-pointer rounded-full border border-primary bg-primary/15 px-4 py-2 text-sm font-semibold text-foreground transition-colors"
                      : "cursor-pointer rounded-full border border-border bg-background px-4 py-2 text-sm text-muted-foreground transition-colors hover:border-primary/50 hover:text-foreground"
                  }
                >
                  {urgency.label}
                </button>
              );
            })}
          </div>
        </div>
      </div>

      <div className="flex flex-col rounded-lg border border-border bg-card p-6 sm:p-8">
        <div className="flex items-center justify-between gap-4">
          <span className="studio-mono text-muted-foreground">Resumo do projeto</span>
          <span className="rounded-full bg-primary/15 px-3 py-1 text-xs font-semibold text-primary">
            Gerado agora
          </span>
        </div>

        <div className="mt-6 grid grid-cols-2 gap-4">
          <div>
            <p className="text-xs tracking-[0.14em] text-muted-foreground uppercase">
              Prazo estimado
            </p>
            <p className="mt-1 font-display text-xl font-bold text-foreground">
              {estimate.etaLabel}
            </p>
          </div>
          <div>
            <p className="text-xs tracking-[0.14em] text-muted-foreground uppercase">
              Complexidade
            </p>
            <p className="mt-1 font-display text-xl font-bold text-foreground">
              {estimate.complexity}
            </p>
          </div>
        </div>

        <div className="mt-6 flex-1 rounded-md border border-border bg-background p-4 sm:p-5">
          <p className="studio-mono text-primary">Projeto — CH Estudio</p>
          <dl className="mt-4 space-y-3.5 text-sm">
            <div className="flex flex-wrap items-baseline justify-between gap-x-4 gap-y-0.5">
              <dt className="text-muted-foreground">Tipo de site</dt>
              <dd className="font-semibold break-words text-foreground">{estimate.typeLabel}</dd>
            </div>
            <div className="flex flex-wrap items-baseline justify-between gap-x-4 gap-y-0.5">
              <dt className="text-muted-foreground">Páginas</dt>
              <dd className="font-semibold text-foreground">{estimate.pages}</dd>
            </div>
            <div>
              <dt className="text-muted-foreground">Recursos</dt>
              <dd className="mt-1.5">
                {estimate.extraLabels.length > 0 ? (
                  <ul className="flex flex-wrap gap-1.5">
                    {estimate.extraLabels.map((label) => (
                      <li
                        key={label}
                        className="rounded-full border border-border bg-card px-2.5 py-1 text-xs break-words text-foreground/85"
                      >
                        {label}
                      </li>
                    ))}
                  </ul>
                ) : (
                  <span className="text-foreground/85">Nenhum recurso extra por enquanto</span>
                )}
              </dd>
            </div>
            <div className="flex flex-wrap items-baseline justify-between gap-x-4 gap-y-0.5">
              <dt className="text-muted-foreground">Urgência</dt>
              <dd className="font-semibold break-words text-foreground">
                {estimate.urgencyLabel}
              </dd>
            </div>
            <div className="flex flex-wrap items-baseline justify-between gap-x-4 gap-y-0.5">
              <dt className="text-muted-foreground">Prazo estimado</dt>
              <dd className="font-semibold text-foreground">{estimate.etaLabel}</dd>
            </div>
          </dl>
          <p className="mt-4 border-t border-border pt-3.5 text-xs leading-relaxed text-muted-foreground">
            Modelo de trabalho: criado por IA, com direção e revisão humana da CH Estudio.
          </p>
        </div>

        <a
          href={estimate.whatsappUrl}
          target="_blank"
          rel="noreferrer"
          className="mt-6 inline-flex items-center justify-center gap-2.5 rounded-md bg-whatsapp px-5 py-3.5 text-sm font-bold text-whatsapp-foreground shadow-whatsapp transition-transform hover:scale-[1.02] focus-visible:ring-2 focus-visible:ring-ring focus-visible:outline-hidden"
        >
          <WhatsAppIcon className="h-5 w-5" />
          Enviar resumo pelo WhatsApp
        </a>
      </div>
    </div>
  );
}
