import { afterEach, describe, expect, it } from "vitest";
import {
  initMetaPixel,
  installWhatsAppClickTracking,
  isMetaPixelEnabled,
  META_PIXEL_ID,
  trackMetaCustomEvent,
  trackMetaEvent,
} from "@/lib/meta-pixel";

afterEach(() => {
  document.head.innerHTML = "";
  document.body.innerHTML = "";
  delete window.fbq;
  delete window._fbq;
});

describe("Meta Pixel desativado (sem ID)", () => {
  it("o ID de produção está vazio e o pixel, desativado", () => {
    expect(META_PIXEL_ID).toBe("");
    expect(isMetaPixelEnabled()).toBe(false);
    expect(isMetaPixelEnabled("")).toBe(false);
    expect(isMetaPixelEnabled("abc")).toBe(false);
    expect(isMetaPixelEnabled("123456789012345")).toBe(true);
  });

  it("init sem ID não carrega script nenhum da Meta", () => {
    expect(initMetaPixel()).toBe(false);
    expect(initMetaPixel("")).toBe(false);
    expect(document.querySelector('script[src*="facebook"]')).toBeNull();
    expect(window.fbq).toBeUndefined();
  });

  it("eventos sem ID são operações vazias", () => {
    trackMetaEvent("Lead", { content_name: "chatbot" });
    trackMetaCustomEvent("ChatbotOpen");
    expect(window.fbq).toBeUndefined();
  });

  it("clique em WhatsApp sem ID não dispara nada", () => {
    const remove = installWhatsAppClickTracking();
    document.body.innerHTML = '<a href="https://wa.me/5551982533328">WhatsApp</a>';
    document.querySelector("a")?.dispatchEvent(new MouseEvent("click", { bubbles: true }));
    expect(window.fbq).toBeUndefined();
    remove();
  });
});

describe("Meta Pixel ativado (com ID)", () => {
  const ID = "123456789012345";

  it("init carrega o script assíncrono e enfileira init + PageView", () => {
    expect(initMetaPixel(ID)).toBe(true);
    const script = document.querySelector<HTMLScriptElement>(
      'script[src="https://connect.facebook.net/en_US/fbevents.js"]',
    );
    expect(script).not.toBeNull();
    expect(script?.async).toBe(true);
    expect(window.fbq?.queue).toEqual([
      ["init", ID],
      ["track", "PageView"],
    ]);
  });

  it("eventos padrão e personalizados vão para a fila do fbq", () => {
    initMetaPixel(ID);
    trackMetaEvent("Lead", { content_name: "chatbot" }, ID);
    trackMetaCustomEvent("ChatbotOpen", undefined, ID);
    expect(window.fbq?.queue).toContainEqual(["track", "Lead", { content_name: "chatbot" }]);
    expect(window.fbq?.queue).toContainEqual(["trackCustom", "ChatbotOpen"]);
  });

  it("clique em link wa.me dispara Contact; outros links, não", () => {
    initMetaPixel(ID);
    const remove = installWhatsAppClickTracking(ID);
    document.body.innerHTML =
      '<a id="wa" href="https://wa.me/5551982533328?text=oi">WhatsApp</a>' +
      '<a id="outro" href="/precos">Preços</a>';
    document.querySelector("#outro")?.dispatchEvent(new MouseEvent("click", { bubbles: true }));
    expect(window.fbq?.queue).not.toContainEqual([
      "track",
      "Contact",
      { content_name: "whatsapp" },
    ]);
    document.querySelector("#wa")?.dispatchEvent(new MouseEvent("click", { bubbles: true }));
    expect(window.fbq?.queue).toContainEqual(["track", "Contact", { content_name: "whatsapp" }]);
    remove();
  });
});
