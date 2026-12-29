import { useEffect, useRef, useState, type ComponentType } from "react";
import { MessageCircle } from "lucide-react";

/**
 * Carrega o LeadChatbot fora do caminho crítico da página.
 *
 * A bolha "Peça uma prévia" é renderizada de imediato (inclusive no SSR),
 * com a mesma marcação visual do chatbot. O código completo da conversa só
 * é baixado quando o navegador fica ocioso ou quando a pessoa interage com
 * a bolha (clique, foco ou passar o mouse) — o que acontecer primeiro.
 * Se a pessoa clicar antes de o código chegar, a conversa abre assim que
 * ele carrega.
 */
export function LeadChatbotLazy() {
  const [Chatbot, setChatbot] = useState<ComponentType<{ initialOpen?: boolean }> | null>(null);
  const [openOnLoad, setOpenOnLoad] = useState(false);
  const loadingRef = useRef(false);

  function load() {
    if (loadingRef.current) return;
    loadingRef.current = true;
    import("@/components/LeadChatbot")
      .then((m) => setChatbot(() => m.LeadChatbot))
      .catch(() => {
        // Sem o chunk (ex.: conexão caiu), libera nova tentativa no próximo clique.
        loadingRef.current = false;
      });
  }

  useEffect(() => {
    // Pré-carrega em ociosidade, sem competir com o carregamento inicial.
    if (typeof window.requestIdleCallback === "function") {
      const id = window.requestIdleCallback(() => load(), { timeout: 4000 });
      return () => window.cancelIdleCallback(id);
    }
    const id = window.setTimeout(load, 2500);
    return () => window.clearTimeout(id);
    // load é estável o bastante (guardada por loadingRef); roda uma vez.
  }, []);

  if (Chatbot) return <Chatbot initialOpen={openOnLoad} />;

  return (
    <button
      type="button"
      onClick={() => {
        setOpenOnLoad(true);
        load();
      }}
      onMouseEnter={load}
      onFocus={load}
      aria-expanded={false}
      aria-label="Abrir assistente virtual da CH Estudio"
      className="fixed right-5 bottom-5 z-50 inline-flex items-center gap-2.5 rounded-full bg-primary px-4 py-3 text-sm font-semibold text-primary-foreground shadow-2xl transition-transform hover:scale-105 focus-visible:ring-2 focus-visible:ring-ring focus-visible:outline-hidden"
    >
      <MessageCircle className="h-5 w-5" />
      <span className="hidden sm:inline">Peça uma prévia</span>
    </button>
  );
}
