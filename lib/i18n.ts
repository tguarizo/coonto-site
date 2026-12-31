// Idiomas das landing pages (Coonto Educacional e Coonto Corporate).
// Português do Brasil é o idioma principal e fica na raiz; os outros ganham um prefixo no endereço.
export type Idioma = "pt-BR" | "pt-PT" | "en" | "es";

export const IDIOMAS: Idioma[] = ["pt-BR", "pt-PT", "en", "es"];

/** Prefixo do endereço de cada idioma ("" = raiz). */
export const PREFIXO: Record<Idioma, string> = { "pt-BR": "", "pt-PT": "/pt-pt", en: "/en", es: "/es" };

/** Nome de cada idioma escrito no próprio idioma, como aparece no seletor. */
export const NOME_IDIOMA: Record<Idioma, string> = { "pt-BR": "Português (Brasil)", "pt-PT": "Português (Portugal)", en: "English", es: "Español" };

/** Sigla curta mostrada no botão do seletor. */
export const SIGLA_IDIOMA: Record<Idioma, string> = { "pt-BR": "PT-BR", "pt-PT": "PT-PT", en: "EN", es: "ES" };

/** Para o Open Graph (og:locale). */
export const OG_LOCALE: Record<Idioma, string> = { "pt-BR": "pt_BR", "pt-PT": "pt_PT", en: "en_US", es: "es_419" };

/** Caminho da landing de uma linha num idioma, relativo ao endereço em que a página está. */
export function caminhoLanding(linha: "literatura" | "corporate", idioma: Idioma) {
  const p = PREFIXO[idioma];
  if (linha === "corporate" && !process.env.CORPORATE_DOMAIN) return `/corporate${p}`;
  return p || "/";
}

/** Endereço completo da landing de uma linha num idioma, para links entre as duas linhas. */
export function hrefLanding(linha: "literatura" | "corporate", idioma: Idioma) {
  const p = PREFIXO[idioma];
  if (linha === "corporate") {
    const corp = process.env.CORPORATE_DOMAIN;
    return corp ? `https://${corp}${p || "/"}` : `/corporate${p}`;
  }
  const main = process.env.CORPORATE_DOMAIN && process.env.DOMAIN ? `https://${process.env.DOMAIN}` : "";
  return `${main}${p || "/"}`;
}

/** Texto com **negrito** e [[link]]: devolve pedaços prontos para o React montar. */
export type Pedaco = { t: string; b?: boolean; link?: boolean };
export function pedacos(texto: string): Pedaco[] {
  const out: Pedaco[] = [];
  const re = /\*\*(.+?)\*\*|\[\[(.+?)\]\]/g;
  let i = 0, m: RegExpExecArray | null;
  while ((m = re.exec(texto))) {
    if (m.index > i) out.push({ t: texto.slice(i, m.index) });
    if (m[1] !== undefined) out.push({ t: m[1], b: true }); else out.push({ t: m[2], link: true });
    i = m.index + m[0].length;
  }
  if (i < texto.length) out.push({ t: texto.slice(i) });
  return out;
}

/** Texto sem as marcas (para buscadores e schema.org). */
export const textoPuro = (texto: string) => texto.replace(/\*\*(.+?)\*\*/g, "$1").replace(/\[\[(.+?)\]\]/g, "$1");
