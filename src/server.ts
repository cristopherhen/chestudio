import "./lib/error-capture";

import { consumeLastCapturedError } from "./lib/error-capture";
import { renderErrorPage } from "./lib/error-page";
import { handleLeadsApi, type LeadsEnv } from "./lib/leads-api";
import {
  PUBLIC_HTML_CACHE_CONTROL,
  isCacheablePublicPageRequest,
  isCacheablePublicPageResponse,
  publicPageCacheKey,
} from "./lib/html-cache";

type ServerEntry = {
  fetch: (request: Request, env: unknown, ctx: unknown) => Promise<Response> | Response;
};

let serverEntryPromise: Promise<ServerEntry> | undefined;

async function getServerEntry(): Promise<ServerEntry> {
  if (!serverEntryPromise) {
    serverEntryPromise = import("@tanstack/react-start/server-entry").then(
      (m) => (m.default ?? m) as ServerEntry,
    );
  }
  return serverEntryPromise;
}

// h3 swallows in-handler throws into a normal 500 Response with body
// {"unhandled":true,"message":"HTTPError"} — try/catch alone never fires for those.
async function normalizeCatastrophicSsrResponse(response: Response): Promise<Response> {
  if (response.status < 500) return response;
  const contentType = response.headers.get("content-type") ?? "";
  if (!contentType.includes("application/json")) return response;

  const body = await response.clone().text();
  if (!isH3SwallowedErrorBody(body)) return response;

  console.error(consumeLastCapturedError() ?? new Error(`h3 swallowed SSR error: ${body}`));
  return new Response(renderErrorPage(), {
    status: 500,
    headers: { "content-type": "text/html; charset=utf-8" },
  });
}

function isH3SwallowedErrorBody(body: string): boolean {
  try {
    const payload = JSON.parse(body) as { unhandled?: unknown; message?: unknown };
    return payload.unhandled === true && payload.message === "HTTPError";
  } catch {
    return false;
  }
}

// Hosting compresses every response at the edge. Never compress a body (gzip, brotli,
// CompressionStream) or set content-encoding here or in a server route: the body gets encoded
// twice and renders garbled.
const SECURITY_HEADERS: Record<string, string> = {
  "content-security-policy":
    "default-src 'self'; base-uri 'self'; object-src 'none'; frame-ancestors 'none'; form-action 'self' https://wa.me; img-src 'self' data: https:; font-src 'self' https://fonts.gstatic.com; style-src 'self' 'unsafe-inline' https://fonts.googleapis.com; script-src 'self' 'unsafe-inline' https://connect.facebook.net; connect-src 'self' https://www.facebook.com https://connect.facebook.net",
  "x-frame-options": "DENY",
  "x-content-type-options": "nosniff",
  "referrer-policy": "strict-origin-when-cross-origin",
  "permissions-policy": "camera=(), microphone=(), geolocation=(), payment=()",
  "strict-transport-security": "max-age=31536000; includeSubDomains",
};

function withSecurityHeaders(response: Response): Response {
  const headers = new Headers(response.headers);
  for (const [name, value] of Object.entries(SECURITY_HEADERS)) {
    if (!headers.has(name)) headers.set(name, value);
  }
  return new Response(response.body, {
    status: response.status,
    statusText: response.statusText,
    headers,
  });
}

// Cache de HTML das páginas públicas na borda (Cache API do Worker).
// As regras de o que pode/não pode entrar estão em src/lib/html-cache.ts:
// nunca /admin, /api/*, não-GET, requisição com cookie ou resposta com
// Set-Cookie. Fora do Worker (dev/testes) a Cache API não existe e o
// comportamento volta a ser renderizar sempre.
type EdgeCache = {
  match: (request: Request) => Promise<Response | undefined>;
  put: (request: Request, response: Response) => Promise<void>;
};

function getEdgeCache(): EdgeCache | undefined {
  const caches = (globalThis as { caches?: { default?: EdgeCache } }).caches;
  return caches?.default;
}

function withHtmlCacheStatus(response: Response, status: "HIT" | "MISS"): Response {
  const headers = new Headers(response.headers);
  headers.set("x-html-cache", status);
  return new Response(response.body, {
    status: response.status,
    statusText: response.statusText,
    headers,
  });
}

export default {
  async fetch(request: Request, env: unknown, ctx: unknown) {
    // Force HTTPS at the worker so plain HTTP never serves the site, even if
    // the Cloudflare "Always Use HTTPS" toggle is off.
    const url = new URL(request.url);
    if (url.protocol === "http:") {
      url.protocol = "https:";
      return withSecurityHeaders(Response.redirect(url.toString(), 301));
    }
    try {
      // API de leads/admin roda no próprio Worker (D1 + secret), antes do SSR.
      if (url.pathname.startsWith("/api/")) {
        // O Nitro chama o handler só com o request e guarda os bindings do
        // Worker (D1, secrets) em globalThis.__env__.
        const workerEnv =
          env && typeof env === "object" && Object.keys(env).length > 0
            ? env
            : ((globalThis as { __env__?: unknown }).__env__ ?? {});
        const apiResponse = await handleLeadsApi(request, workerEnv as LeadsEnv);
        if (apiResponse) return withSecurityHeaders(apiResponse);
      }
      // Página pública repetida não precisa renderizar de novo: serve a
      // cópia da borda enquanto ela estiver dentro do TTL (5 min).
      const cacheableRequest = isCacheablePublicPageRequest(request);
      const edgeCache = cacheableRequest ? getEdgeCache() : undefined;
      const cacheKey = edgeCache ? publicPageCacheKey(request) : undefined;
      if (edgeCache && cacheKey) {
        const hit = await edgeCache.match(cacheKey).catch(() => undefined);
        if (hit) return withHtmlCacheStatus(hit, "HIT");
      }
      const handler = await getServerEntry();
      const rendered = await normalizeCatastrophicSsrResponse(
        await handler.fetch(request, env, ctx),
      );
      if (cacheableRequest && isCacheablePublicPageResponse(rendered)) {
        const headers = new Headers(rendered.headers);
        headers.set("cache-control", PUBLIC_HTML_CACHE_CONTROL);
        const response = withSecurityHeaders(
          new Response(rendered.body, {
            status: rendered.status,
            statusText: rendered.statusText,
            headers,
          }),
        );
        if (edgeCache && cacheKey) {
          const store = edgeCache.put(cacheKey, response.clone()).catch(() => {});
          const waitUntil = (ctx as { waitUntil?: (p: Promise<unknown>) => void } | null)
            ?.waitUntil;
          if (typeof waitUntil === "function") waitUntil.call(ctx, store);
          else await store;
          return withHtmlCacheStatus(response, "MISS");
        }
        return response;
      }
      return withSecurityHeaders(rendered);
    } catch (error) {
      console.error(error);
      return withSecurityHeaders(
        new Response(renderErrorPage(), {
          status: 500,
          headers: { "content-type": "text/html; charset=utf-8" },
        }),
      );
    }
  },
};
