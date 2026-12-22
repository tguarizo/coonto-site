import { seo } from "@/lib/seo";
import { CvHeader } from "@/components/cv-header";
import { CvFooter } from "@/components/cv-footer";
import { lerHref } from "@/lib/site";

export const metadata = seo({ linha: "corporate", caminho: "/experimentar", titulo: "Experimentar O Alienista — Coonto Corporate", descricao: "Uma degustação de cerca de 15 minutos da edição Liderança de O Alienista, com 3 decisões e um relatório de exemplo no fim." });

export default function Experimentar() {
  const corp = process.env.CORPORATE_DOMAIN;
  const proposta = corp ? "/#proposta" : "/corporate#proposta";
  return <main className="cv cv-corp cv-claro">
    <CvHeader corporate atual={corp ? "/experimentar" : "/corporate/experimentar"} />

    <section className="cv-hero cv-dark"><div className="cv-wrap cv-hero-in">
      <div><p className="cv-kicker">Degustação · O Alienista, edição Liderança</p>
        <h1>Antes de propor aos seus líderes, <em>viva você.</em></h1>
        <p className="cv-lead" style={{ marginTop: 24 }}>Em cerca de 15 minutos, você entra em Itaguaí, decide no lugar de quem podia frear o doutor Bacamarte e, no fim, vê como seria o retrato de um grupo.</p>
        <div className="cv-actions"><a className="cv-btn cv-btn-main" href={lerHref("lideranca")}>Começar a degustação</a><a className="cv-btn cv-btn-line" href={proposta}>Solicitar proposta</a></div>
        <p className="cv-note">Sem cadastro. Use fone de ouvido ou o som ligado: há narração e vozes.</p></div>
      <figure className="cv-hero-art"><img src="/ler/img/alienista/u_s21.jpg" alt="O doutor Bacamarte diante da vila de Itaguaí" />
        <figcaption><strong>Quem freia o especialista?</strong><span>O Alienista, de Machado de Assis</span></figcaption></figure>
    </div></section>

    <section className="cv-sec"><div className="cv-wrap">
      <div className="cv-sec-head"><p className="cv-kicker">O que vai acontecer</p><h2>Quatro passos, do começo ao relatório.</h2></div>
      <div className="cv-steps cv-steps-4">
        <article className="cv-step"><h3>Sua empresa</h3><p>O player pede só o nome da empresa ou do órgão, para montar o relatório de exemplo.</p></article>
        <article className="cv-step"><h3>A história</h3><p>Cenas curtas com narração e as vozes dos personagens, no celular ou no computador.</p></article>
        <article className="cv-step"><h3>3 decisões</h3><p>Em cada uma, três caminhos e nenhum certo. Depois, a consequência e o que Machado fez.</p></article>
        <article className="cv-step"><h3>O relatório</h3><p>Suas escolhas somadas às de 8 participantes simulados, como a empresa recebe no dia 11.</p></article>
      </div>
    </div></section>

    <section className="cv-sec cv-dark"><div className="cv-wrap">
      <div className="cv-sec-head"><p className="cv-kicker">Degustação e edição completa</p><h2>O que você prova e o que a turma vive.</h2></div>
      <table className="cv-compare"><thead><tr><th></th><th>Degustação</th><th>Edição completa (a turma)</th></tr></thead><tbody>
        <tr><td>Tempo</td><td>Cerca de 15 minutos</td><td>Cerca de 2 horas, em sessões</td></tr>
        <tr><td>Decisões</td><td>3</td><td>17</td></tr>
        <tr><td>Relatório</td><td>Exemplo, com participantes simulados</td><td>Retrato real do grupo no dia 11 e relatório final no dia 35</td></tr>
        <tr><td>Depois da obra</td><td>—</td><td>3 práticas de 5 minutos, uma por semana</td></tr>
        <tr><td>Acesso</td><td>Aberto, sem cadastro</td><td>Link pessoal para cada líder</td></tr>
      </tbody></table>
      <p className="cv-fine">Quem for responsável pela turma pode viver a edição completa antes dos líderes, num link próprio que não entra no retrato.</p>
      <div className="cv-actions" style={{ marginTop: 18 }}><a className="cv-btn cv-btn-main" href={lerHref("lideranca")}>Começar a degustação</a></div>
    </div></section>

    <CvFooter linha="corporate" foraDaLanding />
  </main>;
}
