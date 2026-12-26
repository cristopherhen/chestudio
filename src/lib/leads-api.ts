/**
 * API de leads + área administrativa (server-only, importado por src/server.ts).
 *
 * Persistência: Cloudflare D1 (binding "DB"). Se o binding ainda não existir
 * no Worker, os endpoints respondem 503 { error: "not_configured" } sem vazar
 * dados — o site e o chatbot continuam funcionando (lead vai pelo WhatsApp).
 *
 * Autenticação do admin: secret ADMIN_PASSWORD_HASH no Worker contendo o
 * SHA-256 (hex) da senha. A senha nunca fica no código/repo. Sessão via
 * cookie httpOnly assinado com HMAC derivado do hash (trocar a senha
 * invalida sessões antigas).
 */

type D1Result<T = Record<string, unknown>> = { results?: T[]; success: boolean };
type D1Statement = {
  bind: (...values: unknown[]) => D1Statement;
  run: () => Promise<D1Result>;
  all: <T = Record<string, unknown>>() => Promise<D1Result<T>>;
  first: <T = Record<string, unknown>>() => Promise<T | null>;
};
type EmailMessageBuilder = {
  to: string;
  from: { email: string; name: string };
  subject: string;
  text: string;
};
export type LeadsEnv = {
  DB?: { prepare: (sql: string) => D1Statement };
  ADMIN_PASSWORD_HASH?: string;
  /** Binding send_email do Cloudflare (aviso de lead novo). */
  EMAIL?: { send: (message: EmailMessageBuilder) => Promise<unknown> };
};

// Aviso de lead novo: destino fixo do dono. No plano gratuito o Cloudflare
// só envia para endereços de destino verificados na conta (Email Routing),
// e o domínio remetente precisa estar ativado no Email Service/Routing.
const AVISO_DESTINO = "crishlix@gmail.com";
const AVISO_REMETENTE = { email: "avisos@chestudio.com.br", name: "CH Estudio" };

export type LeadStatus = "novo" | "contatado" | "fechou" | "nao_deu";
const STATUSES: LeadStatus[] = ["novo", "contatado", "fechou", "nao_deu"];

const SEGMENTOS = ["Barbearia", "Petshop", "Estética", "Oficina", "Lancheria", "Outro segmento"];
const NECESSIDADES = [
  "Quero um site novo",
  "Quero refazer meu site",
  "Quero aparecer no Google",
  "Loja ou sistema sob medida",
];
const LOGO_DOMINIO = ["Tenho os dois", "Só a logo", "Só o domínio", "Ainda não tenho"];
const INVESTIMENTOS = [
  "Até R$ 1.000",
  "R$ 1.000 a R$ 2.500",
  "R$ 2.500 a R$ 5.000",
  "Acima de R$ 5.000",
  "Ainda não defini",
];

const CREATE_TABLE = `CREATE TABLE IF NOT EXISTS leads (
  id INTEGER PRIMARY KEY AUTOINCREMENT,
  nome TEXT NOT NULL,
  whatsapp TEXT NOT NULL,
  segmento TEXT NOT NULL,
  necessidade TEXT NOT NULL,
  investimento TEXT NOT NULL,
  logo_dominio TEXT NOT NULL DEFAULT '',
  status TEXT NOT NULL DEFAULT 'novo',
  origem TEXT NOT NULL DEFAULT 'chatbot',
  criado_em TEXT NOT NULL DEFAULT (datetime('now'))
)`;

const SESSION_COOKIE = "ch_admin_session";
const SESSION_TTL_SECONDS = 60 * 60 * 24 * 7;

// Rate limit básico em memória (por isolate): suficiente como primeira barreira.
const hits = new Map<string, { count: number; resetAt: number }>();
function rateLimited(key: string, limit: number, windowMs: number): boolean {
  const now = Date.now();
  const entry = hits.get(key);
  if (!entry || entry.resetAt <= now) {
    hits.set(key, { count: 1, resetAt: now + windowMs });
    return false;
  }
  entry.count += 1;
  return entry.count > limit;
}

function json(body: unknown, status = 200, extraHeaders: Record<string, string> = {}): Response {
  return new Response(JSON.stringify(body), {
    status,
    headers: { "content-type": "application/json; charset=utf-8", "cache-control": "no-store", ...extraHeaders },
  });
}

async function sha256Hex(text: string): Promise<string> {
  const digest = await crypto.subtle.digest("SHA-256", new TextEncoder().encode(text));
  return [...new Uint8Array(digest)].map((b) => b.toString(16).padStart(2, "0")).join("");
}

function timingSafeEqual(a: string, b: string): boolean {
  if (a.length !== b.length) return false;
  let diff = 0;
  for (let i = 0; i < a.length; i++) diff |= a.charCodeAt(i) ^ b.charCodeAt(i);
  return diff === 0;
}

async function hmacHex(key: string, message: string): Promise<string> {
  const cryptoKey = await crypto.subtle.importKey(
    "raw",
    new TextEncoder().encode(key),
    { name: "HMAC", hash: "SHA-256" },
    false,
    ["sign"],
  );
  const sig = await crypto.subtle.sign("HMAC", cryptoKey, new TextEncoder().encode(message));
  return [...new Uint8Array(sig)].map((b) => b.toString(16).padStart(2, "0")).join("");
}

async function makeSessionCookie(passwordHash: string): Promise<string> {
  const expires = Math.floor(Date.now() / 1000) + SESSION_TTL_SECONDS;
  const signature = await hmacHex(passwordHash, `admin:${expires}`);
  return `${SESSION_COOKIE}=${expires}.${signature}; Path=/; HttpOnly; Secure; SameSite=Lax; Max-Age=${SESSION_TTL_SECONDS}`;
}

async function isAuthenticated(request: Request, env: LeadsEnv): Promise<boolean> {
  const hash = env.ADMIN_PASSWORD_HASH?.trim().toLowerCase();
  if (!hash) return false;
  const cookie = request.headers.get("cookie") ?? "";
  const match = cookie.match(new RegExp(`(?:^|;\\s*)${SESSION_COOKIE}=([^;]+)`));
  if (!match) return false;
  const [expiresRaw, signature] = match[1].split(".");
  const expires = Number(expiresRaw);
  if (!expires || !signature || expires < Math.floor(Date.now() / 1000)) return false;
  const expected = await hmacHex(hash, `admin:${expires}`);
  return timingSafeEqual(signature, expected);
}

function validWhatsApp(raw: string): string | null {
  const digits = raw.replace(/\D/g, "");
  const local = digits.startsWith("55") && digits.length > 11 ? digits.slice(2) : digits;
  if (local.length !== 10 && local.length !== 11) return null;
  if (!/^[1-9][0-9]/.test(local)) return null;
  return `55${local}`;
}

async function ensureTable(env: LeadsEnv): Promise<boolean> {
  if (!env.DB) return false;
  await env.DB.prepare(CREATE_TABLE).run();
  // Migração leve: bancos criados antes da coluna logo_dominio.
  try {
    await env.DB.prepare("ALTER TABLE leads ADD COLUMN logo_dominio TEXT NOT NULL DEFAULT ''").run();
  } catch {
    // Coluna já existe.
  }
  return true;
}

async function handleCreateLead(request: Request, env: LeadsEnv): Promise<Response> {
  const ip = request.headers.get("cf-connecting-ip") ?? "desconhecido";
  if (rateLimited(`lead:${ip}`, 5, 60 * 60 * 1000)) {
    return json({ error: "rate_limited" }, 429);
  }
  let body: Record<string, unknown>;
  try {
    body = (await request.json()) as Record<string, unknown>;
  } catch {
    return json({ error: "invalid" }, 400);
  }
  // Honeypot: campo invisível que só robô preenche.
  if (typeof body.empresa === "string" && body.empresa.trim() !== "") {
    return json({ ok: true });
  }
  const nome = typeof body.nome === "string" ? body.nome.trim().slice(0, 80) : "";
  const whatsapp = typeof body.whatsapp === "string" ? validWhatsApp(body.whatsapp) : null;
  const segmento = typeof body.segmento === "string" ? body.segmento : "";
  const necessidade = typeof body.necessidade === "string" ? body.necessidade : "";
  const investimento = typeof body.investimento === "string" ? body.investimento : "";
  // Campo opcional: leads de versões antigas do chatbot não o enviam.
  const logoDominio = typeof body.logoDominio === "string" ? body.logoDominio : "";
  if (
    nome.length < 2 ||
    !whatsapp ||
    !SEGMENTOS.includes(segmento) ||
    !NECESSIDADES.includes(necessidade) ||
    !INVESTIMENTOS.includes(investimento) ||
    (logoDominio !== "" && !LOGO_DOMINIO.includes(logoDominio))
  ) {
    return json({ error: "invalid" }, 400);
  }
  if (!(await ensureTable(env))) return json({ error: "not_configured" }, 503);
  await env.DB!.prepare(
    "INSERT INTO leads (nome, whatsapp, segmento, necessidade, investimento, logo_dominio) VALUES (?, ?, ?, ?, ?, ?)",
  )
    .bind(nome, whatsapp, segmento, necessidade, investimento, logoDominio)
    .run();
  // Aviso por e-mail depois de salvar: falha de envio nunca quebra o lead.
  await avisarNovoLead(env, { nome, whatsapp, segmento, necessidade, investimento, logoDominio });
  return json({ ok: true }, 201);
}

type NovoLead = {
  nome: string;
  whatsapp: string;
  segmento: string;
  necessidade: string;
  investimento: string;
  logoDominio: string;
};

async function avisarNovoLead(env: LeadsEnv, lead: NovoLead): Promise<void> {
  if (!env.EMAIL) return;
  const whatsappFormatado = lead.whatsapp.replace(/^55(\d{2})(\d{4,5})(\d{4})$/, "($1) $2-$3");
  const texto = [
    "Você recebeu um novo lead pelo chatbot do site da CH Estudio.",
    "",
    `Nome: ${lead.nome}`,
    `WhatsApp: ${whatsappFormatado}`,
    `Segmento: ${lead.segmento}`,
    `Necessidade: ${lead.necessidade}`,
    `Investimento previsto: ${lead.investimento}`,
    ...(lead.logoDominio ? [`Logo e domínio: ${lead.logoDominio}`] : []),
    "",
    "Veja todos os leads no painel administrativo:",
    "https://chestudio.com.br/admin",
    "",
    `Para chamar no WhatsApp: https://wa.me/${lead.whatsapp}`,
  ].join("\n");
  try {
    await env.EMAIL.send({
      to: AVISO_DESTINO,
      from: AVISO_REMETENTE,
      subject: `Novo lead no site: ${lead.nome} (${lead.segmento})`,
      text: texto,
    });
  } catch (error) {
    // Silencioso para o visitante; o lead já está salvo no banco.
    console.error("aviso-lead-email", error);
  }
}

async function handleLogin(request: Request, env: LeadsEnv): Promise<Response> {
  const hash = env.ADMIN_PASSWORD_HASH?.trim().toLowerCase();
  if (!hash) return json({ error: "not_configured" }, 503);
  const ip = request.headers.get("cf-connecting-ip") ?? "desconhecido";
  if (rateLimited(`login:${ip}`, 10, 15 * 60 * 1000)) {
    return json({ error: "rate_limited" }, 429);
  }
  let body: Record<string, unknown>;
  try {
    body = (await request.json()) as Record<string, unknown>;
  } catch {
    return json({ error: "invalid" }, 400);
  }
  const password = typeof body.senha === "string" ? body.senha : "";
  if (!password || password.length > 200) return json({ error: "invalid" }, 400);
  const candidate = await sha256Hex(password);
  if (!timingSafeEqual(candidate, hash)) return json({ error: "unauthorized" }, 401);
  return json({ ok: true }, 200, { "set-cookie": await makeSessionCookie(hash) });
}

async function handleListLeads(env: LeadsEnv): Promise<Response> {
  if (!(await ensureTable(env))) return json({ error: "not_configured" }, 503);
  const { results } = await env.DB!.prepare(
    "SELECT id, nome, whatsapp, segmento, necessidade, investimento, logo_dominio, status, origem, criado_em FROM leads ORDER BY id DESC LIMIT 500",
  ).all();
  const leads = results ?? [];
  const weekAgo = Date.now() - 7 * 24 * 60 * 60 * 1000;
  const counters = {
    total: leads.length,
    novos: leads.filter((l) => l.status === "novo").length,
    ultimos7Dias: leads.filter((l) => new Date(`${String(l.criado_em).replace(" ", "T")}Z`).getTime() >= weekAgo)
      .length,
  };
  return json({ leads, counters });
}

async function handleUpdateLead(request: Request, env: LeadsEnv, id: number): Promise<Response> {
  let body: Record<string, unknown>;
  try {
    body = (await request.json()) as Record<string, unknown>;
  } catch {
    return json({ error: "invalid" }, 400);
  }
  const status = typeof body.status === "string" ? (body.status as LeadStatus) : null;
  if (!status || !STATUSES.includes(status)) return json({ error: "invalid" }, 400);
  if (!(await ensureTable(env))) return json({ error: "not_configured" }, 503);
  await env.DB!.prepare("UPDATE leads SET status = ? WHERE id = ?").bind(status, id).run();
  return json({ ok: true });
}

async function handleDeleteLead(env: LeadsEnv, id: number): Promise<Response> {
  if (!(await ensureTable(env))) return json({ error: "not_configured" }, 503);
  await env.DB!.prepare("DELETE FROM leads WHERE id = ?").bind(id).run();
  return json({ ok: true });
}

/** Retorna Response para rotas /api/* conhecidas, ou null para seguir o fluxo normal do site. */
export async function handleLeadsApi(request: Request, env: LeadsEnv): Promise<Response | null> {
  const url = new URL(request.url);
  const path = url.pathname;
  try {
    if (path === "/api/leads" && request.method === "POST") {
      return await handleCreateLead(request, env);
    }
    if (path === "/api/admin/login" && request.method === "POST") {
      return await handleLogin(request, env);
    }
    if (path === "/api/admin/logout" && request.method === "POST") {
      return json({ ok: true }, 200, {
        "set-cookie": `${SESSION_COOKIE}=; Path=/; HttpOnly; Secure; SameSite=Lax; Max-Age=0`,
      });
    }
    if (path === "/api/admin/session" && request.method === "GET") {
      return json({
        autenticado: await isAuthenticated(request, env),
        configurado: Boolean(env.ADMIN_PASSWORD_HASH),
        bancoConfigurado: Boolean(env.DB),
        avisoConfigurado: Boolean(env.EMAIL),
      });
    }
    if (path === "/api/admin/leads" || path.startsWith("/api/admin/leads/")) {
      if (!(await isAuthenticated(request, env))) return json({ error: "unauthorized" }, 401);
      if (path === "/api/admin/leads" && request.method === "GET") return await handleListLeads(env);
      const idMatch = path.match(/^\/api\/admin\/leads\/(\d+)$/);
      if (idMatch && request.method === "PATCH") return await handleUpdateLead(request, env, Number(idMatch[1]));
      if (idMatch && request.method === "DELETE") return await handleDeleteLead(env, Number(idMatch[1]));
      return json({ error: "not_found" }, 404);
    }
    if (path.startsWith("/api/")) return json({ error: "not_found" }, 404);
    return null;
  } catch (error) {
    console.error("leads-api", error);
    return json({ error: "internal" }, 500);
  }
}
