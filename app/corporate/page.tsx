import { seo } from "@/lib/seo";
import { LandingCorporate } from "@/components/landing-corporate";
import { TEXTOS_CORPORATE } from "@/lib/i18n-corporate";

const T = TEXTOS_CORPORATE["pt-BR"].meta;
export const metadata = seo({ linha: "corporate", caminho: "/", titulo: T.titulo, descricao: T.descricao, idioma: "pt-BR" });

export default function Corporate() {
  return <LandingCorporate idioma="pt-BR" />;
}
