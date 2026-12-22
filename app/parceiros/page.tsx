import { seo } from "@/lib/seo";
import { CvHeader } from "@/components/cv-header";
import { CvFooter } from "@/components/cv-footer";
import { CvPartnerForm } from "@/components/cv-partner-form";

export const metadata = seo({ linha: "literatura", caminho: "/parceiros", titulo: "Parceiros do Coonto — criadores, professores e representantes", descricao: "Crie, indique ou represente o Coonto: programa de parceiros para criadores, professores e representantes comerciais." });
const roles = ["influenciador", "educador", "comercial", "curador"];

export default async function Parceiros({ searchParams }: { searchParams: Promise<{ tipo?: string }> }) {
  const tipo = (await searchParams).tipo || "";
  return <main className="cv cv-claro">
    <CvHeader atual="/parceiros" />
    <section className="cv-hero cv-dark"><div className="cv-wrap cv-hero-in">
      <div><p className="cv-kicker">Parceiros</p><h1>Leve os clássicos <em>para quem te acompanha.</em></h1>
        <p className="cv-lead" style={{ marginTop: 24 }}>Criadores de conteúdo, professores com audiência e representantes comerciais aproximam o Coonto de quem precisa ler para a prova. Cada parceria tem seu próprio acordo.</p>
        <div className="cv-actions"><a className="cv-btn cv-btn-main" href="#contato">Quero ser parceiro</a><a className="cv-btn cv-btn-line" href="/ler/index.html?obra=alienista&linha=literatura">Conhecer uma obra</a></div></div>
      <div className="cv-doors cv-doors-2">
        <a className="cv-door cv-door-a" href="?tipo=influenciador#contato"><h3>Criadores de conteúdo</h3><p>Vídeos, lives e séries de leitura com as obras do Coonto.</p><b>Participar →</b></a>
        <a className="cv-door cv-door-b" href="?tipo=educador#contato"><h3>Professores com audiência</h3><p>Canais, cursinhos e perfis de vestibular.</p><b>Participar →</b></a>
        <a className="cv-door cv-door-c" href="?tipo=comercial#contato"><h3>Representantes</h3><p>Quem já visita escolas e quer levar o Coonto junto.</p><b>Participar →</b></a>
        <a className="cv-door cv-door-d" href="?tipo=curador#contato"><h3>Curadores</h3><p>Especialistas que revisam a fidelidade das obras.</p><b>Participar →</b></a>
      </div>
    </div></section>
    <section className="cv-sec"><div className="cv-wrap">
      <div className="cv-sec-head"><p className="cv-kicker">Como funciona</p><h2>Primeiro testamos juntos, depois combinamos.</h2></div>
      <div className="cv-steps">
        <article className="cv-step"><h3>Conversa inicial</h3><p>Você conta que público alcança e o que tem em mente. Respondemos com os próximos passos.</p></article>
        <article className="cv-step"><h3>Teste com seu público</h3><p>Você recebe acesso às obras e um link próprio de indicação, para medirmos juntos o interesse.</p></article>
        <article className="cv-step"><h3>Acordo por escrito</h3><p>Responsabilidades, atribuição das indicações, prazo e remuneração ficam combinados em contrato.</p></article>
      </div>
    </div></section>
    <section className="cv-sec cv-dark" id="contato"><div className="cv-wrap cv-split" style={{ alignItems: "start" }}>
      <div><p className="cv-kicker">Contato</p><h2>Conte que público você aproxima.</h2><p className="cv-lead">Sem compromisso comercial neste primeiro contato.</p></div>
      <CvPartnerForm initialRole={roles.includes(tipo) ? tipo : "influenciador"} />
    </div></section>
    <CvFooter />
  </main>;
}
