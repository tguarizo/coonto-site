import { CvHeader } from "@/components/cv-header";
import { CvFooter } from "@/components/cv-footer";
import { licencas, passeFimTexto, lerHref } from "@/lib/site";

export const metadata = { title: "Licenças do Coonto — Anual e Passe Vestibular" };
export const dynamic = "force-dynamic";

function Preco({ valor, sufixo }: { valor: string; sufixo: string }) {
  return valor ? <div className="cv-price">{valor} <small>{sufixo}</small></div> : <div className="cv-price">Grátis <small>nesta fase de lançamento</small></div>;
}

export default function Licencas() {
  return <main className="cv cv-claro">
    <CvHeader atual="/licencas" />
    <section className="cv-sec cv-dark"><div className="cv-wrap">
      <div className="cv-sec-head" style={{ marginBottom: 0 }}><p className="cv-kicker">Licenças</p><h1>Duas licenças, todas as obras.</h1>
        <p className="cv-lead">Tudo o que está no site pode ser usado, sem restrição de obra. A diferença é só até quando.</p></div>
    </div></section>
    <section className="cv-sec"><div className="cv-wrap">
      <div className="cv-plans">
        <div className="cv-plan"><span className="cv-plan-tag" style={{ background: "#eaf0ff", color: "#2454ff" }}>Anual</span><h3>12 meses de Coonto</h3>
          <Preco valor={licencas.anualPreco} sufixo="por ano" />
          <ul className="cv-list"><li>Todas as obras do site</li><li>Obras novas entram sem custo extra</li><li>Celular, tablet e computador</li></ul>
          <a className="cv-btn cv-btn-blue" href={lerHref("alienista")}>Começar agora</a></div>
        <div className="cv-plan cv-plan-hl"><span className="cv-plan-tag">Passe Vestibular</span><h3>Até a última prova</h3>
          <Preco valor={licencas.passePreco} sufixo="até a última prova" />
          <ul className="cv-list"><li>Todas as obras do site</li><li>Um passe só para todos os vestibulares</li><li>Vale {passeFimTexto()}, seja qual for o dia da compra</li></ul>
          <a className="cv-btn cv-btn-main" href={lerHref("alienista")}>Começar agora</a></div>
      </div>
    </div></section>
    <section className="cv-sec cv-dark"><div className="cv-wrap cv-split">
      <div><p className="cv-kicker">Escolas, redes e governo</p><h2>Licença institucional, por proposta.</h2>
        <p className="cv-lead">Contada por aluno ativo, por ano letivo, de uma turma a uma secretaria inteira. Inclui painel do professor e gestão de vagas pela escola ou pela rede.</p>
        <div className="cv-actions"><a className="cv-btn cv-btn-main" href="/proposta">Solicitar proposta</a><a className="cv-btn cv-btn-line" href="/escolas">Para escolas</a></div></div>
      <div className="cv-inst" style={{ gridTemplateColumns: "1fr 1fr", marginTop: 0 }}>
        <div><strong>Turma</strong><span>Piloto</span></div><div><strong>Escola</strong><span>Todos os alunos</span></div>
        <div><strong>Rede</strong><span>Várias escolas</span></div><div><strong>Governo</strong><span>Secretarias</span></div>
      </div>
    </div></section>
    <section className="cv-sec-tight"><div className="cv-wrap"><p className="cv-lead">Empresas: o Coonto Corporate tem proposta própria. <a href="/corporate" style={{ color: "#2454ff", fontWeight: 800 }}>Conhecer o Coonto Corporate →</a></p></div></section>
    <CvFooter />
  </main>;
}
