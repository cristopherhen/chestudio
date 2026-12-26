import { useCallback, useEffect, useState } from "react";
import { createFileRoute } from "@tanstack/react-router";
import { Lock, LogOut, Trash2 } from "lucide-react";
import { WhatsAppIcon } from "@/components/WhatsAppIcon";

/**
 * Área administrativa (leads do chatbot). Rota não listada no menu e noindex.
 * A proteção real é no servidor (/api/admin/* exige sessão); esta tela só
 * consome a API.
 */

type Lead = {
  id: number;
  nome: string;
  whatsapp: string;
  segmento: string;
  necessidade: string;
  investimento: string;
  logo_dominio?: string;
  status: "novo" | "contatado" | "fechou" | "nao_deu";
  origem: string;
  criado_em: string;
};

type Counters = { total: number; novos: number; ultimos7Dias: number };

const STATUS_LABEL: Record<Lead["status"], string> = {
  novo: "Novo",
  contatado: "Contatado",
  fechou: "Fechou",
  nao_deu: "Não deu",
};

export const Route = createFileRoute("/admin")({
  head: () => ({
    meta: [
      { title: "Admin — CH Estudio" },
      { name: "robots", content: "noindex, nofollow" },
    ],
  }),
  component: AdminPage,
});

function formatDate(raw: string) {
  const date = new Date(`${raw.replace(" ", "T")}Z`);
  if (Number.isNaN(date.getTime())) return raw;
  return date.toLocaleString("pt-BR", {
    day: "2-digit",
    month: "2-digit",
    hour: "2-digit",
    minute: "2-digit",
    timeZone: "America/Sao_Paulo",
  });
}

function formatPhone(digits: string) {
  const local = digits.startsWith("55") ? digits.slice(2) : digits;
  if (local.length === 11) return `(${local.slice(0, 2)}) ${local.slice(2, 7)}-${local.slice(7)}`;
  if (local.length === 10) return `(${local.slice(0, 2)}) ${local.slice(2, 6)}-${local.slice(6)}`;
  return digits;
}

function AdminPage() {
  const [state, setState] = useState<"loading" | "login" | "panel" | "setup">("loading");
  const [setupInfo, setSetupInfo] = useState({ senha: true, banco: true });
  const [senha, setSenha] = useState("");
  const [novaSenha, setNovaSenha] = useState("");
  const [codigoSenha, setCodigoSenha] = useState("");
  const [loginError, setLoginError] = useState("");
  const [leads, setLeads] = useState<Lead[]>([]);
  const [counters, setCounters] = useState<Counters>({ total: 0, novos: 0, ultimos7Dias: 0 });
  const [panelError, setPanelError] = useState("");

  const loadLeads = useCallback(async () => {
    const res = await fetch("/api/admin/leads");
    if (res.status === 401) {
      setState("login");
      return;
    }
    if (!res.ok) {
      setPanelError("Não foi possível carregar os leads. Tente recarregar a página.");
      return;
    }
    const data = (await res.json()) as { leads: Lead[]; counters: Counters };
    setLeads(data.leads);
    setCounters(data.counters);
    setPanelError("");
    setState("panel");
  }, []);

  useEffect(() => {
    (async () => {
      try {
        const res = await fetch("/api/admin/session");
        const data = (await res.json()) as {
          autenticado: boolean;
          configurado: boolean;
          bancoConfigurado: boolean;
        };
        setSetupInfo({ senha: data.configurado, banco: data.bancoConfigurado });
        if (!data.configurado) {
          setState("setup");
        } else if (data.autenticado) {
          await loadLeads();
        } else {
          setState("login");
        }
      } catch {
        setState("login");
      }
    })();
  }, [loadLeads]);

  async function login(e: React.FormEvent) {
    e.preventDefault();
    setLoginError("");
    const res = await fetch("/api/admin/login", {
      method: "POST",
      headers: { "content-type": "application/json" },
      body: JSON.stringify({ senha }),
    });
    if (res.ok) {
      setSenha("");
      await loadLeads();
    } else if (res.status === 429) {
      setLoginError("Muitas tentativas. Aguarde alguns minutos e tente novamente.");
    } else {
      setLoginError("Senha incorreta.");
    }
  }

  async function logout() {
    await fetch("/api/admin/logout", { method: "POST" });
    setLeads([]);
    setState("login");
  }

  async function changeStatus(lead: Lead, status: Lead["status"]) {
    setLeads((current) => current.map((l) => (l.id === lead.id ? { ...l, status } : l)));
    const res = await fetch(`/api/admin/leads/${lead.id}`, {
      method: "PATCH",
      headers: { "content-type": "application/json" },
      body: JSON.stringify({ status }),
    });
    if (!res.ok) await loadLeads();
    else {
      setCounters((c) => ({
        ...c,
        novos: c.novos + (status === "novo" ? 1 : 0) - (lead.status === "novo" ? 1 : 0),
      }));
    }
  }

  async function removeLead(lead: Lead) {
    if (!window.confirm(`Excluir o lead de ${lead.nome}?`)) return;
    const res = await fetch(`/api/admin/leads/${lead.id}`, { method: "DELETE" });
    if (res.ok) await loadLeads();
  }

  return (
    <div className="mx-auto w-full max-w-3xl px-4 py-10">
      <header className="mb-8 flex items-center gap-3">
        <img src="/ch-logo.svg" alt="" className="h-10 w-10" />
        <div className="min-w-0 flex-1">
          <h1 className="text-xl font-bold">Área administrativa</h1>
          <p className="text-sm text-muted-foreground">Leads captados pelo site</p>
        </div>
        {state === "panel" && (
          <button
            type="button"
            onClick={logout}
            className="inline-flex items-center gap-1.5 rounded-full border border-border px-3 py-1.5 text-xs font-semibold transition hover:bg-muted"
          >
            <LogOut className="h-3.5 w-3.5" /> Sair
          </button>
        )}
      </header>

      {state === "loading" && <p className="text-sm text-muted-foreground">Carregando…</p>}

      {state === "setup" && (
        <div className="rounded-2xl border border-border bg-card p-5 text-sm leading-relaxed">
          <p className="mb-2 font-bold">Falta um passo para ativar o painel</p>
          <p className="mb-4 text-muted-foreground">
            A senha do administrador ainda não foi definida no Cloudflare
            {!setupInfo.banco && " e o banco de dados ainda não foi conectado"}. Escolha a senha
            abaixo para gerar o código dela — o cálculo acontece no seu navegador e a senha não é
            enviada para lugar nenhum. Depois, cadastre o código como secret{" "}
            <code className="text-foreground">ADMIN_PASSWORD_HASH</code> no Worker (Cloudflare →
            Workers → chestudio → Settings → Variables and Secrets).
          </p>
          <label className="mb-1 block text-xs font-semibold text-muted-foreground" htmlFor="nova-senha">
            Senha que você quer usar
          </label>
          <input
            id="nova-senha"
            type="password"
            autoComplete="new-password"
            value={novaSenha}
            onChange={(e) => setNovaSenha(e.target.value)}
            className="mb-3 w-full rounded-xl bg-muted px-3.5 py-2.5 text-sm outline-hidden focus-visible:ring-2 focus-visible:ring-ring"
          />
          <button
            type="button"
            disabled={novaSenha.length < 8}
            onClick={async () => {
              const digest = await crypto.subtle.digest(
                "SHA-256",
                new TextEncoder().encode(novaSenha),
              );
              setCodigoSenha(
                [...new Uint8Array(digest)].map((b) => b.toString(16).padStart(2, "0")).join(""),
              );
            }}
            className="rounded-full bg-primary px-4 py-2.5 text-sm font-bold text-primary-foreground transition hover:opacity-90 disabled:opacity-40"
          >
            Gerar código da senha
          </button>
          {novaSenha.length > 0 && novaSenha.length < 8 && (
            <p className="mt-2 text-xs text-muted-foreground">Use pelo menos 8 caracteres.</p>
          )}
          {codigoSenha && (
            <div className="mt-4">
              <p className="mb-1 text-xs font-semibold text-muted-foreground">
                Código para colar no secret ADMIN_PASSWORD_HASH:
              </p>
              <code className="block rounded-xl bg-muted p-3 text-xs break-all select-all">
                {codigoSenha}
              </code>
            </div>
          )}
        </div>
      )}

      {state === "login" && (
        <form
          onSubmit={login}
          className="mx-auto max-w-sm rounded-2xl border border-border bg-card p-5"
        >
          <div className="mb-4 flex items-center gap-2">
            <Lock className="h-4 w-4 text-primary" />
            <p className="font-bold">Entrar</p>
          </div>
          <label className="mb-1 block text-xs font-semibold text-muted-foreground" htmlFor="admin-senha">
            Senha
          </label>
          <input
            id="admin-senha"
            type="password"
            autoComplete="current-password"
            value={senha}
            onChange={(e) => setSenha(e.target.value)}
            className="mb-3 w-full rounded-xl bg-muted px-3.5 py-2.5 text-sm outline-hidden focus-visible:ring-2 focus-visible:ring-ring"
          />
          {loginError && <p className="mb-3 text-sm text-destructive">{loginError}</p>}
          <button
            type="submit"
            className="w-full rounded-full bg-primary px-4 py-2.5 text-sm font-bold text-primary-foreground transition hover:opacity-90"
          >
            Entrar
          </button>
        </form>
      )}

      {state === "panel" && (
        <>
          <div className="mb-6 grid grid-cols-3 gap-2.5">
            {[
              { label: "Total de leads", value: counters.total },
              { label: "Novos", value: counters.novos },
              { label: "Últimos 7 dias", value: counters.ultimos7Dias },
            ].map((item) => (
              <div key={item.label} className="rounded-2xl border border-border bg-card p-3.5 text-center">
                <p className="text-2xl font-black text-primary">{item.value}</p>
                <p className="text-[11px] font-semibold text-muted-foreground">{item.label}</p>
              </div>
            ))}
          </div>

          {panelError && <p className="mb-4 text-sm text-destructive">{panelError}</p>}

          {leads.length === 0 ? (
            <p className="rounded-2xl border border-border bg-card p-5 text-sm text-muted-foreground">
              Nenhum lead ainda. Quando alguém concluir o preenchimento no assistente virtual do
              site, o contato aparece aqui — mesmo que a pessoa não envie a mensagem no WhatsApp.
            </p>
          ) : (
            <ul className="space-y-3">
              {leads.map((lead) => {
                const message = encodeURIComponent(
                  `Olá, ${lead.nome.split(" ")[0]}! Aqui é da CH Estudio. Você deixou seu contato no nosso site pedindo uma prévia para ${lead.segmento.toLowerCase()}. Podemos continuar por aqui?`,
                );
                return (
                  <li key={lead.id} className="rounded-2xl border border-border bg-card p-4">
                    <div className="mb-2 flex flex-wrap items-baseline gap-x-2 gap-y-1">
                      <p className="min-w-0 flex-1 truncate font-bold">{lead.nome}</p>
                      <span className="text-xs text-muted-foreground">{formatDate(lead.criado_em)}</span>
                    </div>
                    <dl className="mb-3 grid grid-cols-1 gap-1 text-sm text-muted-foreground sm:grid-cols-2">
                      <div>
                        <dt className="inline font-semibold text-foreground">WhatsApp: </dt>
                        <dd className="inline">{formatPhone(lead.whatsapp)}</dd>
                      </div>
                      <div>
                        <dt className="inline font-semibold text-foreground">Segmento: </dt>
                        <dd className="inline">{lead.segmento}</dd>
                      </div>
                      <div>
                        <dt className="inline font-semibold text-foreground">Precisa: </dt>
                        <dd className="inline">{lead.necessidade}</dd>
                      </div>
                      <div>
                        <dt className="inline font-semibold text-foreground">Investimento: </dt>
                        <dd className="inline">{lead.investimento}</dd>
                      </div>
                      {lead.logo_dominio ? (
                        <div>
                          <dt className="inline font-semibold text-foreground">Logo e domínio: </dt>
                          <dd className="inline">{lead.logo_dominio}</dd>
                        </div>
                      ) : null}
                    </dl>
                    <div className="flex flex-wrap items-center gap-2">
                      <a
                        href={`https://wa.me/${lead.whatsapp}?text=${message}`}
                        target="_blank"
                        rel="noreferrer"
                        className="inline-flex items-center gap-1.5 rounded-full bg-whatsapp px-3.5 py-2 text-xs font-bold text-whatsapp-foreground transition hover:bg-whatsapp-hover"
                      >
                        <WhatsAppIcon className="h-4 w-4" /> Chamar no WhatsApp
                      </a>
                      <label className="sr-only" htmlFor={`status-${lead.id}`}>
                        Status do lead
                      </label>
                      <select
                        id={`status-${lead.id}`}
                        value={lead.status}
                        onChange={(e) => changeStatus(lead, e.target.value as Lead["status"])}
                        className="rounded-full border border-border bg-muted px-3 py-2 text-xs font-semibold outline-hidden focus-visible:ring-2 focus-visible:ring-ring"
                      >
                        {(Object.keys(STATUS_LABEL) as Lead["status"][]).map((status) => (
                          <option key={status} value={status}>
                            {STATUS_LABEL[status]}
                          </option>
                        ))}
                      </select>
                      <button
                        type="button"
                        onClick={() => removeLead(lead)}
                        aria-label={`Excluir lead de ${lead.nome}`}
                        className="ml-auto rounded-full border border-border p-2 text-muted-foreground transition hover:bg-muted hover:text-destructive"
                      >
                        <Trash2 className="h-4 w-4" />
                      </button>
                    </div>
                  </li>
                );
              })}
            </ul>
          )}
        </>
      )}
    </div>
  );
}
