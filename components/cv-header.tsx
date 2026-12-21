import Link from "next/link";
import { getCurrentUser } from "@/lib/auth";

const links = [
  { href: "/obras", label: "Obras" },
  { href: "/alunos", label: "Para alunos" },
  { href: "/escolas", label: "Para escolas" },
  { href: "/licencas", label: "Licenças" },
  { href: "/como-funciona", label: "Como funciona" },
];

export async function CvHeader({ atual = "", corporate = false }: { atual?: string; corporate?: boolean }) {
  const corpBase = process.env.CORPORATE_DOMAIN ? "/" : "/corporate";
  const naLanding = atual === "";
  const ancora = (h: string) => naLanding ? h : `${corpBase}${h}`;
  const nr1Href = process.env.CORPORATE_DOMAIN ? "/nr-1" : "/corporate/nr-1";
  const user = await getCurrentUser().catch(() => null);
  let conta = user ? { href: "/ambientes", label: "Minha área" } : { href: "/login?return_to=%2Fambientes", label: "Entrar" };
  const nav = corporate
    ? [{ href: ancora("#como"), label: "Como funciona" }, { href: ancora("#relatorio"), label: "Relatório" }, { href: ancora("#exemplo"), label: "Obras" }, { href: ancora("#formatos"), label: "O ciclo" }, { href: ancora("#faq"), label: "Perguntas" }, { href: nr1Href, label: "NR-1" }]
    : links;
  const corpDomain = process.env.CORPORATE_DOMAIN, mainDomain = process.env.DOMAIN;
  const outro = corporate
    ? { href: mainDomain ? `https://${mainDomain}/` : "/", label: "Coonto para leitura" }
    : { href: corpDomain ? `https://${corpDomain}/` : "/corporate", label: "Para empresas" };
  if (corporate && mainDomain) conta.href = `https://${mainDomain}${conta.href}`;
  return <header className="cv-head"><div className="cv-wrap cv-head-in">
    <Link className="cv-logo" href="/" aria-label="Coonto · início"><img src="/images/coonto-logo.png" alt="Coonto" /></Link>
    {corporate && <span className="cv-corp-badge">CORPORATE</span>}
    <nav className="cv-nav" aria-label="Navegação principal">
      {nav.map(l => <a key={l.href} href={l.href} aria-current={atual && atual === l.href ? "page" : undefined}>{l.label}</a>)}
      <a className="cv-nav-soft" href={outro.href}>{outro.label}</a>
      {corporate ? <a className="cv-btn cv-btn-main cv-btn-small" href={ancora("#proposta")}>Pedir proposta</a> : <a className="cv-btn cv-btn-main cv-btn-small" href={conta.href}>{conta.label}</a>}
    </nav>
    <details className="cv-menu"><summary aria-label="Abrir menu">Menu</summary><nav aria-label="Menu">
      {nav.map(l => <a key={l.href} href={l.href}>{l.label}</a>)}<a href={outro.href}>{outro.label}</a>{corporate ? <a href={ancora("#proposta")}>Pedir proposta</a> : <a href={conta.href}>{conta.label}</a>}
    </nav></details>
  </div></header>;
}
