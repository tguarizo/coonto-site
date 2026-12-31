import { organizacao, urlPublica } from "@/lib/seo";
import { JsonLd } from "@/components/json-ld";
import { CvHeader } from "@/components/cv-header";
import { CvFooter } from "@/components/cv-footer";
import { ProposalForm } from "@/components/proposal-form";
import { Rico } from "@/components/rico";
import { PREFIXO, textoPuro, type Idioma } from "@/lib/i18n";
import { TEXTOS_CORPORATE } from "@/lib/i18n-corporate";
import { TEXTOS_COMUNS } from "@/lib/i18n-comum";

const imagensObras = ["/ler/img/alienista/Casa Verde ao entardecer.jpg", "", ""];

/** Landing do Coonto Corporate, em qualquer um dos idiomas. */
export function LandingCorporate({ idioma }: { idioma: Idioma }) {
  const T = TEXTOS_CORPORATE[idioma];
  const br = idioma === "pt-BR";
  const nr1 = process.env.CORPORATE_DOMAIN ? "/nr-1" : "/corporate/nr-1";
  const exp = process.env.CORPORATE_DOMAIN ? "/experimentar" : "/corporate/experimentar";
  // Experiência curta no idioma da página (em português do Brasil continua a degustação de O Alienista)
  const curta = ({ "pt-PT": "mandarim", en: "bartleby", es: "lucanor" } as Record<string, string>)[idioma];
  const expIdioma = curta ? `/ler/experimento.html?obra=${curta}` : exp;
  const caminho = PREFIXO[idioma] || "/";
  return <main className="cv cv-corp cv-claro" lang={br ? undefined : idioma}>
    <JsonLd data={[organizacao("corporate"),
      { "@context": "https://schema.org", "@type": "WebSite", name: "Coonto Corporate", url: urlPublica("corporate", caminho), inLanguage: idioma },
      { "@context": "https://schema.org", "@type": "Service", name: T.meta.servico, serviceType: T.meta.tipoServico, provider: { "@type": "Organization", name: "Coonto" }, ...(br ? { areaServed: "BR" } : {}), url: urlPublica("corporate", caminho),
        description: T.meta.descServico },
      { "@context": "https://schema.org", "@type": "FAQPage", ...(br ? {} : { inLanguage: idioma }), mainEntity: T.faq.itens.map(([q, a]) => ({ "@type": "Question", name: q, acceptedAnswer: { "@type": "Answer", text: textoPuro(a) } })) }]} />
    <CvHeader corporate idioma={idioma} />
    <section className="cv-hero cv-dark"><div className="cv-wrap cv-hero-in">
      <div><p className="cv-kicker">{T.hero.kicker}</p><h1>{T.hero.h1a}<em>{T.hero.h1b}</em></h1>
        <p className="cv-lead" style={{ marginTop: 24 }}><Rico texto={T.hero.lead} /></p>
        <p className="cv-hero-para">{T.hero.para}</p>
        <ul className="cv-hero-ganhos">
          {T.hero.ganhos.map(g => <li key={g}><Rico texto={g} /></li>)}
        </ul>
        <div className="cv-actions"><a className="cv-btn cv-btn-main" href="#proposta">{T.hero.proposta}</a><a className="cv-btn cv-btn-line" href={expIdioma}>{T.hero.experimentar}</a></div>
        <p className="cv-note">{T.hero.nota1}</p>
        <p className="cv-note" style={{ marginTop: 6 }}>{T.hero.nota2}</p>
        {T.hero.aviso && <p className="cv-note cv-aviso-idioma">{T.hero.aviso}</p>}</div>
      <figure className="cv-hero-art"><img src="/ler/img/alienista/u_s21.jpg" alt={T.hero.alt} />
        <figcaption><strong>{T.hero.figT}</strong><span>{T.hero.figS}</span></figcaption></figure>
    </div></section>


    <section className="cv-sec"><div className="cv-wrap">
      <div className="cv-sec-head"><p className="cv-kicker">{T.refs.kicker}</p><h2>{T.refs.h2}</h2>
        <p className="cv-lead">{T.refs.lead}</p></div>
      <div className="cv-refs">
        {T.refs.itens.map(r => <article key={r.nome}><strong>{r.nome}</strong><span>{r.pais}</span><p>{r.texto}</p></article>)}
      </div>
      <p className="cv-fine">{T.refs.fine}</p>
    </div></section>
    <section className="cv-sec" id="como"><div className="cv-wrap">
      <div className="cv-sec-head"><p className="cv-kicker">{T.como.kicker}</p><h2>{T.como.h2}</h2>
        <p className="cv-lead">{T.como.lead}</p></div>
      <div className="cv-steps">
        {T.como.passos.map(p => <article className="cv-step" key={p.t}><h3>{p.t}</h3><p>{p.p}</p></article>)}
      </div>
    </div></section>


    <section className="cv-sec cv-dark"><div className="cv-wrap">
      <div className="cv-sec-head"><p className="cv-kicker">{T.porque.kicker}</p><h2>{T.porque.h2}</h2>
        <p className="cv-lead">{T.porque.lead}</p></div>
      <div className="cv-nums">
        {T.porque.nums.map(n => <div key={n.b}><b>{n.b}</b><span>{n.s}</span></div>)}
      </div>
      <p className="cv-fine">{T.porque.fine}</p>
    </div></section>
    <section className="cv-sec" id="exemplo"><div className="cv-wrap">
      <div className="cv-sec-head"><p className="cv-kicker">{T.obras.kicker}</p><h2>{T.obras.h2}</h2></div>
      <div className="cv-works">
        {T.obras.itens.map((o, i) => { const img = imagensObras[i]; return <article className={`cv-work${img ? "" : " cv-work-soon"}`} key={o.titulo}>
          {img && <img src={img} alt="" />}
          <div className="cv-work-body"><span className="cv-kicker">{o.status} · {o.autor}</span><h3>{o.titulo}</h3><p>{o.tema}</p>
            {img && <div className="cv-actions" style={{ marginTop: 8 }}><a className="cv-btn cv-btn-main cv-btn-small" href={exp}>{T.obras.botao}</a></div>}</div></article>; })}
      </div>
    </div></section>


    <section className="cv-sec cv-dark" id="relatorio"><div className="cv-wrap">
      <div className="cv-sec-head"><p className="cv-kicker">{T.rel.kicker}</p><h2>{T.rel.h2}</h2>
        <p className="cv-lead">{T.rel.lead}</p></div>
      <div className="cv-viz">
        <div className="cv-viz-card"><small>{T.rel.silencio.t}</small>
          <svg viewBox="0 0 120 72" className="cv-gauge" aria-hidden="true"><path d="M10 62 A50 50 0 0 1 110 62" fill="none" stroke="#363636" strokeWidth="12" strokeLinecap="round" /><path d="M10 62 A50 50 0 0 1 63.1 12.1" fill="none" stroke="#c9a227" strokeWidth="12" strokeLinecap="round" /></svg>
          <b className="cv-viz-big">52%</b><p>{T.rel.silencio.p}</p></div>
        <div className="cv-viz-card"><small>{T.rel.grupo.t}</small>
          <svg viewBox="0 0 120 120" className="cv-donut" aria-hidden="true"><circle cx="60" cy="60" r="40" fill="none" stroke="#c9a227" strokeWidth="18" strokeDasharray="55.3 196.0" strokeDashoffset="0.0" transform="rotate(-90 60 60)" /><circle cx="60" cy="60" r="40" fill="none" stroke="#f2f2f2" strokeWidth="18" strokeDasharray="120.6 130.7" strokeDashoffset="-55.3" transform="rotate(-90 60 60)" /><circle cx="60" cy="60" r="40" fill="none" stroke="#8a8a8a" strokeWidth="18" strokeDasharray="75.4 175.9" strokeDashoffset="-175.9" transform="rotate(-90 60 60)" /></svg>
          <ul className="cv-legend"><li><i style={{ background: "#c9a227" }} /><b>22%</b> {T.rel.grupo.leg[0]}</li><li><i style={{ background: "#f2f2f2" }} /><b>48%</b> {T.rel.grupo.leg[1]}</li><li><i style={{ background: "#8a8a8a" }} /><b>30%</b> {T.rel.grupo.leg[2]}</li></ul></div>
        <div className="cv-viz-card"><small>{T.rel.cego.t}</small>
          <div className="cv-hbars">
            <div><span>{T.rel.cego.barras[0]}</span><i><u style={{ width: "56%" }} /></i><b>5 {T.rel.cego.de} 9</b></div>
            <div><span>{T.rel.cego.barras[1]}</span><i><u style={{ width: "44%" }} /></i><b>4 {T.rel.cego.de} 9</b></div>
            <div><span>{T.rel.cego.barras[2]}</span><i><u style={{ width: "44%" }} /></i><b>4 {T.rel.cego.de} 9</b></div>
          </div></div>
        <div className="cv-viz-card"><small>{T.rel.part.t}</small>
          <p style={{ fontSize: "2.4rem", fontWeight: 850, color: "#ffffff", margin: "18px 0 6px", letterSpacing: "-.03em", lineHeight: 1 }}>{T.rel.part.big}</p><p>{T.rel.part.p}</p>
          <div className="cv-hbars"><div><span>{T.rel.part.obra}</span><i><u style={{ width: "100%" }} /></i><b>9</b></div><div><span>{T.rel.part.praticas}</span><i><u style={{ width: "89%" }} /></i><b>8</b></div></div></div>
      </div>
      <p className="cv-fine">{T.rel.fine}</p>
      <div className="cv-actions" style={{ marginTop: 18 }}><a className="cv-btn cv-btn-main" href={expIdioma}>{T.rel.botao}</a></div>
    </div></section>

    <section className="cv-sec"><div className="cv-wrap">
      <div className="cv-sec-head"><p className="cv-kicker">{T.uniq.kicker}</p><h2>{T.uniq.h2}</h2></div>
      <div className="cv-uniq">
        {T.uniq.itens.map(u => <div key={u.b}><b>{u.b}</b><span>{u.s}</span></div>)}
      </div>
      <table className="cv-compare"><thead><tr><th></th><th>{T.uniq.cab[0]}</th><th>{T.uniq.cab[1]}</th></tr></thead><tbody>
        {T.uniq.linhas.map(l => <tr key={l[0]}><td>{l[0]}</td><td>{l[1]}</td><td>{l[2]}</td></tr>)}
      </tbody></table>
      <p className="cv-fine">{T.uniq.fine}</p>
    </div></section>
    <section className="cv-sec"><div className="cv-wrap">
      <div className="cv-sec-head"><p className="cv-kicker">{T.quem.kicker}</p><h2>{T.quem.h2}</h2></div>
      <div className="cv-plans">
        <div className="cv-plan"><h3>{T.quem.empresas.t}</h3><ul className="cv-list">{T.quem.empresas.itens.map(i => <li key={i}><Rico texto={i} href={nr1} /></li>)}</ul></div>
        <div className="cv-plan"><h3>{T.quem.publico.t}</h3><ul className="cv-list">{T.quem.publico.itens.map(i => <li key={i}>{i}</li>)}</ul></div>
      </div>
    </div></section>

    <section className="cv-sec" id="formatos"><div className="cv-wrap">
      <div className="cv-sec-head"><p className="cv-kicker">{T.ciclo.kicker}</p><h2>{T.ciclo.h2}</h2>
        <p className="cv-lead">{T.ciclo.lead}</p></div>
      <ol className="cv-prog">
        {T.ciclo.etapas.map(e => <li key={e.t}><div className="cv-prog-when">{e.quando}</div><h3>{e.t}</h3><p>{e.p}</p><dl><dt>{e.dl[0]}</dt><dd>{e.dl[1]}</dd><dt>{e.dl[2]}</dt><dd>{e.dl[3]}</dd></dl></li>)}
      </ol>
      <div className="cv-prog-time">
        {T.ciclo.tempos.map(t => <div key={t.b}><b>{t.b}</b><span>{t.s}</span></div>)}
      </div>
      <p className="cv-fine">{T.ciclo.fine}</p>
    </div></section>

    <section className="cv-sec-tight"><div className="cv-wrap"><div className="cv-cta">
      <div><h2>{T.sob.h2}</h2><p>{T.sob.p}</p></div>
      <div className="cv-actions" style={{ marginTop: 0 }}><a className="cv-btn cv-btn-main" href="#proposta">{T.sob.botao}</a></div>
    </div></div></section>

    <section className="cv-sec" id="faq"><div className="cv-wrap">
      <div className="cv-sec-head"><p className="cv-kicker">{T.faq.kicker}</p><h2>{T.faq.h2}</h2></div>
      <div className="cv-faq">
        {T.faq.itens.map(([q, a]) => <details key={q} className="cv-faq-item"><summary>{q}</summary><p>{a}</p></details>)}
      </div>
      <p className="cv-fine"><Rico texto={T.faq.fine} href={nr1} /></p>
    </div></section>

    <section className="cv-sec cv-dark" id="proposta"><div className="cv-wrap cv-split" style={{ alignItems: "start" }}>
      <div><p className="cv-kicker">{T.proposta.kicker}</p><h2>{T.proposta.h2}</h2><p className="cv-lead">{T.proposta.lead}</p>
        <ul className="cv-list">{T.proposta.itens.map(i => <li key={i}>{i}</li>)}</ul></div>
      <ProposalForm corporate idioma={br ? undefined : idioma} t={br ? undefined : TEXTOS_COMUNS[idioma as Exclude<Idioma, "pt-BR">].form} />
    </div></section>
    <CvFooter linha="corporate" idioma={idioma} />
  </main>;
}
