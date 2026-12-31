import { seo } from "@/lib/seo";
import { LandingCorporate } from "@/components/landing-corporate";
import { TEXTOS_CORPORATE } from "@/lib/i18n-corporate";

const T = TEXTOS_CORPORATE["es"].meta;
export const metadata = seo({ linha: "corporate", caminho: "/es", titulo: T.titulo, descricao: T.descricao, idioma: "es" });

export const dynamic = "force-dynamic";

export default function Page() {
  return <LandingCorporate idioma="es" />;
}
