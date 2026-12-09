import { CvHeader } from "@/components/cv-header";
import { CvFooter } from "@/components/cv-footer";
import { ProposalForm } from "@/components/proposal-form";
import { lerHref } from "@/lib/site";

export const metadata = { title: "Coonto Corporate — os clássicos já viveram o seu dilema" };

const obras = [
  { titulo: "O Alienista", autor: "Machado de Assis", tema: "Poder, métricas e quem tem coragem de questionar", status: "Disponível", img: "/ler/img/alienista/Casa Verde ao entardecer.jpg" },
  { titulo: "Dom Casmurro", autor: "Machado de Assis", tema: "Certeza sem prova: decidir pelo que parece", status: "Em produção", img: "" },
  { titulo: "Memórias de Martha", autor: "Júlia Lopes de Almeida", tema: "Mérito, oportunidade e quem fica para trás", status: "Em produção", img: "" },
];

export default function Corporate() {
  return <main className="cv cv-corp cv-claro">
    <CvHeader corporate />
    <section className="cv-hero cv-dark"><div className="cv-wrap cv-hero-in">
      <div><p className="cv-kicker">Coonto Corporate · para líderes</p><h1>Os clássicos já viveram <em>o seu dilema.</em></h1>
        <p className="cv-lead" style={{ marginTop: 24 }}>Seus líderes vivem uma obra clássica, decidem no lugar dos personagens e depois discutem, em grupo, o que essas escolhas dizem sobre o trabalho de vocês. Para empresas e para o serviço público. Tudo on-line.</p>
        <div className="cv-actions"><a className="cv-btn cv-btn-main" href="#proposta">Solicitar proposta</a><a className="cv-btn cv-btn-line" href={lerHref("alienista")}>Experimentar O Alienista</a></div>
        <p className="cv-note">Uma obra, cerca de 40 minutos por pessoa e uma conversa em grupo.</p></div>
      <figure className="cv-hero-art"><img src="/ler/img/alienista/u_s21.jpg" alt="O doutor Bacamarte diante da vila de Itaguaí" />
        <figcaption><strong>Quem decide o que é normal?</strong><span>O Alienista, de Machado de Assis</span></figcaption></figure>
    </div></section>

    <section className="cv-sec" id="como"><div className="cv-wrap">
      <div className="cv-sec-head"><p className="cv-kicker">Como funciona</p><h2>Ler, decidir e conversar.</h2>
        <p className="cv-lead">Ninguém é apontado. A história deixa o grupo falar de poder, regras e coragem sem falar de ninguém da sala.</p></div>
      <div className="cv-steps">
        <article className="cv-step"><h3>Cada líder vive a obra</h3><p>Cenas curtas com narração e vozes, no celular ou no computador. Nos momentos-chave, ele decide: confiar, questionar ou proteger.</p></article>
        <article className="cv-step"><h3>O mapa do grupo</h3><p>As escolhas viram um retrato de como o grupo decide: quantos confiaram, quantos questionaram, onde a maioria chegou. Nunca o caminho de uma pessoa.</p></article>
        <article className="cv-step"><h3>A conversa</h3><p>Uma sessão on-line de 60 a 90 minutos parte desse mapa: "por que a maioria de vocês confiou no doutor?". Ao final, o grupo recebe o resumo da conversa.</p></article>
      </div>
    </div></section>

    <section className="cv-sec cv-dark" id="exemplo"><div className="cv-wrap">
      <div className="cv-sec-head"><p className="cv-kicker">As obras</p><h2>Cada clássico abre uma conversa.</h2></div>
      <div className="cv-works">
        {obras.map(o => <article className={`cv-work${o.img ? "" : " cv-work-soon"}`} key={o.titulo}>
          {o.img && <img src={o.img} alt="" />}
          <div className="cv-work-body"><span className="cv-kicker">{o.status} · {o.autor}</span><h3>{o.titulo}</h3><p>{o.tema}</p>
            {o.img && <div className="cv-actions" style={{ marginTop: 8 }}><a className="cv-btn cv-btn-main cv-btn-small" href={lerHref("alienista")}>Experimentar</a></div>}</div></article>)}
      </div>
    </div></section>

    <section className="cv-sec"><div className="cv-wrap">
      <div className="cv-sec-head"><p className="cv-kicker">Para quem</p><h2>Empresas e serviço público.</h2></div>
      <div className="cv-plans">
        <div className="cv-plan"><h3>Empresas</h3><ul className="cv-list"><li>Desenvolvimento de líderes e gestores novos</li><li>Encontros de liderança e convenções</li><li>Cultura, valores e a forma como a empresa decide</li></ul></div>
        <div className="cv-plan"><h3>Serviço público</h3><ul className="cv-list"><li>Ética, uso do poder e respeito à regra</li><li>Atendimento ao cidadão</li><li>Chefias e equipes de prefeituras, secretarias e órgãos</li></ul></div>
      </div>
    </div></section>

    <section className="cv-sec-tight"><div className="cv-wrap"><div className="cv-cta">
      <div><h2>Sob medida para a sua organização.</h2><p>Tem um tema próprio, como uma mudança, uma meta nova ou um valor da casa? Criamos uma experiência personalizada com o mesmo método: história, decisões, mapa do grupo e conversa.</p></div>
      <div className="cv-actions" style={{ marginTop: 0 }}><a className="cv-btn cv-btn-main" href="#proposta">Conversar sobre um projeto</a></div>
    </div></div></section>

    <section className="cv-sec cv-dark" id="proposta"><div className="cv-wrap cv-split" style={{ alignItems: "start" }}>
      <div><p className="cv-kicker">Proposta</p><h2>Conte o tamanho do grupo e o tema.</h2><p className="cv-lead">Cada proposta é montada para a sua organização. Respondemos por e-mail.</p>
        <ul className="cv-list"><li>Grupos a partir de 8 líderes</li><li>Tudo on-line, no celular ou no computador</li><li>Obra do catálogo ou experiência sob medida</li></ul></div>
      <ProposalForm corporate />
    </div></section>
    <CvFooter />
  </main>;
}
