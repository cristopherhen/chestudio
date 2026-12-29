import { describe, expect, it } from "vitest";
import {
  isCacheablePublicPageRequest,
  isCacheablePublicPageResponse,
  publicPageCacheKey,
} from "@/lib/html-cache";

function req(path: string, init: RequestInit = {}) {
  return new Request(`https://chestudio.com.br${path}`, init);
}

describe("html-cache", () => {
  it("aceita GET de página pública sem cookie", () => {
    expect(isCacheablePublicPageRequest(req("/"))).toBe(true);
    expect(isCacheablePublicPageRequest(req("/precos?utm_source=instagram"))).toBe(true);
    expect(isCacheablePublicPageRequest(req("/previas/barbearia"))).toBe(true);
  });

  it("nunca cacheia /admin nem /api", () => {
    expect(isCacheablePublicPageRequest(req("/admin"))).toBe(false);
    expect(isCacheablePublicPageRequest(req("/admin/leads"))).toBe(false);
    expect(isCacheablePublicPageRequest(req("/api"))).toBe(false);
    expect(isCacheablePublicPageRequest(req("/api/leads"))).toBe(false);
  });

  it("nunca cacheia não-GET nem requisição com cookie/autorização", () => {
    expect(isCacheablePublicPageRequest(req("/", { method: "POST" }))).toBe(false);
    expect(isCacheablePublicPageRequest(req("/", { headers: { cookie: "sessao=abc" } }))).toBe(
      false,
    );
    expect(isCacheablePublicPageRequest(req("/", { headers: { authorization: "Bearer x" } }))).toBe(
      false,
    );
  });

  it("só cacheia resposta 200 text/html sem Set-Cookie", () => {
    const html = { "content-type": "text/html; charset=utf-8" };
    expect(isCacheablePublicPageResponse(new Response("<html/>", { headers: html }))).toBe(true);
    expect(isCacheablePublicPageResponse(new Response("x", { status: 404, headers: html }))).toBe(
      false,
    );
    expect(
      isCacheablePublicPageResponse(
        new Response("{}", { headers: { "content-type": "application/json" } }),
      ),
    ).toBe(false);
    expect(
      isCacheablePublicPageResponse(
        new Response("<html/>", { headers: { ...html, "set-cookie": "sessao=abc" } }),
      ),
    ).toBe(false);
  });

  it("chave do cache ignora a query string", () => {
    expect(publicPageCacheKey(req("/precos?utm_source=x")).url).toBe(
      "https://chestudio.com.br/precos",
    );
  });
});
