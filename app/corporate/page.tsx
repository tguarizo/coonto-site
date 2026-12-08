import { CvHeader } from "@/components/cv-header";
import { CvFooter } from "@/components/cv-footer";
import { ProposalForm } from "@/components/proposal-form";
import { lerHref } from "@/lib/site";

export const metadata = { title: "Coonto Corporate — treinamento em forma de história" };

export default function Corporate() {
  return <main className="cv cv-corp cv-claro">
    <CvHeader corporate />
    <section className="cv-hero cv-dark"><div className="cv-wrap cv-hero-in">
      <div><p className="cv-kicker">Coonto Corporate</p><h1>Treinamento que a equipe <em>vive por dentro.</em></h1>
        <p className="cv-lead" style={{ marginTop: 24 }}>Transformamos situações reais da empresa (metas, liderança, cultura, mudanças) em uma história interativa. Cada pessoa decide como agiria e vê as consequências antes que elas aconteçam de verdade.</p>
        <div className="cv-actions"><a className="cv-btn cv-btn-main" href="#proposta">Solicitar proposta</a><a className="cv-btn cv-btn-line" href={lerHref("regua")}>Ver um exemplo</a></div></div>
      <div className="cv-step cv-ex" style={{ background: "#0f1f45", borderColor: "rgba(255,255,255,.12)", color: "#fff" }} id="exemplo">
        <p className="cv-kicker">Exemplo · A régua</p><h3 style={{ fontSize: "1.7rem", marginTop: 6 }}>Um indicador novo, um time de oito pessoas e duas decisões.</h3>
        <p>Inspirado em O Alienista, de Machado de Assis: o que acontece quando uma métrica passa a decidir quem é bom e quem não é?</p>
        <a className="cv-btn cv-btn-main cv-btn-small" href={lerHref("regua")} style={{ marginTop: 10 }}>Jogar A régua</a></div>
    </div></section>
    <section className="cv-sec" id="como"><div className="cv-wrap">
      <div className="cv-sec-head"><p className="cv-kicker">Como funciona</p><h2>Da situação real à decisão de cada um.</h2></div>
      <div className="cv-steps">
        <article className="cv-step"><h3>A história da sua empresa</h3><p>Partimos do tema que você quer trabalhar e montamos o roteiro, os personagens e os pontos de decisão.</p></article>
        <article className="cv-step"><h3>Cada pessoa decide</h3><p>No celular ou no computador, em poucos minutos. As escolhas mudam o rumo da história e levam a finais diferentes.</p></article>
        <article className="cv-step"><h3>Conversa com base real</h3><p>RH e liderança usam os caminhos escolhidos para abrir a conversa no treinamento, na convenção ou na integração.</p></article>
      </div>
    </div></section>
    <section className="cv-sec cv-dark" id="proposta"><div className="cv-wrap cv-split" style={{ alignItems: "start" }}>
      <div><p className="cv-kicker">Proposta</p><h2>Conte o tema, nós montamos a história.</h2><p className="cv-lead">Cada projeto é sob medida. Preencha e respondemos por e-mail com a proposta.</p>
        <ul className="cv-list"><li>Treinamento de liderança e de metas</li><li>Cultura e valores na integração</li><li>Convenções e eventos internos</li></ul></div>
      <ProposalForm corporate />
    </div></section>
    <CvFooter />
  </main>;
}
