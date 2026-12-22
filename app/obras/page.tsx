import { seo } from "@/lib/seo";
import { CvHeader } from "@/components/cv-header";
import { CvFooter } from "@/components/cv-footer";
import { obras, emProducao, lerHref } from "@/lib/site";

export const metadata = seo({ linha: "literatura", caminho: "/obras", titulo: "Obras — Coonto", descricao: "O catálogo de clássicos da literatura em forma de história interativa no Coonto." });

export default function Obras() {
  return <main className="cv cv-claro">
    <CvHeader atual="/obras" />
    <section className="cv-sec cv-dark"><div className="cv-wrap"><div className="cv-sec-head" style={{ marginBottom: 0 }}><p className="cv-kicker">Obras</p><h1>Clássicos para viver por dentro.</h1><p className="cv-lead">Cada obra passa por roteiro, revisão, imagens e vozes antes de entrar no site. Por isso o catálogo cresce aos poucos, com qualidade.</p></div></div></section>
    <section className="cv-sec"><div className="cv-wrap"><div className="cv-works">
      {obras.map(o => <article className="cv-work" key={o.slug}><img src={o.imagem} alt="" />
        <div className="cv-work-body"><span className="cv-kicker">{o.autor} · {o.ano}</span><h3>{o.titulo}</h3><p>{o.linha}</p>
          <span className="cv-work-meta">{o.capitulos} capítulos · cerca de {o.minutos} minutos</span>
          <div className="cv-actions" style={{ marginTop: 8 }}><a className="cv-btn cv-btn-main cv-btn-small" href={lerHref(o.chave)}>Ler agora</a><a className="cv-btn cv-btn-line cv-btn-small" href={`/obras/${o.slug}`}>Sobre a obra</a></div></div></article>)}
      {emProducao.map(o => <article className="cv-work cv-work-soon" key={o.titulo}><span className="cv-kicker">Em produção · {o.selo}</span><h3>{o.titulo}</h3><span className="cv-work-meta">{o.autor} · {o.ano}</span><p>{o.linha}</p></article>)}
    </div></div></section>
    <CvFooter />
  </main>;
}
