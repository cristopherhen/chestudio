import type { ServiceId } from "@/data/studio";

export interface QuoteFormData {
  name: string;
  email: string;
  phone: string;
  service: ServiceId;
  budget: string;
  message: string;
}

export type QuoteFormErrors = Partial<Record<keyof QuoteFormData, string>>;

const EMAIL_REGEX = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

export function validateQuoteForm(data: QuoteFormData): QuoteFormErrors {
  const errors: QuoteFormErrors = {};

  if (data.name.trim().length > 80) {
    errors.name = "Nome muito longo (máximo 80 caracteres).";
  } else if (data.name.trim().length < 2) {
    errors.name = "Informe seu nome ou o nome da sua empresa.";
  }

  const trimmedEmail = data.email.trim();
  if (!trimmedEmail) {
    errors.email = "Informe um e-mail para retorno.";
  } else if (trimmedEmail.length > 120 || !EMAIL_REGEX.test(trimmedEmail)) {
    errors.email = "Digite um endereço de e-mail válido.";
  }

  const digits = data.phone.replace(/\D/g, "");
  if (digits.length > 0 && (digits.length < 10 || digits.length > 13)) {
    errors.phone = "Digite um WhatsApp ou telefone com DDD (10 a 13 dígitos).";
  }

  if (data.message.trim().length > 1000) {
    errors.message = "Mensagem muito longa (máximo 1000 caracteres).";
  } else if (data.message.trim().length < 15) {
    errors.message = "Conte um pouco sobre o projeto (mínimo 15 caracteres).";
  }

  return errors;
}