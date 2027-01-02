import { Link } from "@tanstack/react-router";
import { BrandLogo } from "@/components/BrandLogo";
import { STUDIO_CONTACT } from "@/data/studio";

export function SiteFooter() {
  return (
    <footer className="border-t border-border bg-background py-14">
      <div className="studio-container">
        <div className="flex flex-col justify-between gap-10 md:flex-row md:items-start">
          <div className="max-w-sm">
            <BrandLogo layout="horizontal" size="sm" />
            <p className="mt-4 text-sm leading-relaxed text-muted-foreground">
              Desenvolvimento de sites sob medida para empresas, clínicas, escritórios e prestadores
              de serviço.
            </p>
            <p className="mt-2 text-sm font-medium text-foreground/85">
              Sites sob medida, feitos pra trazer cliente.
            </p>
          </div>

          <div className="grid grid-cols-2 gap-10 text-sm sm:gap-16">
            <div>
              <p className="font-display text-xs tracking-[0.2em] text-muted-foreground uppercase">
                Navegação
              </p>
              <ul className="mt-4 space-y-2.5">
                <li>
                  <Link to="/" className="text-foreground/85 transition-colors hover:text-primary">
                    Início
                  </Link>
                </li>
                <li>
                  <Link
                    to="/servicos"
                    className="text-foreground/85 transition-colors hover:text-primary"
                  >
                    Serviços
                  </Link>
                </li>
                <li>
                  <Link
                    to="/precos"
                    className="text-foreground/85 transition-colors hover:text-primary"
                  >
                    Preços
                  </Link>
                </li>
                <li>
                  <Link
                    to="/sobre"
                    className="text-foreground/85 transition-colors hover:text-primary"
                  >
                    Sobre
                  </Link>
                </li>
                <li>
                  <Link
                    to="/contato"
                    className="text-foreground/85 transition-colors hover:text-primary"
                  >
                    Pedir orçamento
                  </Link>
                </li>
              </ul>
            </div>

            <div>
              <p className="font-display text-xs tracking-[0.2em] text-muted-foreground uppercase">
                Contato
              </p>
              <ul className="mt-4 space-y-2.5 text-muted-foreground">
                <li>
                  <a
                    href={STUDIO_CONTACT.whatsappUrl}
                    target="_blank"
                    rel="noreferrer"
                    className="text-foreground/85 transition-colors hover:text-primary"
                  >
                    WhatsApp {STUDIO_CONTACT.whatsappDisplay}
                  </a>
                </li>
                <li>
                  <a
                    href={STUDIO_CONTACT.emailUrl}
                    className="break-all text-foreground/85 transition-colors hover:text-primary"
                  >
                    {STUDIO_CONTACT.email}
                  </a>
                </li>
                <li>{STUDIO_CONTACT.location}</li>
              </ul>
            </div>
          </div>
        </div>

        <div className="mt-12 border-t border-border pt-6 text-xs text-muted-foreground">
          © {new Date().getFullYear()} CH Estudio. Todos os direitos reservados.
        </div>
      </div>
    </footer>
  );
}
