import { requireCrmHost } from "@/lib/admin-host";
import { requireUser } from "@/lib/auth";
import { query } from "@/lib/db";
import { SiteHeader } from "@/components/site-header";
import { updateRequestStatus } from "./actions";

export const dynamic = "force-dynamic";

type Req = { id: string; line: string; kind: string; name: string; email: string; phone: string | null; organization: string; role: string | null; people: number | null; city: string | null; state: string | null; works: string | null; message: string | null; status: string; created_at: Date };
const etapas: Record<string, string> = { new: "Novo", contacted: "Contatado", proposal: "Proposta enviada", won: "Fechado", lost: "Perdido" };
const tipos: Record<string, string> = { sala: "Turma (piloto)", escola: "Escola", rede: "Rede", governo: "Governo", empresa: "Empresa" };

export default async function Propostas({ searchParams }: { searchParams: Promise<{ linha?: string; etapa?: string; salvo?: string }> }) {
  await requireCrmHost();
  const user = await requireUser("/backoffice/propostas");
  if (user.role !== "admin") return <main className="page"><SiteHeader /><div className="content page-hero"><h1>Área restrita</h1></div></main>;
  const p = await searchParams;
  const linha = p.linha === "literatura" || p.linha === "corporate" ? p.linha : "";
  const etapa = Object.hasOwn(etapas, p.etapa || "") ? p.etapa! : "";
  const rows = (await query<Req>(`SELECT * FROM license_requests WHERE ($1='' OR line=$1) AND ($2='' OR status=$2) ORDER BY created_at DESC LIMIT 200`, [linha, etapa])).rows;
  const totais = (await query<{ status: string; n: string; alunos: string }>(`SELECT status, COUNT(*)::text n, COALESCE(SUM(people),0)::text alunos FROM license_requests GROUP BY status`)).rows;
  const tot = (s: string) => totais.find(t => t.status === s);
  return <main className="backoffice"><SiteHeader /><div className="content crm-page">
    <section className="backoffice-hero"><span className="section-kicker">CRM · PEDIDOS DO SITE</span><h1>Propostas</h1><p>Pedidos de licença institucional (Coonto) e do Coonto Corporate. O preço não aparece no site: cada pedido vira uma proposta.</p>{p.salvo === "1" && <p role="status">Etapa salva.</p>}</section>
    <section className="dashboard-card" style={{ display: "grid", gridTemplateColumns: "repeat(5,1fr)", gap: 12 }}>
      {Object.entries(etapas).map(([k, v]) => <a key={k} href={`/backoffice/propostas?etapa=${k}${linha ? `&linha=${linha}` : ""}`}><strong style={{ fontSize: "1.6rem" }}>{tot(k)?.n || 0}</strong><br />{v}<br /><small>{tot(k)?.alunos || 0} pessoas</small></a>)}
    </section>
    <form method="get" className="dashboard-card crm-search"><label className="field">Linha<select name="linha" defaultValue={linha}><option value="">Todas</option><option value="literatura">Coonto (escolas)</option><option value="corporate">Corporate</option></select></label><label className="field">Etapa<select name="etapa" defaultValue={etapa}><option value="">Todas</option>{Object.entries(etapas).map(([k, v]) => <option key={k} value={k}>{v}</option>)}</select></label><button className="button button-primary">Filtrar</button></form>
    <div className="crm-entry-list">{rows.length ? rows.map(r => <article className="dashboard-card crm-entry" key={r.id}>
      <div className="crm-entry-head"><strong>{r.organization} · {tipos[r.kind] || r.kind}</strong><span className="status-pill">{r.line === "corporate" ? "Corporate" : "Coonto"} · {etapas[r.status] || r.status}</span></div>
      <p>{r.name}{r.role ? ` (${r.role})` : ""} · <a href={`mailto:${r.email}`}>{r.email}</a>{r.phone ? ` · ${r.phone}` : ""}</p>
      <p>{r.people ? `${r.people} ${r.line === "corporate" ? "pessoas" : "alunos"}` : "Quantidade não informada"}{r.city ? ` · ${r.city}${r.state ? `/${r.state}` : ""}` : ""}</p>
      {(r.works || r.message) && <p>{r.works || r.message}</p>}
      <p className="crm-entry-meta">{new Date(r.created_at).toLocaleString("pt-BR", { timeZone: "America/Sao_Paulo" })}</p>
      <form action={updateRequestStatus}><input type="hidden" name="id" value={r.id} /><label className="field">Etapa<select name="status" defaultValue={r.status}>{Object.entries(etapas).map(([k, v]) => <option key={k} value={k}>{v}</option>)}</select></label><button className="button button-primary">Salvar</button></form>
    </article>) : <section className="dashboard-card"><p>Nenhum pedido com estes filtros.</p></section>}</div>
  </div></main>;
}
