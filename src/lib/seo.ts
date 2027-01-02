/**
 * SEO centralizado da CH Estudio: títulos, descrições, canonical,
 * Open Graph e dados estruturados de todas as páginas públicas.
 */

import { STUDIO_CONTACT } from "@/data/studio";

export const SITE_URL = "https://chestudio.com.br";
export const OG_IMAGE = `${SITE_URL}/og-ch-estudio-v2.jpg`;

/**
 * Verificação do Google Search Console (método "tag HTML").
 * Quando o código for gerado no Search Console, cole aqui só o valor
 * do atributo content da meta tag google-site-verification.
 * Vazio = nenhuma meta tag é renderizada.
 */
export const GOOGLE_SITE_VERIFICATION = "";

interface PageSeo {
  /** Caminho da página, ex.: "/servicos". A home é "/". */
  path: string;
  title: string;
  description: string;
}

/** Meta tags + canonical de uma página pública. */
export function pageHead({ path, title, description }: PageSeo) {
  const url = path === "/" ? `${SITE_URL}/` : `${SITE_URL}${path}`;
  return {
    meta: [
      { title },
      { name: "description", content: description },
      { property: "og:title", content: title },
      { property: "og:description", content: description },
      { property: "og:type", content: "website" },
      { property: "og:url", content: url },
      { property: "og:site_name", content: "CH Estudio" },
      { property: "og:locale", content: "pt_BR" },
      { property: "og:image", content: OG_IMAGE },
      { name: "twitter:card", content: "summary_large_image" },
      { name: "twitter:title", content: title },
      { name: "twitter:description", content: description },
      { name: "twitter:image", content: OG_IMAGE },
    ],
    links: [{ rel: "canonical", href: url }],
  };
}

/**
 * Dados estruturados honestos da empresa (schema.org).
 * Sem endereço físico inventado: atendimento remoto, área Porto Alegre e Brasil.
 */
export const LOCAL_BUSINESS_JSON_LD = {
  "@context": "https://schema.org",
  "@type": "ProfessionalService",
  name: "CH Estudio",
  url: `${SITE_URL}/`,
  image: OG_IMAGE,
  logo: `${SITE_URL}/ch-logo.svg`,
  description:
    "Estúdio de criação de sites sob medida em Porto Alegre: landing pages, sites institucionais, portfólios e lojas online feitos para trazer cliente, com prévia antes de fechar.",
  telephone: "+55-51-98253-3328",
  email: STUDIO_CONTACT.email,
  priceRange: "R$ 399–R$ 1.999",
  areaServed: [
    { "@type": "City", name: "Porto Alegre" },
    { "@type": "Country", name: "Brasil" },
  ],
  address: {
    "@type": "PostalAddress",
    addressLocality: "Porto Alegre",
    addressRegion: "RS",
    addressCountry: "BR",
  },
  contactPoint: {
    "@type": "ContactPoint",
    telephone: "+55-51-98253-3328",
    email: STUDIO_CONTACT.email,
    contactType: "sales",
    availableLanguage: "Portuguese",
  },
  sameAs: ["https://www.instagram.com/chestudioweb/"],
};
