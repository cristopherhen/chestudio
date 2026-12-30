import { createFileRoute, redirect } from "@tanstack/react-router";

/**
 * A aba de projetos foi retirada do site por enquanto (2026-12-30): ainda não
 * há projetos completos para exibir. Links antigos para /projetos caem nas
 * prévias demonstrativas em vez de quebrar.
 */
export const Route = createFileRoute("/projetos")({
  beforeLoad: () => {
    throw redirect({ to: "/previas" });
  },
});
