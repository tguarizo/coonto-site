import { seo } from "@/lib/seo";
import { LandingLiteratura } from "@/components/landing-literatura";
import { TEXTOS_LITERATURA } from "@/lib/i18n-literatura";

const T = TEXTOS_LITERATURA["pt-BR"].meta;
export const metadata = seo({ linha: "literatura", caminho: "/", titulo: T.titulo, descricao: T.descricao, idioma: "pt-BR" });

export const dynamic = "force-dynamic";

export default function Home() {
  return <LandingLiteratura idioma="pt-BR" />;
}
