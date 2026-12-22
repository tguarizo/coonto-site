import { seo } from "@/lib/seo";
import { CvHeader } from "@/components/cv-header";
import { CvFooter } from "@/components/cv-footer";
import { lerHref } from "@/lib/site";

export const metadata = seo({ linha: "literatura", caminho: "/alunos", titulo: "Coonto para alunos — clássicos do vestibular de um jeito que fica", descricao: "Entenda as obras do vestibular vivendo a história: você decide no lugar dos personagens e lê os trechos que caem na prova." });

export default function Alunos() {
  return <main className="cv cv-claro">
    <CvHeader atual="/alunos" />
    <section className="cv-hero cv-dark"><div className="cv-wrap cv-hero-in">
      <div><p className="cv-kicker">Para alunos e famílias</p><h1>O livro do vestibular, <em>sem travar na página 10.</em></h1>
        <p className="cv-lead" style={{ marginTop: 24 }}>No Coonto você vive a história, toma decisões no lugar dos personagens e entende o que o autor quis dizer. Depois, é só voltar ao livro com tudo na cabeça.</p>
        <div className="cv-actions"><a className="cv-btn cv-btn-main" href={lerHref("alienista")}>Experimentar agora</a><a className="cv-btn cv-btn-line" href="/licencas">Ver licenças</a></div></div>
      <div className="cv-video"><video src="/videos/depois-da-aula.mp4" controls playsInline preload="metadata" poster="/images/leitores.png" /></div>
    </div></section>
    <section className="cv-sec"><div className="cv-wrap cv-split">
      <div><p className="cv-kicker">Por que funciona</p><h2>Quem decide, lembra.</h2>
        <ul className="cv-list">
          <li>Cada capítulo vira cenas curtas, com narração e a voz dos personagens.</li>
          <li>Os trechos originais aparecem no momento certo, para você reconhecer na prova.</li>
          <li>Suas escolhas levam a finais diferentes, e você compara com o final do autor.</li>
          <li>Funciona no celular, no ônibus, no intervalo: continue de onde parou.</li>
        </ul></div>
      <div className="cv-plans" style={{ gridTemplateColumns: "1fr" }}>
        <div className="cv-plan cv-plan-hl"><span className="cv-plan-tag">Passe Vestibular</span><h3>Todas as obras até a última prova</h3><p>Um passe só, para todos os vestibulares, um pouco mais barato que o Anual.</p><a className="cv-btn cv-btn-main" href="/licencas">Conhecer as licenças</a></div>
      </div>
    </div></section>
    <CvFooter />
  </main>;
}
