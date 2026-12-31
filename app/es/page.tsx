import { seo } from "@/lib/seo";
import { LandingLiteratura } from "@/components/landing-literatura";
import { TEXTOS_LITERATURA } from "@/lib/i18n-literatura";

const T = TEXTOS_LITERATURA["es"].meta;
export const metadata = seo({ linha: "literatura", caminho: "/es", titulo: T.titulo, descricao: T.descricao, idioma: "es" });

export const dynamic = "force-dynamic";

export default function Page() {
  return <LandingLiteratura idioma="es" />;
}
