import { seo } from "@/lib/seo";
import { CvHeader } from "@/components/cv-header";
import { CvFooter } from "@/components/cv-footer";
import { ProposalForm } from "@/components/proposal-form";
import { lerHref } from "@/lib/site";

export const metadata = seo({ linha: "literatura", caminho: "/escolas", titulo: "Coonto para escolas, redes e governo", descricao: "Clássicos da literatura em história interativa para a sala de aula: acompanhamento do professor, relatórios da turma e licenças institucionais." });

export default function Escolas() {
  return <main className="cv cv-claro">
    <CvHeader atual="/escolas" />
    <section className="cv-hero cv-dark"><div className="cv-wrap cv-hero-in">
      <div><p className="cv-kicker">Para escolas e professores</p><h1>Sua turma lendo os clássicos <em>de verdade.</em></h1>
        <p className="cv-lead" style={{ marginTop: 24 }}>O aluno entra na obra, decide e entende. O professor acompanha a turma, propõe atividades e leva para a aula as decisões que a história provoca.</p>
        <div className="cv-actions"><a className="cv-btn cv-btn-main" href="#proposta">Solicitar proposta</a><a className="cv-btn cv-btn-line" href={lerHref("alienista")}>Ver uma obra</a></div></div>
      <div className="cv-video"><video src="/videos/na-escola.mp4" controls playsInline preload="metadata" poster="/images/educadores.png" /></div>
    </div></section>
    <section className="cv-sec"><div className="cv-wrap">
      <div className="cv-sec-head"><p className="cv-kicker">O que a escola recebe</p><h2>Tudo para a obra virar aula.</h2></div>
      <div className="cv-steps">
        <article className="cv-step"><h3>Painel do professor</h3><p>Turmas, alunos, atividades e devolutiva num só lugar.</p></article>
        <article className="cv-step"><h3>Gestão da escola</h3><p>A coordenação distribui as vagas da licença entre turmas e alunos, e acompanha o uso.</p></article>
        <article className="cv-step"><h3>Debate em aula</h3><p>Cada obra traz os pontos de decisão e os trechos originais, prontos para discutir com a turma.</p></article>
      </div>
    </div></section>
    <section className="cv-sec cv-dark" id="redes"><div className="cv-wrap">
      <div className="cv-sec-head"><p className="cv-kicker">Licença institucional</p><h2>De uma turma a uma rede inteira.</h2><p className="cv-lead">A licença é contada por aluno ativo, por ano letivo. A mesma conta vale para um piloto com uma turma ou para todas as escolas de uma secretaria.</p></div>
      <div className="cv-inst">
        <div><strong>Turma</strong><span>Piloto com uma sala, para a escola conhecer antes de ampliar.</span></div>
        <div><strong>Escola</strong><span>Todos os alunos que a escola quiser, com painel do professor e da coordenação.</span></div>
        <div><strong>Rede</strong><span>A mantenedora distribui as vagas entre as escolas e vê o conjunto.</span></div>
        <div><strong>Governo</strong><span>Secretarias de educação, com contrato e vagas distribuídas por escola.</span></div>
      </div>
    </div></section>
    <section className="cv-sec" id="proposta"><div className="cv-wrap cv-split" style={{ alignItems: "start" }}>
      <div><p className="cv-kicker">Proposta</p><h2>Conte o tamanho, nós montamos a proposta.</h2><p className="cv-lead">O valor depende do número de alunos e do período. Preencha e respondemos por e-mail.</p></div>
      <ProposalForm initialKind="escola" />
    </div></section>
    <CvFooter />
  </main>;
}
