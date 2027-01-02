import { describe, expect, it } from "vitest";

import { computeEstimate } from "@/lib/project-builder";

describe("computeEstimate", () => {
  it("estima o prazo do estado padrão (institucional, 5 páginas, formulário)", () => {
    const result = computeEstimate({
      typeId: "institucional",
      pages: 5,
      extraIds: ["formulario"],
      urgencyId: "sem-pressa",
    });

    // base 8 + 1 dia de extra = 9; teto anunciado de 1 a 2 semanas = 10 dias úteis
    expect(result.minDays).toBe(7);
    expect(result.maxDays).toBe(10);
    expect(result.etaLabel).toBe("7 a 10 dias úteis");
    expect(result.complexity).toBe("Essencial");
  });

  it("nunca ultrapassa o teto anunciado de cada tipo", () => {
    const tetos: Record<string, number> = {
      landing: 5,
      portfolio: 10,
      institucional: 10,
      loja: 15,
    };
    for (const [typeId, teto] of Object.entries(tetos)) {
      const result = computeEstimate({
        typeId,
        pages: 20,
        extraIds: ["formulario", "blog", "membros", "idiomas", "agendamento"],
        urgencyId: "sem-pressa",
      });
      expect(result.maxDays).toBeLessThanOrEqual(teto);
      expect(result.minDays).toBeLessThan(result.maxDays);
    }
  });

  it("encurta o prazo quando é urgente", () => {
    const normal = computeEstimate({
      typeId: "landing",
      pages: 5,
      extraIds: [],
      urgencyId: "sem-pressa",
    });
    const urgent = computeEstimate({
      typeId: "landing",
      pages: 5,
      extraIds: [],
      urgencyId: "urgente",
    });

    expect(urgent.maxDays).toBeLessThan(normal.maxDays);
  });

  it("sobe a complexidade em projetos grandes", () => {
    const result = computeEstimate({
      typeId: "full-stack",
      pages: 12,
      extraIds: ["membros", "idiomas"],
      urgencyId: "sem-pressa",
    });

    expect(result.complexity).toBe("Avançada");
  });

  it("monta o resumo com tipo, páginas, recursos e urgência", () => {
    const result = computeEstimate({
      typeId: "loja",
      pages: 8,
      extraIds: ["formulario", "blog"],
      urgencyId: "com-data",
    });

    expect(result.brief).toContain("Tipo de site: Loja virtual");
    expect(result.brief).toContain("Páginas: 8");
    expect(result.brief).toContain("Formulário de contato");
    expect(result.brief).toContain("Blog / área de notícias");
    expect(result.brief).toContain("Preciso para uma data específica");
    expect(result.brief).toContain("criado por IA");
  });

  it("gera o link de WhatsApp com o resumo codificado", () => {
    const result = computeEstimate({
      typeId: "institucional",
      pages: 5,
      extraIds: ["formulario"],
      urgencyId: "sem-pressa",
    });

    expect(result.whatsappUrl).toContain("https://wa.me/5551982533328?text=");
    expect(result.whatsappUrl).toContain(encodeURIComponent("PROJETO — CH ESTUDIO"));
  });
});
