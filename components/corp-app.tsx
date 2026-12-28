import Link from "next/link";
import { logoutPath } from "@/lib/auth";

// Moldura das telas logadas do Corporate (painel da turma e Meu ciclo): sem o menu de marketing.
export function CorpApp({ titulo, pessoa, children }: { titulo: string; pessoa?: string; children: React.ReactNode }) {
  return <main className="cv cv-corp cv-claro ct">
    <header className="ct-top"><div className="cv-wrap ct-top-in">
      <Link className="ct-logo" href="/" aria-label="Coonto Corporate"><img src="/images/coonto-logo-escuro-corp.png" alt="Coonto" /></Link>
      <span className="ct-area">{titulo}</span>
      {pessoa && <span className="ct-pessoa">{pessoa} · <a href={logoutPath("/entrar")}>Sair</a></span>}
    </div></header>
    <div className="cv-wrap ct-corpo">{children}</div>
  </main>;
}
