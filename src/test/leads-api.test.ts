import { describe, expect, it } from "vitest";
import { handleLeadsApi } from "@/lib/leads-api";

const lead = {
  nome: "Maria Silva",
  whatsapp: "(51) 99999-9999",
  segmento: "Barbearia",
  necessidade: "Quero um site novo",
  investimento: "Até R$ 1.000",
};

function post(path: string, body: unknown, ip = "203.0.113.1") {
  return new Request(`https://chestudio.com.br${path}`, {
    method: "POST",
    headers: { "content-type": "application/json", "cf-connecting-ip": ip },
    body: JSON.stringify(body),
  });
}

describe("leads-api", () => {
  it("rejeita lead inválido", async () => {
    const res = await handleLeadsApi(post("/api/leads", { ...lead, whatsapp: "123" }), {});
    expect(res?.status).toBe(400);
  });

  it("sem banco configurado responde 503 sem vazar dados", async () => {
    const res = await handleLeadsApi(post("/api/leads", lead), {});
    expect(res?.status).toBe(503);
  });

  it("não expõe leads sem autenticação", async () => {
    const res = await handleLeadsApi(new Request("https://chestudio.com.br/api/admin/leads"), {});
    expect(res?.status).toBe(401);
  });

  it("login sem secret configurado responde 503", async () => {
    const res = await handleLeadsApi(post("/api/admin/login", { senha: "qualquer" }), {});
    expect(res?.status).toBe(503);
  });

  function fakeDb() {
    const statement = {
      bind: () => statement,
      run: async () => ({ success: true }),
      all: async () => ({ success: true, results: [] }),
      first: async () => null,
    };
    return { prepare: () => statement };
  }

  it("salva o lead e envia aviso por e-mail ao dono", async () => {
    const enviados: Array<Record<string, unknown>> = [];
    const env = {
      DB: fakeDb(),
      EMAIL: {
        send: async (message: Record<string, unknown>) => {
          enviados.push(message);
        },
      },
    };
    const res = await handleLeadsApi(post("/api/leads", lead), env);
    expect(res?.status).toBe(201);
    expect(enviados).toHaveLength(1);
    expect(enviados[0].to).toBe("crishlix@gmail.com");
    expect(String(enviados[0].subject)).toContain("Maria Silva");
    expect(String(enviados[0].text)).toContain("https://chestudio.com.br/admin");
  });

  it("falha no e-mail não quebra o salvamento do lead", async () => {
    const env = {
      DB: fakeDb(),
      EMAIL: {
        send: async () => {
          throw new Error("destination not verified");
        },
      },
    };
    const res = await handleLeadsApi(post("/api/leads", lead), env);
    expect(res?.status).toBe(201);
  });

  it("lead inválido não gera aviso por e-mail", async () => {
    const enviados: unknown[] = [];
    const env = {
      DB: fakeDb(),
      EMAIL: {
        send: async (message: unknown) => {
          enviados.push(message);
        },
      },
    };
    const res = await handleLeadsApi(post("/api/leads", { ...lead, whatsapp: "123" }), env);
    expect(res?.status).toBe(400);
    expect(enviados).toHaveLength(0);
  });

  it("aceita logoDominio válido e inclui no aviso", async () => {
    const enviados: Array<Record<string, unknown>> = [];
    const env = {
      DB: fakeDb(),
      EMAIL: {
        send: async (message: Record<string, unknown>) => {
          enviados.push(message);
        },
      },
    };
    const res = await handleLeadsApi(post("/api/leads", { ...lead, logoDominio: "Só a logo" }, "203.0.113.2"), env);
    expect(res?.status).toBe(201);
    expect(String(enviados[0].text)).toContain("Logo e domínio: Só a logo");
  });

  it("rejeita logoDominio fora das opções", async () => {
    const res = await handleLeadsApi(post("/api/leads", { ...lead, logoDominio: "talvez" }, "203.0.113.3"), { DB: fakeDb() });
    expect(res?.status).toBe(400);
  });

  it("ignora rotas fora de /api", async () => {
    const res = await handleLeadsApi(new Request("https://chestudio.com.br/"), {});
    expect(res).toBeNull();
  });
});
