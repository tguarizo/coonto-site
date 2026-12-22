import type { Metadata } from "next";

// SEO do Coonto: cada linha tem o próprio endereço oficial (canonical) e a própria prévia de compartilhamento.
export type Linha = "literatura" | "corporate";

export const dominioPrincipal = () => (process.env.DOMAIN || "coonto.com").toLowerCase();
export const dominioCorporate = () => (process.env.CORPORATE_DOMAIN || "").toLowerCase();

/** Endereço público completo de um caminho, já no domínio da linha. */
export function urlPublica(linha: Linha, caminho: string) {
  const p = caminho === "/" ? "" : caminho;
  if (linha === "corporate") {
    const corp = dominioCorporate();
    return corp ? `https://${corp}${p || "/"}` : `https://${dominioPrincipal()}/corporate${p}`;
  }
  return `https://${dominioPrincipal()}${p || "/"}`;
}

const imagens: Record<Linha, string> = { literatura: "/og/og-coonto.jpg", corporate: "/corporate/og-corporate.jpg" };

export function seo({ linha, caminho, titulo, descricao, imagem }: { linha: Linha; caminho: string; titulo: string; descricao: string; imagem?: string }): Metadata {
  const url = urlPublica(linha, caminho);
  const img = imagem || imagens[linha];
  const base = linha === "corporate" && dominioCorporate() ? `https://${dominioCorporate()}` : `https://${dominioPrincipal()}`;
  const imgUrl = img.startsWith("http") ? img : base + img;
  const site = linha === "corporate" ? "Coonto Corporate" : "Coonto";
  return {
    title: titulo,
    description: descricao,
    alternates: { canonical: url },
    openGraph: { type: "website", locale: "pt_BR", siteName: site, url, title: titulo, description: descricao, images: [{ url: imgUrl, width: 1200, height: 630, alt: titulo }] },
    twitter: { card: "summary_large_image", title: titulo, description: descricao, images: [imgUrl] },
  };
}

/** Dados da empresa para os buscadores e as IAs (schema.org). */
export function organizacao(linha: Linha) {
  return {
    "@context": "https://schema.org",
    "@type": "Organization",
    name: linha === "corporate" ? "Coonto Corporate" : "Coonto",
    url: urlPublica(linha, "/"),
    logo: `https://${dominioPrincipal()}/icons/coonto-512.png`,
    description: linha === "corporate"
      ? "Experiências literárias interativas para desenvolver líderes: cada líder vive uma obra clássica, decide no lugar dos personagens e pratica no trabalho, num ciclo de 35 dias."
      : "Clássicos da literatura em forma de história interativa: o leitor entra na trama, decide no lugar dos personagens e entende a obra.",
    parentOrganization: { "@type": "Organization", name: "Grupo MMCenter" },
    contactPoint: [
      { "@type": "ContactPoint", contactType: "sales", telephone: "+55-11-97379-8041", email: "vendas@coonto.com", areaServed: "BR", availableLanguage: "Portuguese" },
      { "@type": "ContactPoint", contactType: "customer support", telephone: "+55-11-99481-4644", areaServed: "BR", availableLanguage: "Portuguese" },
    ],
  };
}
