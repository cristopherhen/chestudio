import { useState } from "react";
import { Link } from "@tanstack/react-router";
import { Menu, X } from "lucide-react";
import { BrandLogo } from "@/components/BrandLogo";
import { Button } from "@/components/ui/button";

const NAV_ITEMS = [
  { to: "/" as const, label: "Início", index: "01" },
  { to: "/servicos" as const, label: "Serviços", index: "02" },
  { to: "/projetos" as const, label: "Projetos", index: "03" },
  { to: "/previas" as const, label: "Prévias", index: "04" },
  { to: "/precos" as const, label: "Preços", index: "05" },
  { to: "/sobre" as const, label: "Sobre", index: "06" },
];

export function SiteHeader() {
  const [open, setOpen] = useState(false);

  return (
    <header className="fixed inset-x-0 top-0 z-50 border-b border-border/70 bg-background/85 backdrop-blur-md">
      <div className="studio-container flex h-18 items-center justify-between gap-4">
        <Link
          to="/"
          aria-label="CH Estúdio Web — Página inicial"
          className="focus-visible:ring-ring rounded-sm focus-visible:ring-1 focus-visible:outline-hidden"
          onClick={() => setOpen(false)}
        >
          <BrandLogo layout="horizontal" size="sm" />
        </Link>

        <nav aria-label="Navegação principal" className="hidden items-center gap-8 md:flex">
          {NAV_ITEMS.map((item) => (
            <Link
              key={item.to}
              to={item.to}
              activeOptions={{ exact: item.to === "/" }}
              activeProps={{ className: "text-foreground font-medium" }}
              inactiveProps={{ className: "text-muted-foreground" }}
              className="text-sm transition-colors hover:text-foreground"
            >
              <span className="studio-mono mr-1.5 text-primary">{item.index}</span>
              {item.label}
            </Link>
          ))}
        </nav>

        <div className="hidden md:block">
          <Button asChild variant="hero" size="default">
            <Link to="/" hash="montar">
              Iniciar um projeto →
            </Link>
          </Button>
        </div>

        <button
          type="button"
          className="inline-flex h-10 w-10 items-center justify-center rounded-md border border-border text-foreground md:hidden"
          aria-label={open ? "Fechar menu" : "Abrir menu"}
          aria-expanded={open}
          onClick={() => setOpen((prev) => !prev)}
        >
          {open ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
        </button>
      </div>

      {open && (
        <div className="border-t border-border bg-background md:hidden">
          <nav aria-label="Navegação móvel" className="studio-container flex flex-col gap-1 py-4">
            {NAV_ITEMS.map((item) => (
              <Link
                key={item.to}
                to={item.to}
                activeOptions={{ exact: item.to === "/" }}
                activeProps={{ className: "bg-surface-elevated text-foreground font-medium" }}
                inactiveProps={{ className: "text-muted-foreground" }}
                onClick={() => setOpen(false)}
                className="rounded-md px-3 py-2.5 text-base transition-colors hover:bg-surface-elevated hover:text-foreground"
              >
                <span className="studio-mono mr-1.5 text-primary">{item.index}</span>
                {item.label}
              </Link>
            ))}
            <div className="pt-3">
              <Button asChild variant="hero" size="lg" className="w-full">
                <Link to="/" hash="montar" onClick={() => setOpen(false)}>
                  Iniciar um projeto →
                </Link>
              </Button>
            </div>
          </nav>
        </div>
      )}
    </header>
  );
}
