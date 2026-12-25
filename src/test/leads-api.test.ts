import { describe, expect, it } from "vitest";
import { handleLeadsApi } from "@/lib/leads-api";

const lead = {
  nome: "Maria Silva",
  whatsapp: "(51) 99999-9999",
  segmento: "Barbearia",
  necessidade: "Quero um site novo",
  investimento: "Até R$ 1.000",
};

function post(path: string, body: unknown) {
  return new Request(`https://chestudio.com.br${path}`, {
    method: "POST",
    headers: { "content-type": "application/json" },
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

  it("ignora rotas fora de /api", async () => {
    const res = await handleLeadsApi(new Request("https://chestudio.com.br/"), {});
    expect(res).toBeNull();
  });
});
