import { organizacao, urlPublica } from "@/lib/seo";
import { JsonLd } from "@/components/json-ld";
import { CvHeader } from "@/components/cv-header";
import { CvFooter } from "@/components/cv-footer";
import { ProposalForm } from "@/components/proposal-form";
import { obras, lerHref } from "@/lib/site";
import { PREFIXO, hrefLanding, type Idioma } from "@/lib/i18n";
import { TEXTOS_LITERATURA } from "@/lib/i18n-literatura";
import { TEXTOS_COMUNS } from "@/lib/i18n-comum";

/** Landing do Coonto Educacional (linha "literatura"), em qualquer um dos idiomas. */
export function LandingLiteratura({ idioma }: { idioma: Idioma }) {
  const T = TEXTOS_LITERATURA[idioma];
  const br = idioma === "pt-BR";
  const alienista = obras[0];
  const corp = br ? "/corporate" : hrefLanding("corporate", idioma);
  const portas = br ? ["/alunos", "/escolas", "/escolas#redes", "/corporate"] : ["#contato", "#contato", "#contato", corp];
  return <main className="cv cv-claro" lang={br ? undefined : idioma}>
    <JsonLd data={[organizacao("literatura"), { "@context": "https://schema.org", "@type": "WebSite", name: "Coonto", url: urlPublica("literatura", PREFIXO[idioma] || "/"), inLanguage: idioma }]} />
    <CvHeader idioma={idioma} />
    <section className="cv-hero cv-dark"><div className="cv-wrap cv-hero-in">
      <div>
        <p className="cv-kicker">{T.hero.kicker}</p>
        <h1>{T.hero.h1a}<em>{T.hero.h1b}</em></h1>
        <p className="cv-lead" style={{ marginTop: 24 }}>{T.hero.lead}</p>
        <div className="cv-actions">
          <a className="cv-btn cv-btn-main" href={lerHref(alienista.chave)}>{T.hero.comecar}</a>
          <a className="cv-btn cv-btn-line" href={br ? "/como-funciona" : "#como"}>{T.hero.como}</a>
        </div>
        <p className="cv-note">{T.hero.nota}</p>
        {T.hero.aviso && <p className="cv-note cv-aviso-idioma">{T.hero.aviso}</p>}
      </div>
      <figure className="cv-hero-art"><img src={alienista.imagem} alt={T.hero.alt} />
        <figcaption><strong>{T.obraAlienista.titulo}</strong><span>{alienista.autor} · {T.obraAlienista.linha}</span></figcaption></figure>
    </div></section>

    <section className="cv-sec" id={br ? undefined : "como"}><div className="cv-wrap">
      <div className="cv-sec-head"><p className="cv-kicker">{T.como.kicker}</p><h2>{T.como.h2}</h2></div>
      <div className="cv-steps">
        {T.como.passos.map(p => <article className="cv-step" key={p.t}><h3>{p.t}</h3><p>{p.p}</p></article>)}
      </div>
    </div></section>

    <section className="cv-sec cv-dark"><div className="cv-wrap">
      <div className="cv-sec-head"><p className="cv-kicker">{T.portas.kicker}</p><h2>{T.portas.h2}</h2></div>
      <div className="cv-doors">
        {T.portas.itens.map((p, i) => <a key={p.t} className={`cv-door cv-door-${"abcd"[i]}`} href={portas[i]}><h3>{p.t}</h3><p>{p.p}</p><b>{p.b}</b></a>)}
      </div>
    </div></section>

    <section className="cv-sec" id={br ? undefined : "obras"}><div className="cv-wrap">
      <div className="cv-sec-head"><p className="cv-kicker">{T.obras.kicker}</p><h2>{T.obras.h2}</h2></div>
      <div className="cv-works">
        {obras.map(o => <article className="cv-work" key={o.slug}><img src={o.imagem} alt="" />
          <div className="cv-work-body"><span className="cv-kicker">{o.autor}</span><h3>{T.obraAlienista.titulo}</h3><p>{T.obraAlienista.linha}</p>
            <span className="cv-work-meta">{T.obraAlienista.meta(o.capitulos, o.minutos)}</span>
            <div className="cv-actions" style={{ marginTop: 8 }}><a className="cv-btn cv-btn-main cv-btn-small" href={lerHref(o.chave)}>{T.obras.ler}</a>{br && <a className="cv-btn cv-btn-line cv-btn-small" href={`/obras/${o.slug}`}>{T.obras.sobre}</a>}</div></div></article>)}
        {T.obras.producao.map(o => <article className="cv-work cv-work-soon" key={o.titulo}><span className="cv-kicker">{T.obras.emProducao} · {o.selo}</span><h3>{o.titulo}</h3><span className="cv-work-meta">{o.autor} · {o.ano}</span><p>{o.linha}</p></article>)}
      </div>
    </div></section>

    {T.parceiro && T.cta && <section className="cv-sec-tight"><div className="cv-wrap"><div className="cv-cta cv-cta-yellow" style={{ background: "#ffd000", marginBottom: 20 }}><div><h2>{T.parceiro.h2}</h2><p>{T.parceiro.p}</p></div><div className="cv-actions" style={{ marginTop: 0 }}><a className="cv-btn cv-btn-main" style={{ background: "#1a1a1a", color: "#ffffff" }} href="/parceiros">{T.parceiro.botao}</a></div></div><div className="cv-cta">
      <div><h2>{T.cta.h2}</h2><p>{T.cta.p}</p></div>
      <div className="cv-actions" style={{ marginTop: 0 }}><a className="cv-btn cv-btn-main" href="/licencas">{T.cta.licencas}</a><a className="cv-btn cv-btn-line" href="/proposta">{T.cta.proposta}</a></div>
    </div></div></section>}
    {T.contato && <section className="cv-sec cv-dark" id="contato"><div className="cv-wrap cv-split" style={{ alignItems: "start" }}>
      <div><p className="cv-kicker">{T.contato.kicker}</p><h2>{T.contato.h2}</h2><p className="cv-lead">{T.contato.lead}</p>
        <ul className="cv-list">{T.contato.itens.map(i => <li key={i}>{i}</li>)}</ul></div>
      <ProposalForm idioma={idioma} t={TEXTOS_COMUNS[idioma as Exclude<Idioma, "pt-BR">].form} />
    </div></section>}
    <div style={{ height: 72 }} />
    <CvFooter idioma={idioma} />
  </main>;
}
