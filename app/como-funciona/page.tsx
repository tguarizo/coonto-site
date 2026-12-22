import { seo } from "@/lib/seo";
import { CvHeader } from "@/components/cv-header";
import { CvFooter } from "@/components/cv-footer";
import { lerHref, site } from "@/lib/site";

export const metadata = seo({ linha: "literatura", caminho: "/como-funciona", titulo: "Como funciona o Coonto", descricao: "A obra vira cenas com narração e vozes; nos momentos-chave, o leitor decide. Os trechos originais do autor aparecem na hora certa." });

export default function ComoFunciona() {
  return <main className="cv cv-claro">
    <CvHeader atual="/como-funciona" />
    <section className="cv-sec cv-dark"><div className="cv-wrap"><div className="cv-sec-head" style={{ marginBottom: 0 }}><p className="cv-kicker">Como funciona</p><h1>{site.frase}</h1><p className="cv-lead">{site.definicao}</p></div></div></section>
    <section className="cv-sec"><div className="cv-wrap">
      <div className="cv-steps">
        <article className="cv-step"><h3>Antes de começar</h3><p>Uma apresentação da obra, um resumo sem spoiler, os personagens principais e um guia de como navegar.</p></article>
        <article className="cv-step"><h3>As cenas</h3><p>Cada capítulo vira cenas com imagem, narração e as falas dos personagens. Os trechos originais aparecem para você reconhecer o texto do autor.</p></article>
        <article className="cv-step"><h3>As decisões</h3><p>Nos momentos-chave você escolhe uma postura. Cada escolha pesa no rumo da história e leva a um dos finais possíveis.</p></article>
      </div>
    </div></section>
    <section className="cv-sec cv-dark"><div className="cv-wrap cv-split">
      <div><p className="cv-kicker">E o livro?</p><h2>O livro continua no centro.</h2>
        <p className="cv-lead">O Coonto não substitui a leitura: ele faz você chegar ao texto entendendo a trama, os personagens e as perguntas da obra. No fim, você compara o seu final com o do autor.</p>
        <div className="cv-actions"><a className="cv-btn cv-btn-main" href={lerHref("alienista")}>Experimentar O Alienista</a></div></div>
      <ul className="cv-list"><li>Leitura no seu ritmo: avance tocando ou deixe as cenas seguirem sozinhas.</li><li>Áudio com narração e vozes dos personagens.</li><li>Pode pular a apresentação e ir direto para a história.</li><li>Funciona no celular, tablet e computador.</li></ul>
    </div></section>
    <CvFooter />
  </main>;
}
