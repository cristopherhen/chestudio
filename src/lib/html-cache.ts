/**
 * Regras do cache de HTML das páginas públicas (usado em src/server.ts).
 *
 * As páginas públicas são conteúdo igual para todo visitante (sem login,
 * sem dados pessoais), então o HTML renderizado pode ser reaproveitado por
 * alguns minutos na borda (Cache API do Worker) e no navegador.
 *
 * NUNCA entram no cache:
 * - /admin e /api/* (leads, sessão, dados pessoais);
 * - qualquer requisição que não seja GET;
 * - requisições com cookie ou Authorization (ex.: sessão do admin aberta);
 * - respostas que não sejam 200 text/html, ou que tragam Set-Cookie.
 *
 * O TTL curto (5 min na borda) limita o tempo em que um HTML antigo pode
 * apontar para arquivos JS/CSS de uma versão anterior após uma publicação.
 */
export const PUBLIC_HTML_CACHE_CONTROL =
  "public, max-age=60, s-maxage=300, stale-while-revalidate=3600";

export function isCacheablePublicPageRequest(request: Request): boolean {
  if (request.method !== "GET") return false;
  if (request.headers.has("cookie") || request.headers.has("authorization")) return false;
  const { pathname } = new URL(request.url);
  if (pathname === "/admin" || pathname.startsWith("/admin/")) return false;
  if (pathname === "/api" || pathname.startsWith("/api/")) return false;
  return true;
}

export function isCacheablePublicPageResponse(response: Response): boolean {
  if (response.status !== 200) return false;
  if (response.headers.has("set-cookie")) return false;
  const contentType = response.headers.get("content-type") ?? "";
  if (!contentType.includes("text/html")) return false;
  const vary = response.headers.get("vary") ?? "";
  if (vary.trim() === "*") return false;
  return true;
}

/**
 * Chave do cache: só origem + caminho. A query string não muda o HTML das
 * páginas públicas (nenhuma rota pública lê search params), então
 * ?utm_source=... reaproveita a mesma cópia em vez de renderizar de novo.
 */
export function publicPageCacheKey(request: Request): Request {
  const url = new URL(request.url);
  return new Request(`${url.origin}${url.pathname}`, { method: "GET" });
}
