import { query } from "@/lib/db";
import { overallReading } from "@/lib/reading-report";

const etapas: [string, string][] = [["new", "Novo"], ["contacted", "Contatado"], ["proposal", "Proposta enviada"], ["won", "Fechado"], ["lost", "Perdido"]];
const obraNome: Record<string, string> = { alienista: "O Alienista", lideranca: "O Alienista · Liderança", regua: "A régua (Corporate)" };

// Painel inicial do CRM: leitura no player novo e funil de propostas em colunas.
export async function CrmPanel() {
  const [leitura, props, parceiros] = await Promise.all([
    overallReading(),
    query<{ id: string; status: string; organization: string; kind: string; line: string; people: number | null; created_at: Date }>(`SELECT id,status,organization,kind,line,people,created_at FROM license_requests ORDER BY created_at DESC LIMIT 300`),
    query<{ n: string }>(`SELECT COUNT(*)::text n FROM partner_leads WHERE created_at > NOW() - interval '30 days'`),
  ]);
  const pessoas = (s: string) => props.rows.filter(r => r.status === s).reduce((a, r) => a + (r.people || 0), 0);
  return <section style={{ display: "grid", gap: 18, margin: "8px 0 28px" }}>
    <span className="section-kicker">SITE NOVO · NÚMEROS</span>
    <div className="metrics">
      {leitura.works.map(w => <div className="metric" key={w.work}><span>{obraNome[w.work] || w.work} · leitores</span><strong>{w.readers}</strong><small>{w.finished} chegaram ao final · {w.decisions} decisões</small></div>)}
      <div className="metric"><span>Pedidos de proposta</span><strong>{props.rows.length}</strong><small>{props.rows.filter(r => r.status === "new").length} novos</small></div>
      <div className="metric"><span>Parceiros (30 dias)</span><strong>{parceiros.rows[0]?.n || 0}</strong><small><a href="/backoffice/entradas?tipo=partners">ver na caixa de entrada</a></small></div>
    </div>
    {leitura.endings.length > 0 && <article className="dashboard-card"><h2 style={{ marginTop: 0 }}>Finais alcançados</h2>
      {leitura.endings.map(e => <p key={e.work + e.ending} style={{ margin: "4px 0" }}><strong>{e.n}</strong> · {obraNome[e.work] || e.work} · {e.title || e.ending}</p>)}</article>}
    <article className="dashboard-card"><div style={{ display: "flex", justifyContent: "space-between", alignItems: "center" }}><h2 style={{ margin: 0 }}>Funil de propostas</h2><a href="/backoffice/propostas">Abrir propostas →</a></div>
      <div style={{ display: "grid", gridTemplateColumns: "repeat(5,minmax(0,1fr))", gap: 12, marginTop: 14 }}>
        {etapas.map(([k, v]) => { const itens = props.rows.filter(r => r.status === k); return <div key={k} style={{ background: "#f8f8f8", borderRadius: 14, padding: 12, minHeight: 120 }}>
          <strong>{v}</strong> <span>({itens.length})</span><br /><small>{pessoas(k)} alunos/pessoas</small>
          <div style={{ display: "grid", gap: 6, marginTop: 10 }}>{itens.slice(0, 6).map(r => <a key={r.id} href={`/backoffice/propostas?etapa=${k}`} style={{ background: "#ffffff", borderRadius: 10, padding: "8px 10px", fontSize: ".85rem", border: "1px solid #e6e6e6" }}>{r.organization}<br /><small>{r.line === "corporate" ? "Corporate" : r.kind}{r.people ? ` · ${r.people}` : ""}</small></a>)}</div>
        </div>; })}
      </div></article>
  </section>;
}
