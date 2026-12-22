import { seo, organizacao, urlPublica } from "@/lib/seo";
import { JsonLd } from "@/components/json-ld";
import { CvHeader } from "@/components/cv-header";
import { CvFooter } from "@/components/cv-footer";
import { obras, emProducao, lerHref, site } from "@/lib/site";

export const metadata = seo({ linha: "literatura", caminho: "/", titulo: "Coonto — clássicos da literatura em forma de história interativa", descricao: "Você entra na trama, decide no lugar dos personagens e entende a obra. Clássicos como O Alienista, para alunos, professores e escolas." });

export const dynamic = "force-dynamic";

export default function Home() {
  const alienista = obras[0];
  return <main className="cv cv-claro">
    <JsonLd data={[organizacao("literatura"), { "@context": "https://schema.org", "@type": "WebSite", name: "Coonto", url: urlPublica("literatura", "/"), inLanguage: "pt-BR" }]} />
    <CvHeader />
    <section className="cv-hero cv-dark"><div className="cv-wrap cv-hero-in">
      <div>
        <p className="cv-kicker">Literatura interativa</p>
        <h1>Você decide, <em>a história responde.</em></h1>
        <p className="cv-lead" style={{ marginTop: 24 }}>{site.definicao}</p>
        <div className="cv-actions">
          <a className="cv-btn cv-btn-main" href={lerHref(alienista.chave)}>Começar O Alienista</a>
          <a className="cv-btn cv-btn-line" href="/como-funciona">Como funciona</a>
        </div>
        <p className="cv-note">Sem cadastro para experimentar · celular, tablet ou computador</p>
      </div>
      <figure className="cv-hero-art"><img src={alienista.imagem} alt="A Casa Verde, em Itaguaí, ao entardecer" />
        <figcaption><strong>{alienista.titulo}</strong><span>{alienista.autor} · {alienista.linha}</span></figcaption></figure>
    </div></section>

    <section className="cv-sec"><div className="cv-wrap">
      <div className="cv-sec-head"><p className="cv-kicker">Como funciona</p><h2>Ler, decidir e entender.</h2></div>
      <div className="cv-steps">
        <article className="cv-step"><h3>Entre na história</h3><p>A obra vira cenas com imagem, narração e as falas dos personagens. Os trechos originais do autor aparecem na hora certa.</p></article>
        <article className="cv-step"><h3>Decida</h3><p>Nos momentos-chave, você escolhe: confiar, questionar ou proteger. Cada escolha muda o rumo da sua leitura.</p></article>
        <article className="cv-step"><h3>Entenda a obra</h3><p>No fim, você vê onde suas decisões levaram e compara com o que o autor escreveu. É isso que fica na memória para a prova.</p></article>
      </div>
    </div></section>

    <section className="cv-sec cv-dark"><div className="cv-wrap">
      <div className="cv-sec-head"><p className="cv-kicker">Para quem</p><h2>Escolha sua porta.</h2></div>
      <div className="cv-doors">
        <a className="cv-door cv-door-a" href="/alunos"><h3>Alunos e famílias</h3><p>Prepare-se para o vestibular lendo os clássicos de um jeito que fica na cabeça.</p><b>Para alunos →</b></a>
        <a className="cv-door cv-door-b" href="/escolas"><h3>Escolas e professores</h3><p>Turmas lendo de verdade, com painel do professor e atividades para a aula.</p><b>Para escolas →</b></a>
        <a className="cv-door cv-door-c" href="/escolas#redes"><h3>Redes e governo</h3><p>Uma licença para todas as escolas da rede ou da secretaria, com visão do conjunto.</p><b>Redes e governo →</b></a>
        <a className="cv-door cv-door-d" href="/corporate"><h3>Empresas</h3><p>O mesmo método aplicado a treinamento, cultura e liderança: o Coonto Corporate.</p><b>Coonto Corporate →</b></a>
      </div>
    </div></section>

    <section className="cv-sec"><div className="cv-wrap">
      <div className="cv-sec-head"><p className="cv-kicker">Obras</p><h2>Comece por um clássico.</h2></div>
      <div className="cv-works">
        {obras.map(o => <article className="cv-work" key={o.slug}><img src={o.imagem} alt="" />
          <div className="cv-work-body"><span className="cv-kicker">{o.autor}</span><h3>{o.titulo}</h3><p>{o.linha}</p>
            <span className="cv-work-meta">{o.capitulos} capítulos · cerca de {o.minutos} minutos</span>
            <div className="cv-actions" style={{ marginTop: 8 }}><a className="cv-btn cv-btn-main cv-btn-small" href={lerHref(o.chave)}>Ler agora</a><a className="cv-btn cv-btn-line cv-btn-small" href={`/obras/${o.slug}`}>Sobre a obra</a></div></div></article>)}
        {emProducao.map(o => <article className="cv-work cv-work-soon" key={o.titulo}><span className="cv-kicker">Em produção · {o.selo}</span><h3>{o.titulo}</h3><span className="cv-work-meta">{o.autor} · {o.ano}</span><p>{o.linha}</p></article>)}
      </div>
    </div></section>

    <section className="cv-sec-tight"><div className="cv-wrap"><div className="cv-cta cv-cta-yellow" style={{ background: "#ffd000", marginBottom: 20 }}><div><h2>Você fala com quem vai prestar vestibular?</h2><p>Criadores de conteúdo, professores com audiência e representantes podem ser parceiros do Coonto.</p></div><div className="cv-actions" style={{ marginTop: 0 }}><a className="cv-btn cv-btn-main" style={{ background: "#1a1a1a", color: "#ffffff" }} href="/parceiros">Ser parceiro</a></div></div><div className="cv-cta">
      <div><h2>Licença Anual ou Passe Vestibular.</h2><p>Acesso a todas as obras do site. Escolas, redes e governo recebem proposta sob medida.</p></div>
      <div className="cv-actions" style={{ marginTop: 0 }}><a className="cv-btn cv-btn-main" href="/licencas">Ver licenças</a><a className="cv-btn cv-btn-line" href="/proposta">Solicitar proposta</a></div>
    </div></div></section>
    <div style={{ height: 72 }} />
    <CvFooter />
  </main>;
}
