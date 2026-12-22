import { seo, organizacao, urlPublica } from "@/lib/seo";
import { JsonLd } from "@/components/json-ld";
import { CvHeader } from "@/components/cv-header";
import { CvFooter } from "@/components/cv-footer";

export const metadata = seo({ linha: "corporate", caminho: "/nr-1", titulo: "Coonto e a NR-1 — capacitação de lideranças no plano de ação", descricao: "Como o Coonto Corporate entra no plano de ação da NR-1 para riscos psicossociais: capacitação de líderes, evidência para o PGR e os limites do que fazemos.", imagem: "/corporate/og-nr1.jpg" });

const X = () => <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="#2B2B2B" strokeWidth="2.4" aria-hidden="true"><path d="M6 6l12 12M18 6L6 18" /></svg>;

export default function Nr1() {
  const proposta = process.env.CORPORATE_DOMAIN ? "/#proposta" : "/corporate#proposta";
  return <main className="cv cv-corp cv-claro nr1">
    <JsonLd data={[organizacao("corporate"), { "@context": "https://schema.org", "@type": "Article", headline: "Coonto e a NR-1: capacitação de lideranças no plano de ação", inLanguage: "pt-BR", url: urlPublica("corporate", "/nr-1"), dateModified: "2026-12-21", author: { "@type": "Organization", name: "Coonto" },
      about: ["NR-1", "riscos psicossociais", "capacitação de lideranças", "segurança psicológica"] }]} />
    <CvHeader corporate atual={process.env.CORPORATE_DOMAIN ? "/nr-1" : "/corporate/nr-1"} />

    <section className="nr1-hero"><div className="cv-wrap">
      <p className="cv-kicker">NR-1 · Riscos psicossociais</p>
      <h1>A NR-1 pede medidas. <em>Seus líderes são uma delas.</em></h1>
      <p>O Coonto é a parte de capacitação de líderes do seu plano de ação: segurança psicológica, voz da equipe e uso responsável da autoridade, vividos numa obra literária, não numa palestra.</p>
      <div className="cv-actions" style={{ marginTop: 28 }}><a className="cv-btn cv-btn-main" href="/corporate/coonto-nr1.pdf" download>Baixar o PDF (4 páginas)</a><a className="cv-btn cv-btn-line" href={proposta} style={{ color: "#ffffff" }}>Solicitar proposta</a></div>
      <div className="nr1-stats">
        <div><b>26/05/2026</b><span>Riscos psicossociais passam a fazer parte do GRO/PGR</span></div>
        <div><b>35 dias</b><span>Um ciclo completo, do retrato inicial ao relatório final</span></div>
        <div><b>~2h + 3</b><span>Cerca de 2 horas de vivência e 3 práticas curtas por líder</span></div>
      </div>
    </div></section>

    <section className="nr1-sec"><div className="cv-wrap">
      <div className="nr1-head"><p className="cv-kicker">O que a norma pede</p><h2>Três etapas. O Coonto entra na terceira.</h2></div>
      <div className="nr1-grid3">
        <div className="nr1-card"><small>01</small><h3>Identificar</h3><p>Mapear os fatores de risco psicossociais no inventário de riscos.</p><small>Profissional de SST</small></div>
        <div className="nr1-card"><small>02</small><h3>Avaliar</h3><p>Classificar cada risco por intensidade e frequência, com instrumento próprio.</p><small>Profissional de SST</small></div>
        <div className="nr1-card nr1-forte"><small>03</small><h3>Agir</h3><p>Colocar em prática as medidas de prevenção do plano de ação.</p><span className="nr1-tag">Aqui entra o Coonto</span></div>
      </div>
    </div></section>

    <section className="nr1-sec nr1-cinza"><div className="cv-wrap nr1-grid2" style={{ alignItems: "start", gap: 48 }}>
      <div className="nr1-head" style={{ marginBottom: 0 }}><p className="cv-kicker">Por que a liderança</p><h2>O risco nasce no dia a dia. E o dia a dia passa pelo líder.</h2>
        <p>Pressão sem limite, medo de falar, autoridade que ninguém questiona. Em O Alienista, de Machado de Assis, cada líder decide como agir diante disso, sem saber qual é o caminho certo.</p></div>
      <div className="nr1-temas">
        <div><b>Autoridade</b><span>Como o líder usa o poder que tem</span></div>
        <div><b>Silêncio</b><span>O que a equipe deixa de dizer, e por quê</span></div>
        <div><b>Voz</b><span>Quanto espaço existe para discordar</span></div>
        <div><b>Segurança psicológica</b><span>Errar e falar sem medo de punição</span></div>
      </div>
    </div></section>

    <section className="nr1-sec"><div className="cv-wrap">
      <div className="nr1-head"><p className="cv-kicker">O ciclo</p><h2>35 dias, sem tirar ninguém da rotina.</h2></div>
      <div className="nr1-grid4">
        <div className="nr1-passo nr1-ouro"><small>Dias 1–10</small><b>Vivência da obra</b><span>Cada líder vive a edição completa, em sessões, no próprio ritmo.</span></div>
        <div className="nr1-passo"><small>Dia 11</small><b>Retrato inicial</b><span>Como o grupo se posiciona, sem identificar ninguém.</span></div>
        <div className="nr1-passo nr1-ouro"><small>Dias 12–32</small><b>3 práticas</b><span>Cerca de 5 minutos cada, ligadas a pressão, reconhecimento e comunicação.</span></div>
        <div className="nr1-passo nr1-preto"><small>Dia 35</small><b>Relatório final</b><span>Com a evidência pronta para o plano de ação.</span></div>
      </div>
    </div></section>

    <section className="nr1-sec nr1-escuro"><div className="cv-wrap">
      <div className="nr1-head"><p className="cv-kicker">O que a empresa recebe</p><h2>Evidência de que a empresa agiu.</h2></div>
      <div className="nr1-recebe">
        <div><small>01</small><h3>Relatório com seção para o PGR</h3><p>Participantes, datas, carga horária e temas, com texto pronto para o profissional de SST anexar ao plano de ação.</p></div>
        <div><small>02</small><h3>Certificado de capacitação</h3><p>Um por líder, com carga horária e conteúdo trabalhado.</p></div>
        <div><small>03</small><h3>Retrato do grupo</h3><p>Como os seus líderes decidem diante da autoridade, do silêncio e da voz da equipe, sempre em grupo.</p></div>
        <div><small>04</small><h3>Práticas com foco psicossocial</h3><p>Pressão, reconhecimento, comunicação e uso do poder no trabalho real.</p></div>
        <div><small>05</small><h3>Cronograma documentado</h3><p>Cada etapa do ciclo registrada, com data e participação.</p></div>
        <div className="nr1-anon"><h3>Anonimato garantido</h3><p>A empresa vê o grupo, nunca as respostas de um líder.</p></div>
      </div>
    </div></section>

    <section className="nr1-sec"><div className="cv-wrap nr1-grid2" style={{ gap: 48 }}>
      <div className="nr1-head" style={{ marginBottom: 0 }}><p className="cv-kicker">Com transparência</p><h2>O que o Coonto não é</h2>
        <ul className="nr1-nao">
          <li><X />Não é uma avaliação de riscos psicossociais.</li>
          <li><X />Não substitui o PGR nem o profissional de SST.</li>
          <li><X />Não é diagnóstico de nenhuma pessoa.</li>
          <li><X />Sozinho, não garante a conformidade com a NR-1.</li>
        </ul></div>
      <div className="nr1-card nr1-forte" style={{ padding: 32 }}><p className="cv-kicker">Como funciona junto</p><h3 style={{ fontSize: "1.6rem" }}>Seu SST avalia. O Coonto trabalha os líderes.</h3>
        <p>O profissional de segurança do trabalho faz o inventário e define o plano de ação. O Coonto entra como uma das medidas para a liderança, e o relatório volta para ele.</p>
        <div className="nr1-fluxo"><span>Inventário</span><i aria-hidden="true">→</i><span>Plano de ação</span><i aria-hidden="true">→</i><span className="nr1-ouro-bg">Coonto</span><i aria-hidden="true">→</i><span>Evidência</span></div></div>
    </div></section>

    <section className="nr1-sec nr1-escuro"><div className="cv-wrap">
      <div className="nr1-head"><p className="cv-kicker">Para onde vamos</p><h2>Centenas de líderes, segmento por segmento.</h2>
        <p>Cada ciclo amplia uma base de posturas de liderança, sempre sem identificar ninguém. Com ela, queremos responder: os líderes da construção civil decidem como os da metalurgia? E a postura dos líderes ajuda a prever o que as equipes vivem?</p></div>
      <div className="nr1-grid4">
        <div className="nr1-passo nr1-ouro"><small>HOJE</small><b>Capacitação e evidência</b><span>O ciclo de 35 dias como medida do plano de ação.</span></div>
        <div className="nr1-passo"><small>PRÓXIMO PASSO</small><b>Referência por segmento</b><span>As posturas do seu grupo ao lado das do seu segmento: construção civil, metalurgia, varejo, saúde.</span></div>
        <div className="nr1-passo"><small>EM ESTUDO</small><b>Validação científica</b><span>Líderes vivem o Coonto e as equipes respondem um questionário validado, aplicado por profissional habilitado, com apoio acadêmico.</span></div>
        <div className="nr1-passo"><small>A SEGUIR</small><b>Indicador de tendência</b><span>Um indicador do grupo, com margem de erro, só se o estudo confirmar que ele funciona.</span></div>
      </div>
      <div className="nr1-estudo"><b>Sua empresa pode participar do estudo.</b><p style={{ margin: 0, flex: "1 1 380px" }}>Com consentimento, dados só em grupo e acesso aos resultados do seu segmento antes de todos.</p></div>
    </div></section>

    <section className="nr1-sec nr1-cinza"><div className="cv-wrap" style={{ display: "flex", flexWrap: "wrap", gap: 28, justifyContent: "space-between", alignItems: "center" }}>
      <div style={{ flex: "1 1 520px" }}><h2 style={{ fontSize: "clamp(1.7rem,3vw,2.4rem)" }}>Vamos colocar seus líderes no plano?</h2>
        <p style={{ color: "var(--muted)", margin: "10px 0 0" }}>Turmas a partir de 6 líderes. A pessoa responsável pode viver a obra antes da turma, sem custo.</p></div>
      <div className="cv-actions" style={{ marginTop: 0 }}><a className="cv-btn cv-btn-line" href="/corporate/coonto-nr1.pdf" download>Baixar o PDF</a><a className="cv-btn cv-btn-main" href={proposta}>Solicitar proposta</a></div>
    </div></section>

    <section style={{ padding: "28px 0", background: "#ffffff", borderTop: "1px solid #e0e0e0" }}><div className="cv-wrap">
      <p className="nr1-nota">Situação em dezembro de 2026: a parte da NR-1 sobre riscos psicossociais (Portaria MTE nº 1.419/2024) vale desde 26/05/2026. As multas ligadas a esses itens foram suspensas pelo STF (ADPF 1.316) até o fim de dezembro de 2026, salvo nova decisão; a obrigação de gerenciar os riscos não foi suspensa. Este material não é orientação jurídica.</p>
    </div></section>

    <CvFooter linha="corporate" foraDaLanding />
  </main>;
}
