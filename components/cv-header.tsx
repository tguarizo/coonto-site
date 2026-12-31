import Link from "next/link";
import { getCurrentUser } from "@/lib/auth";
import { IDIOMAS, NOME_IDIOMA, SIGLA_IDIOMA, caminhoLanding, hrefLanding, type Idioma } from "@/lib/i18n";
import { TEXTOS_COMUNS } from "@/lib/i18n-comum";

const links = [
  { href: "/obras", label: "Obras" },
  { href: "/alunos", label: "Para alunos" },
  { href: "/escolas", label: "Para escolas" },
  { href: "/licencas", label: "Licenças" },
  { href: "/como-funciona", label: "Como funciona" },
];

/** Seletor de idioma, no canto superior direito. Só aparece nas landings. */
function SeletorIdioma({ idioma, linha, rotulo }: { idioma: Idioma; linha: "literatura" | "corporate"; rotulo: string }) {
  return <details className="cv-lang">
    <summary aria-label={`${rotulo}: ${NOME_IDIOMA[idioma]}`}>
      <svg viewBox="0 0 24 24" width="16" height="16" aria-hidden="true" fill="none" stroke="currentColor" strokeWidth="1.8"><circle cx="12" cy="12" r="9" /><path d="M3 12h18M12 3c2.5 2.7 3.8 5.7 3.8 9s-1.3 6.3-3.8 9c-2.5-2.7-3.8-5.7-3.8-9S9.5 5.7 12 3z" /></svg>
      <span>{SIGLA_IDIOMA[idioma]}</span>
    </summary>
    <nav aria-label={rotulo}>
      {IDIOMAS.map(i => <a key={i} href={caminhoLanding(linha, i)} hrefLang={i} lang={i} aria-current={i === idioma ? "true" : undefined}>{NOME_IDIOMA[i]}</a>)}
    </nav>
  </details>;
}

export async function CvHeader({ atual = "", corporate = false, idioma }: { atual?: string; corporate?: boolean; idioma?: Idioma }) {
  if (idioma && idioma !== "pt-BR") return <CvHeaderTraduzido corporate={corporate} idioma={idioma} />;
  const corpBase = process.env.CORPORATE_DOMAIN ? "/" : "/corporate";
  const naLanding = atual === "";
  const ancora = (h: string) => naLanding ? h : `${corpBase}${h}`;
  const nr1Href = process.env.CORPORATE_DOMAIN ? "/nr-1" : "/corporate/nr-1";
  const user = await getCurrentUser().catch(() => null);
  let conta = user ? { href: "/ambientes", label: "Minha área" } : { href: "/login?return_to=%2Fambientes", label: "Entrar" };
  const nav = corporate
    ? [{ href: ancora("#como"), label: "Como funciona" }, { href: ancora("#relatorio"), label: "Relatório" }, { href: ancora("#exemplo"), label: "Obras" }, { href: ancora("#formatos"), label: "O ciclo" }, { href: ancora("#faq"), label: "FAQ" }, { href: nr1Href, label: "NR-1" }]
    : links;
  const corpDomain = process.env.CORPORATE_DOMAIN, mainDomain = process.env.DOMAIN;
  const outro = corporate
    ? { href: mainDomain ? `https://${mainDomain}/` : "/", label: "Coonto Educacional" }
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
    {idioma && <SeletorIdioma idioma={idioma} linha={corporate ? "corporate" : "literatura"} rotulo="Idioma" />}
  </div></header>;
}

/** Cabeçalho das landings em outros idiomas: só âncoras da própria página, o link para a outra linha e o seletor. */
function CvHeaderTraduzido({ corporate, idioma }: { corporate: boolean; idioma: Exclude<Idioma, "pt-BR"> }) {
  const t = TEXTOS_COMUNS[idioma];
  const nav = corporate
    ? [{ href: "#como", label: t.corp.como }, { href: "#relatorio", label: t.corp.relatorio }, { href: "#exemplo", label: t.corp.obras }, { href: "#formatos", label: t.corp.ciclo }, { href: "#faq", label: t.corp.faq }]
    : [{ href: "#como", label: t.edu.como }, { href: "#obras", label: t.edu.obras }, { href: "#contato", label: t.edu.contato }];
  const outro = corporate ? { href: hrefLanding("literatura", idioma), label: t.corp.educacional } : { href: hrefLanding("corporate", idioma), label: t.edu.empresas };
  const botao = corporate ? { href: "#proposta", label: t.corp.proposta } : { href: "#contato", label: t.edu.proposta };
  return <header className="cv-head"><div className="cv-wrap cv-head-in">
    <a className="cv-logo" href={caminhoLanding(corporate ? "corporate" : "literatura", idioma)} aria-label={t.inicio}><img src="/images/coonto-logo.png" alt="Coonto" /></a>
    {corporate && <span className="cv-corp-badge">CORPORATE</span>}
    <nav className="cv-nav" aria-label={t.navPrincipal}>
      {nav.map(l => <a key={l.href} href={l.href}>{l.label}</a>)}
      <a className="cv-nav-soft" href={outro.href}>{outro.label}</a>
      <a className="cv-btn cv-btn-main cv-btn-small" href={botao.href}>{botao.label}</a>
    </nav>
    <details className="cv-menu"><summary aria-label={t.abrirMenu}>{t.menu}</summary><nav aria-label={t.menu}>
      {nav.map(l => <a key={l.href} href={l.href}>{l.label}</a>)}<a href={outro.href}>{outro.label}</a><a href={botao.href}>{botao.label}</a>
    </nav></details>
    <SeletorIdioma idioma={idioma} linha={corporate ? "corporate" : "literatura"} rotulo={t.seletor} />
  </div></header>;
}
