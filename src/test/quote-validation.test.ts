import { describe, expect, it } from "vitest";
import { validateQuoteForm, type QuoteFormData } from "@/lib/quote-validation";

const VALID_DATA: QuoteFormData = {
  name: "Clínica Aurora",
  email: "contato@clinicaaurora.com.br",
  phone: "(51) 98253-3328",
  service: "site-institucional",
  budget: "R$ 2.500 a R$ 5.000",
  message: "Precisamos de um site institucional para nossa clínica com agendamento online.",
};

describe("validateQuoteForm", () => {
  it("accepts a complete valid quote request", () => {
    expect(validateQuoteForm(VALID_DATA)).toEqual({});
  });

  it("rejects empty name, invalid email, short phone, and short project details", () => {
    const errors = validateQuoteForm({
      ...VALID_DATA,
      name: "A",
      email: "email-invalido",
      phone: "51982",
      message: "Oi",
    });

    expect(errors.name).toBeDefined();
    expect(errors.email).toBeDefined();
    expect(errors.phone).toBeDefined();
    expect(errors.message).toBeDefined();
  });

  it("allows submitting without a phone number", () => {
    expect(validateQuoteForm({ ...VALID_DATA, phone: "" })).toEqual({});
  });
});