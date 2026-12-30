/**
 * Meta Pixel (Facebook/Instagram) da CH Estudio — pronto, mas DESATIVADO.
 *
 * Para ativar: cole abaixo o ID do pixel criado no Gerenciador de
 * Eventos da Meta (só os números, ex.: "123456789012345") e publique.
 * Enquanto estiver vazio, NENHUM script da Meta é carregado e nenhum
 * dado é enviado — os eventos abaixo viram operações vazias.
 *
 * Eventos preparados (sem nenhum dado pessoal):
 * - PageView: automático, a cada página pública visitada.
 * - Contact: clique em qualquer link de WhatsApp (wa.me) do site.
 * - ChatbotOpen (personalizado): abertura do assistente virtual.
 * - Lead: lead concluído no chatbot ou no formulário de contato.
 */
export const META_PIXEL_ID = "";

type Fbq = {
  (...args: unknown[]): void;
  callMethod?: (...args: unknown[]) => void;
  queue: unknown[][];
  push: Fbq;
  loaded: boolean;
  version: string;
};

declare global {
  interface Window {
    fbq?: Fbq;
    _fbq?: Fbq;
  }
}

/** O pixel só existe com um ID numérico preenchido. */
export function isMetaPixelEnabled(id: string = META_PIXEL_ID): boolean {
  return /^\d{5,}$/.test(id.trim());
}

let initializedId: string | null = null;

/**
 * Carrega o script da Meta de forma assíncrona (sem bloquear a página)
 * e dispara o primeiro PageView. Sem ID, não faz absolutamente nada.
 * Retorna true se o pixel está ativo após a chamada.
 */
export function initMetaPixel(id: string = META_PIXEL_ID): boolean {
  if (typeof window === "undefined" || !isMetaPixelEnabled(id)) return false;
  const pixelId = id.trim();
  if (initializedId === pixelId && window.fbq) return true;

  if (!window.fbq) {
    const fbq = function (this: unknown, ...args: unknown[]) {
      if (fbq.callMethod) {
        fbq.callMethod(...args);
      } else {
        fbq.queue.push(args);
      }
    } as Fbq;
    fbq.queue = [];
    fbq.push = fbq;
    fbq.loaded = true;
    fbq.version = "2.0";
    window.fbq = fbq;
    window._fbq = fbq;

    const script = document.createElement("script");
    script.async = true;
    script.src = "https://connect.facebook.net/en_US/fbevents.js";
    document.head.appendChild(script);
  }

  window.fbq("init", pixelId);
  window.fbq("track", "PageView");
  initializedId = pixelId;
  return true;
}

/** Evento padrão da Meta (PageView, Contact, Lead...). Vazio sem pixel ativo. */
export function trackMetaEvent(
  event: string,
  params?: Record<string, string>,
  id: string = META_PIXEL_ID,
): void {
  if (typeof window === "undefined" || !isMetaPixelEnabled(id) || !window.fbq) return;
  if (params) {
    window.fbq("track", event, params);
  } else {
    window.fbq("track", event);
  }
}

/** Evento personalizado da Meta (ex.: ChatbotOpen). Vazio sem pixel ativo. */
export function trackMetaCustomEvent(
  event: string,
  params?: Record<string, string>,
  id: string = META_PIXEL_ID,
): void {
  if (typeof window === "undefined" || !isMetaPixelEnabled(id) || !window.fbq) return;
  if (params) {
    window.fbq("trackCustom", event, params);
  } else {
    window.fbq("trackCustom", event);
  }
}

/**
 * Escuta cliques em qualquer link de WhatsApp do site (botões, cards de
 * preço, rodapé, prévias) e dispara o evento Contact. Um único ouvinte
 * global cobre todos os CTAs, inclusive os criados depois.
 * Retorna a função para remover o ouvinte.
 */
export function installWhatsAppClickTracking(id: string = META_PIXEL_ID): () => void {
  if (typeof window === "undefined" || !isMetaPixelEnabled(id)) return () => {};
  function onClick(event: MouseEvent) {
    const target = event.target as Element | null;
    const anchor = target?.closest?.("a[href]");
    const href = anchor?.getAttribute("href") ?? "";
    if (href.includes("wa.me/") || href.includes("api.whatsapp.com/")) {
      trackMetaEvent("Contact", { content_name: "whatsapp" }, id);
    }
  }
  document.addEventListener("click", onClick, { capture: true });
  return () => document.removeEventListener("click", onClick, { capture: true });
}
