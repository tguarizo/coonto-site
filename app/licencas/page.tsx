import { seo } from "@/lib/seo";
import { CvHeader } from "@/components/cv-header";
import { CvFooter } from "@/components/cv-footer";
import { licencas, passeFimTexto, lerHref } from "@/lib/site";
import { listPlans, priceText, sellable, untilText } from "@/lib/plans";
import { paymentProvider } from "@/lib/payments";

export const metadata = seo({ linha: "literatura", caminho: "/licencas", titulo: "Licenças do Coonto — Anual e Passe Vestibular", descricao: "Escolha a Licença Anual ou o Passe Vestibular para ler os clássicos do Coonto no celular, tablet ou computador." });
export const dynamic = "force-dynamic";

function Preco({ valor, sufixo }: { valor: string; sufixo: string }) {
  return valor ? <div className="cv-price">{valor} <small>{sufixo}</small></div> : <div className="cv-price">Em breve <small>preço no lançamento</small></div>;
}

function Comprar({ plano, vende, cls }: { plano: string; vende: boolean; cls: string }) {
  if (!vende) return <a className={`cv-btn ${cls}`} href={lerHref("alienista")}>Experimentar O Alienista</a>;
  return <form method="post" action="/api/pagamento/criar"><input type="hidden" name="plano" value={plano} /><button className={`cv-btn ${cls}`} type="submit">Comprar</button></form>;
}

export default async function Licencas({ searchParams }: { searchParams: Promise<{ venda?: string }> }) {
  const { venda } = await searchParams;
  const plans = await listPlans(), pay = !!paymentProvider();
  const anual = plans.find(p => p.id === "anual"), passe = plans.find(p => p.id === "passe");
  const vAnual = pay && !!anual && sellable(anual), vPasse = pay && !!passe && sellable(passe);
  const precoAnual = vAnual ? priceText(anual) : licencas.anualPreco, precoPasse = vPasse ? priceText(passe) : licencas.passePreco;
  const ate = passe?.access_until ? untilText(passe) : passeFimTexto();
  return <main className="cv cv-claro">
    <CvHeader atual="/licencas" />
    <section className="cv-sec cv-dark"><div className="cv-wrap">
      <div className="cv-sec-head" style={{ marginBottom: 0 }}><p className="cv-kicker">Licenças</p><h1>Duas licenças, todas as obras.</h1>
        <p className="cv-lead">Tudo o que está no site pode ser usado, sem restrição de obra. A diferença é só até quando.</p></div>
    </div></section>
    <section className="cv-sec"><div className="cv-wrap">
      {venda === "erro" && <p className="cv-lead" role="alert">Não foi possível abrir o pagamento agora. Tente de novo em alguns minutos.</p>}
      {venda === "indisponivel" && <p className="cv-lead" role="alert">Esta licença ainda não está à venda.</p>}
      <div className="cv-plans">
        <div className="cv-plan"><span className="cv-plan-tag" style={{ background: "#fff6cc", color: "#8a6a00" }}>Anual</span><h3>12 meses de Coonto</h3>
          <Preco valor={precoAnual} sufixo="por ano" />
          <ul className="cv-list"><li>Todas as obras do site</li><li>Obras novas entram sem custo extra</li><li>Celular, tablet e computador</li></ul>
          <Comprar plano="anual" vende={vAnual} cls="cv-btn-blue" /></div>
        <div className="cv-plan cv-plan-hl"><span className="cv-plan-tag">Passe Vestibular</span><h3>Até a última prova</h3>
          <Preco valor={precoPasse} sufixo="até a última prova" />
          <ul className="cv-list"><li>Todas as obras do site</li><li>Um passe só para todos os vestibulares</li><li>Vale {ate}, seja qual for o dia da compra</li></ul>
          <Comprar plano="passe" vende={vPasse} cls="cv-btn-main" /></div>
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
    <section className="cv-sec-tight"><div className="cv-wrap"><p className="cv-lead">Empresas: o Coonto Corporate tem proposta própria. <a href="/corporate" style={{ color: "#8a6a00", fontWeight: 800 }}>Conhecer o Coonto Corporate →</a></p></div></section>
    <CvFooter />
  </main>;
}
