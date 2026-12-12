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
        <div className="cv-actions"><a className="cv-btn cv-btn-main" href="#proposta">Solicitar proposta</a><a className="cv-btn cv-btn-line" href={lerHref("lideranca")}>Experimentar O Alienista</a></div>
        <p className="cv-note">Uma obra, cerca de 15 minutos por pessoa e uma conversa em grupo.</p></div>
      <figure className="cv-hero-art"><img src="/ler/img/alienista/u_s21.jpg" alt="O doutor Bacamarte diante da vila de Itaguaí" />
        <figcaption><strong>Quem decide o que é normal?</strong><span>O Alienista, de Machado de Assis</span></figcaption></figure>
    </div></section>


    <section className="cv-sec"><div className="cv-wrap">
      <div className="cv-sec-head"><p className="cv-kicker">O que o mundo já faz</p><h2>As melhores escolas de liderança usam literatura e decisões.</h2>
        <p className="cv-lead">Não é moda. É assim que algumas das instituições mais respeitadas do mundo formam líderes.</p></div>
      <div className="cv-refs">
        <article><strong>Harvard Business School</strong><span>EUA</span><p>Uma disciplina de MBA usa romances e contos, de Sófocles a Conrad, no lugar de estudos de caso para discutir o caráter do líder.</p></article>
        <article><strong>Aspen Institute</strong><span>EUA</span><p>Executivos passam uma semana discutindo textos clássicos com um moderador. O seminário custa US$ 14.450 por pessoa.</p></article>
        <article><strong>INSEAD</strong><span>França</span><p>Lançou cenários interativos para executivos que mudam conforme as decisões de cada participante.</p></article>
        <article><strong>Wharton</strong><span>EUA</span><p>Um laboratório inteiro dedicado a ensinar com narrativa, jogo e simulação.</p></article>
      </div>
      <p className="cv-fine">Exemplos públicos de cada instituição. O Coonto não tem vínculo com elas.</p>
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


    <section className="cv-sec cv-dark"><div className="cv-wrap">
      <div className="cv-sec-head"><p className="cv-kicker">Por que funciona</p><h2>Quem decide, aprende. Quem conversa, muda.</h2>
        <p className="cv-lead">Uma revisão de 65 estudos com mais de 6 mil adultos comparou quem aprendeu decidindo em simulações com quem aprendeu de outro jeito.</p></div>
      <div className="cv-nums">
        <div><b>+20%</b><span>de confiança para agir</span></div>
        <div><b>+14%</b><span>de saber fazer na prática</span></div>
        <div><b>+9%</b><span>de lembrança depois</span></div>
      </div>
      <p className="cv-fine">Sitzmann (2011), Personnel Psychology. O mesmo estudo mostra que o ganho só aparece quando a pessoa decide de verdade e o grupo conversa depois, que é exatamente o método do Coonto.</p>
    </div></section>
    <section className="cv-sec" id="exemplo"><div className="cv-wrap">
      <div className="cv-sec-head"><p className="cv-kicker">As obras</p><h2>Cada clássico abre uma conversa.</h2></div>
      <div className="cv-works">
        {obras.map(o => <article className={`cv-work${o.img ? "" : " cv-work-soon"}`} key={o.titulo}>
          {o.img && <img src={o.img} alt="" />}
          <div className="cv-work-body"><span className="cv-kicker">{o.status} · {o.autor}</span><h3>{o.titulo}</h3><p>{o.tema}</p>
            {o.img && <div className="cv-actions" style={{ marginTop: 8 }}><a className="cv-btn cv-btn-main cv-btn-small" href={lerHref("lideranca")}>Experimentar</a></div>}</div></article>)}
      </div>
    </div></section>


    <section className="cv-sec cv-dark" id="relatorio"><div className="cv-wrap">
      <div className="cv-sec-head"><p className="cv-kicker">O que a organização recebe</p><h2>Um retrato de como o seu grupo decide.</h2>
        <p className="cv-lead">As decisões de cada pessoa viram um mapa do grupo, sem identificar ninguém. É a base da conversa e da medição em 90 dias.</p></div>
      <div className="cv-viz">
        <div className="cv-viz-card"><small>Índice de silêncio</small>
          <svg viewBox="0 0 120 72" className="cv-gauge" aria-hidden="true"><path d="M10 62 A50 50 0 0 1 110 62" fill="none" stroke="#24345f" strokeWidth="12" strokeLinecap="round" /><path d="M10 62 A50 50 0 0 1 63.1 12.1" fill="none" stroke="#ffcf5a" strokeWidth="12" strokeLinecap="round" /></svg>
          <b className="cv-viz-big">52%</b><p>das decisões em que os líderes não questionaram a autoridade técnica.</p></div>
        <div className="cv-viz-card"><small>Como o grupo decide</small>
          <svg viewBox="0 0 120 120" className="cv-donut" aria-hidden="true"><circle cx="60" cy="60" r="40" fill="none" stroke="#ffcf5a" strokeWidth="18" strokeDasharray="55.3 196.0" strokeDashoffset="0.0" transform="rotate(-90 60 60)" /><circle cx="60" cy="60" r="40" fill="none" stroke="#3fe0a8" strokeWidth="18" strokeDasharray="120.6 130.7" strokeDashoffset="-55.3" transform="rotate(-90 60 60)" /><circle cx="60" cy="60" r="40" fill="none" stroke="#8b8fd6" strokeWidth="18" strokeDasharray="75.4 175.9" strokeDashoffset="-175.9" transform="rotate(-90 60 60)" /></svg>
          <ul className="cv-legend"><li><i style={{ background: "#ffcf5a" }} /><b>22%</b> confiou na autoridade</li><li><i style={{ background: "#3fe0a8" }} /><b>48%</b> questionou</li><li><i style={{ background: "#8b8fd6" }} /><b>30%</b> protegeu-se</li></ul></div>
        <div className="cv-viz-card"><small>Onde está o ponto cego</small>
          <div className="cv-hbars">
            <div><span>deixariam uma decisão técnica sem ninguém acompanhando</span><i><u style={{ width: "56%" }} /></i><b>5 de 9</b></div>
            <div><span>aceitariam calados um critério novo imposto por um especialista</span><i><u style={{ width: "44%" }} /></i><b>4 de 9</b></div>
            <div><span>trocariam de lado quando o poder muda de mão</span><i><u style={{ width: "44%" }} /></i><b>4 de 9</b></div>
          </div></div>
        <div className="cv-viz-card"><small>Hoje e no dia 90</small>
          <div className="cv-cols">
            <div><em>Questiona</em><div className="cv-colpair"><span style={{ height: "30%" }} className="cv-c0"><b>30%</b></span><span style={{ height: "55%" }} className="cv-c1"><b>55%</b></span></div></div>
            <div><em>Silêncio</em><div className="cv-colpair"><span style={{ height: "70%" }} className="cv-c2"><b>70%</b></span><span style={{ height: "45%" }} className="cv-c1"><b>45%</b></span></div></div>
          </div><p className="cv-viz-note"><span className="cv-dot cv-c0" />hoje <span className="cv-dot cv-c1" />dia 90</p></div>
      </div>
      <p className="cv-fine">Exemplo com dados ilustrativos de um grupo de 9 líderes. Cada organização recebe o próprio relatório, com laudo técnico e referências, em PDF.</p>
      <div className="cv-actions" style={{ marginTop: 18 }}><a className="cv-btn cv-btn-main" href={lerHref("lideranca")}>Experimentar e ver o relatório</a></div>
    </div></section>

    <section className="cv-sec"><div className="cv-wrap">
      <div className="cv-sec-head"><p className="cv-kicker">Só o Coonto</p><h2>O método das grandes escolas, em português, para todos os níveis.</h2></div>
      <div className="cv-uniq">
        <div><b>Clássicos brasileiros</b><span>Machado de Assis, Júlia Lopes de Almeida e outros, em cenas com narração e vozes. Um catálogo que os fornecedores estrangeiros não têm.</span></div>
        <div><b>O mapa do grupo</b><span>As decisões viram um retrato de como o seu grupo decide. Sem expor ninguém: só o desenho do grupo.</span></div>
        <div><b>Para qualquer pessoa</b><span>Funciona para a diretoria e para a equipe da ponta: cenas curtas, voz e celular, sem exigir hábito de leitura.</span></div>
        <div><b>Sem viagem, sem semana parada</b><span>Cerca de 15 minutos por pessoa e uma conversa on-line. O grupo não sai do trabalho.</span></div>
      </div>
      <table className="cv-compare"><thead><tr><th></th><th>Seminário de clássicos tradicional</th><th>Coonto Corporate</th></tr></thead><tbody>
        <tr><td>Formato</td><td>Presencial, uma semana</td><td>On-line, cerca de 15 min por pessoa + 1 conversa</td></tr>
        <tr><td>Grupo</td><td>15 a 20 executivos</td><td>De 8 líderes a uma organização inteira</td></tr>
        <tr><td>Idioma e obras</td><td>Inglês, textos clássicos ocidentais</td><td>Português, clássicos brasileiros</td></tr>
        <tr><td>O que fica</td><td>A experiência de quem foi</td><td>O mapa de decisões do grupo e o resumo da conversa</td></tr>
        <tr><td>Investimento</td><td>US$ 14.450 por pessoa</td><td>Uma fração disso, por grupo</td></tr>
      </tbody></table>
      <p className="cv-fine">Referência: Aspen Executive Seminar 2027.</p>
    </div></section>
    <section className="cv-sec"><div className="cv-wrap">
      <div className="cv-sec-head"><p className="cv-kicker">Para quem</p><h2>Empresas e serviço público.</h2></div>
      <div className="cv-plans">
        <div className="cv-plan"><h3>Empresas</h3><ul className="cv-list"><li>Desenvolvimento de líderes e gestores novos</li><li>Encontros de liderança e convenções</li><li>Cultura, valores e a forma como a empresa decide</li></ul></div>
        <div className="cv-plan"><h3>Serviço público</h3><ul className="cv-list"><li>Ética, uso do poder e respeito à regra</li><li>Atendimento ao cidadão</li><li>Chefias e equipes de prefeituras, secretarias e órgãos</li></ul></div>
      </div>
    </div></section>

    <section className="cv-sec" id="formatos"><div className="cv-wrap">
      <div className="cv-sec-head"><p className="cv-kicker">Formatos</p><h2>Três jeitos de começar. Todos ajustáveis.</h2>
        <p className="cv-lead">São modelos sugeridos. O número de pessoas, as obras, a duração e o formato da conversa são combinados com a sua organização.</p></div>
      <div className="cv-plans cv-plans-3">
        <div className="cv-plan"><span className="cv-plan-tag">Piloto</span><h3>Para conhecer o método</h3>
          <ul className="cv-list"><li>Uma turma de líderes</li><li>Uma obra do catálogo</li><li>Conversa ao vivo de 60 a 90 minutos</li><li>Relatório da organização com o mapa do grupo</li></ul>
          <a className="cv-btn cv-btn-line" href="#proposta">Pedir proposta</a></div>
        <div className="cv-plan cv-plan-hl"><span className="cv-plan-tag">Programa de 90 dias</span><h3>Para medir a mudança</h3>
          <ul className="cv-list"><li>Tudo do piloto</li><li>3 práticas para o grupo, cada uma com um responsável</li><li>Pulso da equipe no dia 60</li><li>Nova obra no dia 90 e relatório de antes e depois</li></ul>
          <a className="cv-link" href="#programa">Ver o passo a passo →</a>
          <a className="cv-btn cv-btn-main" href="#proposta">Pedir proposta</a></div>
        <div className="cv-plan"><span className="cv-plan-tag">Trilha com certificado</span><h3>Para formar líderes</h3>
          <ul className="cv-list"><li>Várias obras ao longo do ano, cada uma com um tema de liderança</li><li>Uma conversa por obra</li><li>Certificado individual para quem cumpre a trilha</li><li>Relatório da evolução do grupo</li></ul>
          <a className="cv-btn cv-btn-line" href="#proposta">Pedir proposta</a></div>
      </div>
      <p className="cv-fine">A conversa pode ser conduzida pela equipe do Coonto ou por quem a sua organização indicar, on-line ou presencial.</p>
    </div></section>

    <section className="cv-sec" id="programa"><div className="cv-wrap">
      <div className="cv-sec-head"><p className="cv-kicker">Programa de 90 dias</p><h2>O que acontece, semana a semana.</h2>
        <p className="cv-lead">O programa mede se o jeito de decidir do grupo muda. Cada etapa tem um responsável, um tempo combinado e uma entrega para o RH.</p></div>
      <ol className="cv-prog">
        <li><div className="cv-prog-when">Semana 0</div><h3>Alinhamento</h3><p>Reunião on-line com o RH para definir o tema, o grupo, as datas e o indicador da casa que vai ser acompanhado. As equipes dos líderes respondem o pulso inicial: 5 perguntas, anônimas.</p><dl><dt>Quem e quanto tempo</dt><dd>RH e Coonto · 60 min</dd><dt>Entrega</dt><dd>Plano do programa com datas</dd></dl></li>
        <li><div className="cv-prog-when">Semana 1</div><h3>Experiência</h3><p>Cada líder vive a obra sozinho, no celular ou no computador, quando quiser, dentro de 5 dias úteis. As decisões de todos formam o mapa do grupo.</p><dl><dt>Quem e quanto tempo</dt><dd>Líderes · cerca de 15 min</dd><dt>Entrega</dt><dd>Relatório da organização com laudo técnico</dd></dl></li>
        <li><div className="cv-prog-when">Semana 2</div><h3>Conversa ao vivo</h3><p>O mediador conduz o grupo pelo próprio mapa: onde decide bem, onde se cala. O grupo escolhe 3 práticas, cada uma com um responsável e um prazo.</p><dl><dt>Quem e quanto tempo</dt><dd>Líderes e mediador · 60 a 90 min</dd><dt>Entrega</dt><dd>Registro das 3 práticas e dos responsáveis</dd></dl></li>
        <li><div className="cv-prog-when">Dias 15 a 60</div><h3>Prática</h3><p>As 3 práticas entram na rotina. A cada 15 dias, um lembrete curto com a prática da vez. No dia 30, o mediador revisa com o RH e os responsáveis o que funciona e o que ajustar.</p><dl><dt>Quem e quanto tempo</dt><dd>Responsáveis e RH · 30 min no dia 30</dd><dt>Entrega</dt><dd>Ajustes das práticas</dd></dl></li>
        <li><div className="cv-prog-when">Dia 60</div><h3>Pulso da equipe</h3><p>As equipes respondem de novo as mesmas 5 perguntas do início. É a visão de quem é liderado, não só do líder.</p><dl><dt>Quem e quanto tempo</dt><dd>Equipes · 3 min</dd><dt>Entrega</dt><dd>Pulso do dia 0 comparado com o do dia 60</dd></dl></li>
        <li><div className="cv-prog-when">Dia 90</div><h3>Nova obra e encerramento</h3><p>Os líderes vivem uma nova obra com dilemas equivalentes. No encontro final, o grupo vê o antes e o depois e decide o que manter.</p><dl><dt>Quem e quanto tempo</dt><dd>Líderes · 15 min + 60 min</dd><dt>Entrega</dt><dd>Relatório comparativo em PDF</dd></dl></li>
      </ol>
      <div className="cv-prog-time">
        <div><b>cerca de 3 horas</b><span>de cada líder, em 90 dias, fora a prática no dia a dia</span></div>
        <div><b>cerca de 4 horas</b><span>do RH: alinhamento, revisão do dia 30 e encerramento</span></div>
        <div><b>6 minutos</b><span>de cada pessoa das equipes: o pulso no início e no dia 60</span></div>
        <div><b>4 entregas</b><span>relatório inicial, registro das práticas, pulso comparado e relatório final</span></div>
      </div>
      <p className="cv-fine">Datas, tamanho do grupo e formato dos encontros são combinados com a sua organização. Nenhuma resposta individual é mostrada ao RH: só o desenho do grupo.</p>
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
    <CvFooter linha="corporate" />
  </main>;
}
