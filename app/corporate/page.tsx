import { seo, organizacao, urlPublica } from "@/lib/seo";
import { JsonLd } from "@/components/json-ld";
import { CvHeader } from "@/components/cv-header";
import { CvFooter } from "@/components/cv-footer";
import { ProposalForm } from "@/components/proposal-form";

export const metadata = seo({ linha: "corporate", caminho: "/", titulo: "Coonto Corporate — simulador de decisões para líderes", descricao: "Capacitação de líderes em forma de simulação: cada líder decide dentro de uma obra clássica, leva três práticas para o dia a dia e a empresa recebe o retrato do grupo e evidência para o PGR da NR-1." });

const obras = [
  { titulo: "O Alienista", autor: "Machado de Assis", tema: "Poder, métricas e quem tem coragem de questionar", status: "Disponível", img: "/ler/img/alienista/Casa Verde ao entardecer.jpg" },
  { titulo: "Dom Casmurro", autor: "Machado de Assis", tema: "Certeza sem prova: decidir pelo que parece", status: "Em produção", img: "" },
  { titulo: "Memórias de Martha", autor: "Júlia Lopes de Almeida", tema: "Mérito, oportunidade e quem fica para trás", status: "Em produção", img: "" },
];

const FAQ: [string, string][] = [
  [
    "Vocês entregam um diagnóstico?",
    "Não. Entregamos o retrato do grupo, no dia 11, e o relatório final, no dia 35. Eles mostram como os seus líderes decidem diante da autoridade, do silêncio e da voz da equipe, numa situação simulada. Não é diagnóstico psicológico nem avaliação individual."
  ],
  [
    "O que a empresa recebe no fim do ciclo?",
    "O relatório final, em PDF: participação, as posturas do grupo na obra e nas práticas, pontos de atenção, uma nota técnica com o método e as referências, uma seção para o PGR e a recomendação do próximo nível. Cada líder que concluir recebe um certificado com carga horária."
  ],
  [
    "Consigo ver o resultado de cada líder?",
    "Não. Você vê em que etapa cada um está e quem está atrasado, mas nunca o que cada pessoa respondeu. Os resultados são sempre do grupo, e nenhum dado aparece para grupos com menos de 5 pessoas. Cada líder vê o próprio perfil."
  ],
  [
    "O que os líderes fazem depois da obra?",
    "Três práticas, uma por semana, de cerca de 5 minutos cada. São situações de trabalho no mesmo formato da obra, escolhidas pela postura que mais apareceu nas decisões de cada um: custo do silêncio, confiança com acompanhamento ou questionar sem travar."
  ],
  [
    "Quanto tempo meus líderes vão gastar?",
    "Cerca de 2 horas na obra, em várias sessões ao longo de dez dias, e cerca de 15 minutos nas três práticas. Ninguém sai do trabalho."
  ],
  [
    "Isso atende a NR-1?",
    "O Coonto pode ser uma das medidas de capacitação de lideranças do seu plano de ação, e o relatório final traz uma seção pronta para o PGR. Ele não é uma avaliação de riscos psicossociais, não substitui o profissional de SST e, sozinho, não garante a conformidade."
  ],
  [
    "Vocês garantem mudança de comportamento?",
    "Não prometemos isso. O relatório final mostra o que se manteve e o que mudou entre a obra e as práticas, com o aviso de que não é garantia de mudança de comportamento."
  ],
  [
    "Quantas pessoas cabem numa turma?",
    "A partir de 6 líderes, com até 20 por turma recomendados. Acima disso, dividimos em turmas de 10 a 15."
  ],
  [
    "Quanto custa?",
    "O valor é por participante, com mínimo de 6, e a vaga da pessoa responsável não é cobrada. Enviamos a proposta com o valor para o tamanho da sua turma. O pagamento é por PIX ou boleto."
  ],
  [
    "Eu, responsável, preciso viver a obra?",
    "Não é obrigatório, mas recomendamos. Na proposta você escolhe: viver antes da turma, num link próprio que não entra no retrato, ou junto com os líderes."
  ],
  [
    "Qual a diferença para um treinamento ou uma palestra?",
    "Na palestra o líder ouve. No Coonto ele decide, vê a consequência e depois pratica em situações de trabalho. E a empresa recebe o retrato de como o grupo decide, o que uma palestra não entrega."
  ],
  [
    "Precisa instalar alguma coisa?",
    "Não. Cada líder recebe um link pessoal e usa no celular ou no computador."
  ],
  [
    "E a LGPD?",
    "Os dados ficam no Brasil e seguem a LGPD. Os participantes são informados no primeiro acesso de que a empresa vê só os resultados do grupo."
  ],
  [
    "E depois dos 35 dias?",
    "O relatório final recomenda a próxima obra para o ponto cego do grupo. Ela começa pelo menos um mês depois, com proposta própria e sem renovação automática."
  ]
];

export default function Corporate() {
  const nr1 = process.env.CORPORATE_DOMAIN ? "/nr-1" : "/corporate/nr-1";
  const exp = process.env.CORPORATE_DOMAIN ? "/experimentar" : "/corporate/experimentar";
  return <main className="cv cv-corp cv-claro">
    <JsonLd data={[organizacao("corporate"),
      { "@context": "https://schema.org", "@type": "WebSite", name: "Coonto Corporate", url: urlPublica("corporate", "/"), inLanguage: "pt-BR" },
      { "@context": "https://schema.org", "@type": "Service", name: "Coonto Corporate — ciclo de 35 dias", serviceType: "Desenvolvimento de lideranças", provider: { "@type": "Organization", name: "Coonto" }, areaServed: "BR", url: urlPublica("corporate", "/"),
        description: "Cada líder vive uma obra clássica completa, decide no lugar dos personagens e faz três práticas em situações de trabalho. A empresa recebe o retrato do grupo no dia 11 e o relatório final no dia 35." },
      { "@context": "https://schema.org", "@type": "FAQPage", mainEntity: FAQ.map(([q, a]) => ({ "@type": "Question", name: q, acceptedAnswer: { "@type": "Answer", text: a } })) }]} />
    <CvHeader corporate />
    <section className="cv-hero cv-dark"><div className="cv-wrap cv-hero-in">
      <div><p className="cv-kicker">Coonto Corporate · capacitação de líderes</p><h1>Um simulador de decisões <em>para os seus líderes.</em></h1>
        <p className="cv-lead" style={{ marginTop: 24 }}>Seus líderes decidem no lugar dos personagens de um clássico, diante de dilemas que toda empresa conhece: <strong>pressão por resultado, uso do poder, discordar ou ficar calado</strong>. Depois, enfrentam <strong>três situações</strong> de trabalho no mesmo formato, <strong>uma por semana</strong>, escolhidas pelo jeito como cada um decidiu na obra.</p>
        <p className="cv-hero-para">A empresa recebe:</p>
        <ul className="cv-hero-ganhos">
          <li><strong>O retrato de como o grupo decide</strong>, no dia 11, sem identificar ninguém</li>
          <li><strong>O relatório final</strong>, no dia 35: as posturas do grupo na obra e no trabalho e os pontos de atenção</li>
          <li><strong>Evidência de capacitação</strong> de lideranças para o PGR da NR-1, com certificado para cada líder</li>
        </ul>
        <div className="cv-actions"><a className="cv-btn cv-btn-main" href="#proposta">Solicitar proposta</a><a className="cv-btn cv-btn-line" href={exp}>Experimentar 15 minutos</a></div>
        <p className="cv-note">Cerca de 2 horas por líder na obra, on-line e em sessões, e 15 minutos nas três situações. Ninguém sai do trabalho.</p>
        <p className="cv-note" style={{ marginTop: 6 }}>Por que um clássico? Ninguém se defende de um personagem: diante do doutor Bacamarte, o líder responde o que faria de verdade, não o que o chefe quer ouvir.</p></div>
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
      <div className="cv-sec-head"><p className="cv-kicker">Como funciona</p><h2>Viver, decidir e praticar.</h2>
        <p className="cv-lead">Ninguém é apontado. A história põe o líder diante de poder, regras e coragem sem falar de ninguém da sala.</p></div>
      <div className="cv-steps">
        <article className="cv-step"><h3>Cada líder vive a obra</h3><p>A edição completa, em cenas curtas com narração e vozes, no celular ou no computador. São 17 decisões, cada uma com três caminhos e nenhum certo. Cerca de 2 horas, em várias sessões.</p></article>
        <article className="cv-step"><h3>O retrato do grupo</h3><p>No dia 11, as escolhas viram um retrato de como o grupo decide: quantos confiaram, quantos questionaram, onde estão os pontos cegos. Nunca o caminho de uma pessoa.</p></article>
        <article className="cv-step"><h3>As práticas</h3><p>Cada líder recebe três situações de trabalho, uma por semana, de cerca de 5 minutos, escolhidas pela postura que mais apareceu nas suas decisões. No dia 35, o relatório final fecha o ciclo.</p></article>
      </div>
    </div></section>


    <section className="cv-sec cv-dark"><div className="cv-wrap">
      <div className="cv-sec-head"><p className="cv-kicker">Por que funciona</p><h2>Quem decide, aprende.</h2>
        <p className="cv-lead">Uma revisão de 65 estudos com mais de 6 mil adultos comparou quem aprendeu decidindo em simulações com quem aprendeu de outro jeito.</p></div>
      <div className="cv-nums">
        <div><b>+20%</b><span>de confiança para agir</span></div>
        <div><b>+14%</b><span>de saber fazer na prática</span></div>
        <div><b>+9%</b><span>de lembrança depois</span></div>
      </div>
      <p className="cv-fine">Sitzmann (2011), Personnel Psychology. O mesmo estudo mostra que o ganho é maior quando a pessoa decide de verdade e a simulação vem junto com outras formas de aprender. Por isso o Coonto combina a obra com as práticas.</p>
    </div></section>
    <section className="cv-sec" id="exemplo"><div className="cv-wrap">
      <div className="cv-sec-head"><p className="cv-kicker">As obras</p><h2>Cada clássico, um dilema de liderança.</h2></div>
      <div className="cv-works">
        {obras.map(o => <article className={`cv-work${o.img ? "" : " cv-work-soon"}`} key={o.titulo}>
          {o.img && <img src={o.img} alt="" />}
          <div className="cv-work-body"><span className="cv-kicker">{o.status} · {o.autor}</span><h3>{o.titulo}</h3><p>{o.tema}</p>
            {o.img && <div className="cv-actions" style={{ marginTop: 8 }}><a className="cv-btn cv-btn-main cv-btn-small" href={exp}>Experimentar</a></div>}</div></article>)}
      </div>
    </div></section>


    <section className="cv-sec cv-dark" id="relatorio"><div className="cv-wrap">
      <div className="cv-sec-head"><p className="cv-kicker">O que a organização recebe</p><h2>Um retrato de como o seu grupo decide.</h2>
        <p className="cv-lead">As decisões de cada pessoa viram um retrato do grupo, sem identificar ninguém. O retrato chega no dia 11; o relatório final, no dia 35.</p></div>
      <div className="cv-viz">
        <div className="cv-viz-card"><small>Índice de silêncio</small>
          <svg viewBox="0 0 120 72" className="cv-gauge" aria-hidden="true"><path d="M10 62 A50 50 0 0 1 110 62" fill="none" stroke="#363636" strokeWidth="12" strokeLinecap="round" /><path d="M10 62 A50 50 0 0 1 63.1 12.1" fill="none" stroke="#c9a227" strokeWidth="12" strokeLinecap="round" /></svg>
          <b className="cv-viz-big">52%</b><p>das decisões em que os líderes não questionaram a autoridade técnica.</p></div>
        <div className="cv-viz-card"><small>Como o grupo decide</small>
          <svg viewBox="0 0 120 120" className="cv-donut" aria-hidden="true"><circle cx="60" cy="60" r="40" fill="none" stroke="#c9a227" strokeWidth="18" strokeDasharray="55.3 196.0" strokeDashoffset="0.0" transform="rotate(-90 60 60)" /><circle cx="60" cy="60" r="40" fill="none" stroke="#f2f2f2" strokeWidth="18" strokeDasharray="120.6 130.7" strokeDashoffset="-55.3" transform="rotate(-90 60 60)" /><circle cx="60" cy="60" r="40" fill="none" stroke="#8a8a8a" strokeWidth="18" strokeDasharray="75.4 175.9" strokeDashoffset="-175.9" transform="rotate(-90 60 60)" /></svg>
          <ul className="cv-legend"><li><i style={{ background: "#c9a227" }} /><b>22%</b> confiou na autoridade</li><li><i style={{ background: "#f2f2f2" }} /><b>48%</b> questionou</li><li><i style={{ background: "#8a8a8a" }} /><b>30%</b> protegeu-se</li></ul></div>
        <div className="cv-viz-card"><small>Onde está o ponto cego</small>
          <div className="cv-hbars">
            <div><span>deixariam uma decisão técnica sem ninguém acompanhando</span><i><u style={{ width: "56%" }} /></i><b>5 de 9</b></div>
            <div><span>aceitariam calados um critério novo imposto por um especialista</span><i><u style={{ width: "44%" }} /></i><b>4 de 9</b></div>
            <div><span>trocariam de lado quando o poder muda de mão</span><i><u style={{ width: "44%" }} /></i><b>4 de 9</b></div>
          </div></div>
        <div className="cv-viz-card"><small>Participação</small>
          <p style={{ fontSize: "2.4rem", fontWeight: 850, color: "#ffffff", margin: "18px 0 6px", letterSpacing: "-.03em", lineHeight: 1 }}>9 de 9</p><p>concluíram a obra; 8 de 9 fizeram as três práticas.</p>
          <div className="cv-hbars"><div><span>obra</span><i><u style={{ width: "100%" }} /></i><b>9</b></div><div><span>práticas</span><i><u style={{ width: "89%" }} /></i><b>8</b></div></div></div>
      </div>
      <p className="cv-fine">Exemplo com dados ilustrativos de um grupo de 9 líderes. Cada organização recebe o retrato e o relatório final, com nota técnica e referências, em PDF. Não é diagnóstico nem avaliação individual.</p>
      <div className="cv-actions" style={{ marginTop: 18 }}><a className="cv-btn cv-btn-main" href={exp}>Experimentar e ver o relatório</a></div>
    </div></section>

    <section className="cv-sec"><div className="cv-wrap">
      <div className="cv-sec-head"><p className="cv-kicker">Só o Coonto</p><h2>O método das grandes escolas, em português, para todos os níveis.</h2></div>
      <div className="cv-uniq">
        <div><b>Clássicos brasileiros</b><span>Machado de Assis, Júlia Lopes de Almeida e outros, em cenas com narração e vozes. Um catálogo que os fornecedores estrangeiros não têm.</span></div>
        <div><b>O retrato do grupo</b><span>As decisões viram um retrato de como o seu grupo decide. Sem expor ninguém: só o desenho do grupo.</span></div>
        <div><b>Para qualquer pessoa</b><span>Funciona para a diretoria e para a equipe da ponta: cenas curtas, voz e celular, sem exigir hábito de leitura.</span></div>
        <div><b>Sem viagem, sem semana parada</b><span>Cerca de 2 horas de obra, em sessões, e três práticas de 5 minutos. O grupo não sai do trabalho.</span></div>
      </div>
      <table className="cv-compare"><thead><tr><th></th><th>Seminário de clássicos tradicional</th><th>Coonto Corporate</th></tr></thead><tbody>
        <tr><td>Formato</td><td>Presencial, uma semana</td><td>On-line, cerca de 2 horas por pessoa, em sessões, + 3 práticas</td></tr>
        <tr><td>Grupo</td><td>15 a 20 executivos</td><td>Turmas a partir de 6 líderes</td></tr>
        <tr><td>Idioma e obras</td><td>Inglês, textos clássicos ocidentais</td><td>Português, clássicos brasileiros</td></tr>
        <tr><td>O que fica</td><td>A experiência de quem foi</td><td>O retrato do grupo, o relatório final e o certificado de cada líder</td></tr>
        <tr><td>Investimento</td><td>US$ 14.450 por pessoa</td><td>Uma fração disso, por grupo</td></tr>
      </tbody></table>
      <p className="cv-fine">Referência: Aspen Executive Seminar 2027.</p>
    </div></section>
    <section className="cv-sec"><div className="cv-wrap">
      <div className="cv-sec-head"><p className="cv-kicker">Para quem</p><h2>Empresas e serviço público.</h2></div>
      <div className="cv-plans">
        <div className="cv-plan"><h3>Empresas</h3><ul className="cv-list"><li>Desenvolvimento de líderes e gestores novos</li><li>Encontros de liderança e convenções</li><li>Cultura, valores e a forma como a empresa decide</li><li>Capacitação de lideranças no plano de ação da <a className="cv-link" href={nr1}>NR-1</a></li></ul></div>
        <div className="cv-plan"><h3>Serviço público</h3><ul className="cv-list"><li>Ética, uso do poder e respeito à regra</li><li>Atendimento ao cidadão</li><li>Chefias e equipes de prefeituras, secretarias e órgãos</li></ul></div>
      </div>
    </div></section>

    <section className="cv-sec" id="formatos"><div className="cv-wrap">
      <div className="cv-sec-head"><p className="cv-kicker">O ciclo</p><h2>35 dias, do convite ao relatório final.</h2>
        <p className="cv-lead">Cada etapa tem um prazo e uma entrega. O responsável acompanha tudo por um painel, sem precisar enviar nada aos participantes.</p></div>
      <ol className="cv-prog">
        <li><div className="cv-prog-when">Antes de começar</div><h3>Proposta e lista</h3><p>A empresa define os responsáveis, quem participa e a data de início. O responsável escolhe se vive a obra antes da turma, num link próprio, ou junto com os líderes.</p><dl><dt>Quem</dt><dd>Responsável e Coonto</dd><dt>Entrega</dt><dd>Turma pronta para começar</dd></dl></li>
        <li><div className="cv-prog-when">Dias 1 a 10</div><h3>A obra</h3><p>Cada líder recebe o link pessoal e vive O Alienista no próprio ritmo, em sessões. No dia 8, o responsável recebe a lista de quem ainda não terminou.</p><dl><dt>Quem e quanto tempo</dt><dd>Líderes · cerca de 2 horas</dd><dt>Entrega</dt><dd>Lembretes e lista de atrasados</dd></dl></li>
        <li><div className="cv-prog-when">Dia 11</div><h3>Retrato inicial</h3><p>Como o grupo decide diante da autoridade, do silêncio e da voz da equipe, com os pontos cegos e práticas sugeridas para a empresa.</p><dl><dt>Quem</dt><dd>Responsável</dd><dt>Entrega</dt><dd>Retrato do grupo em PDF</dd></dl></li>
        <li><div className="cv-prog-when">Dias 12 a 32</div><h3>As práticas</h3><p>Três situações de trabalho, uma por semana, no mesmo formato da obra: cena, decisão, consequência e dica.</p><dl><dt>Quem e quanto tempo</dt><dd>Líderes · cerca de 5 min cada</dd><dt>Entrega</dt><dd>Andamento no painel</dd></dl></li>
        <li><div className="cv-prog-when">Dia 35</div><h3>Relatório final</h3><p>Participação, as posturas na obra e nas práticas, pontos de atenção, nota técnica e a seção para o PGR. Cada líder que concluir recebe o certificado.</p><dl><dt>Quem</dt><dd>Responsável e líderes</dd><dt>Entrega</dt><dd>Relatório final e certificados</dd></dl></li>
        <li><div className="cv-prog-when">Depois</div><h3>Próximo nível</h3><p>O relatório recomenda a próxima obra para o ponto cego do grupo. Ela começa pelo menos um mês depois, com proposta própria e sem renovação automática.</p><dl><dt>Quem</dt><dd>A empresa decide</dd><dt>Entrega</dt><dd>Recomendação com o porquê</dd></dl></li>
      </ol>
      <div className="cv-prog-time">
        <div><b>cerca de 2 horas</b><span>de cada líder na obra, em várias sessões</span></div>
        <div><b>15 minutos</b><span>de cada líder nas três práticas, em três semanas</span></div>
        <div><b>2 relatórios</b><span>o retrato inicial (dia 11) e o relatório final (dia 35)</span></div>
        <div><b>1 certificado</b><span>para cada líder que concluir o ciclo</span></div>
      </div>
      <p className="cv-fine">Nenhuma resposta individual é mostrada à empresa: só o desenho do grupo, e nunca de grupos com menos de 5 pessoas.</p>
    </div></section>

    <section className="cv-sec-tight"><div className="cv-wrap"><div className="cv-cta">
      <div><h2>Sob medida para a sua organização.</h2><p>Tem um tema próprio, como uma mudança, uma meta nova ou um valor da casa? Criamos uma experiência personalizada com o mesmo método: história, decisões, retrato do grupo e práticas.</p></div>
      <div className="cv-actions" style={{ marginTop: 0 }}><a className="cv-btn cv-btn-main" href="#proposta">Conversar sobre um projeto</a></div>
    </div></div></section>

    <section className="cv-sec" id="faq"><div className="cv-wrap">
      <div className="cv-sec-head"><p className="cv-kicker">Perguntas frequentes</p><h2>O que as empresas perguntam antes de contratar.</h2></div>
      <div className="cv-faq">
        {FAQ.map(([q, a]) => <details key={q} className="cv-faq-item"><summary>{q}</summary><p>{a}</p></details>)}
      </div>
      <p className="cv-fine">Mais sobre a NR-1 em <a className="cv-link" href={nr1}>Coonto e a NR-1</a>. Outra pergunta? WhatsApp (11) 99481-4644.</p>
    </div></section>

    <section className="cv-sec cv-dark" id="proposta"><div className="cv-wrap cv-split" style={{ alignItems: "start" }}>
      <div><p className="cv-kicker">Proposta</p><h2>Conte o tamanho do grupo e o tema.</h2><p className="cv-lead">Cada proposta é montada para a sua organização. Respondemos por e-mail.</p>
        <ul className="cv-list"><li>Turmas a partir de 6 líderes</li><li>Tudo on-line, no celular ou no computador</li><li>A pessoa responsável pode viver a obra antes, sem custo</li></ul></div>
      <ProposalForm corporate />
    </div></section>
    <CvFooter linha="corporate" />
  </main>;
}
