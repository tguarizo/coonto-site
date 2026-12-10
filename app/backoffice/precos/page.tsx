import { requireCrmHost } from "@/lib/admin-host";
import { requireUser } from "@/lib/auth";
import { query } from "@/lib/db";
import { SiteHeader } from "@/components/site-header";
import { listPlans, sellable } from "@/lib/plans";
import { formatBRL } from "@/lib/commercial";
import { paymentProviderName } from "@/lib/payments";
import { savePlan } from "./actions";

export const dynamic = "force-dynamic";

const erros: Record<string, string> = { preco: "Preço inválido (de R$ 1 a R$ 10.000).", data: "Data inválida.", incompleto: "Para pôr à venda, defina o preço (e, no Passe, a data da última prova).", plano: "Plano desconhecido." };
const etapas: Record<string, string> = { pending: "Aguardando", paid: "Pago", failed: "Não concluído", cancelled: "Cancelado", refunded: "Estornado" };

export default async function Precos({ searchParams }: { searchParams: Promise<{ salvo?: string; erro?: string }> }) {
  await requireCrmHost();
  const user = await requireUser("/backoffice/precos");
  if (user.role !== "admin") return <main className="page"><SiteHeader /><div className="content page-hero"><h1>Área restrita</h1></div></main>;
  const p = await searchParams;
  const plans = await listPlans(), prov = paymentProviderName();
  const pedidos = (await query<{ id: string; status: string; amount_cents: number; created_at: Date; name: string; email: string | null; plano: string }>(
    "SELECT o.id,o.status,o.amount_cents,o.created_at,u.name,u.email,p.name AS plano FROM payment_orders o JOIN users u ON u.id=o.user_id JOIN plans p ON p.id=o.plan_id ORDER BY o.created_at DESC LIMIT 50").catch(() => ({ rows: [] }))).rows;
  const pagos = pedidos.filter(x => x.status === "paid");
  return <main className="backoffice"><SiteHeader /><div className="content crm-page">
    <section className="backoffice-hero"><span className="section-kicker">CRM · LICENÇA INDIVIDUAL</span><h1>Preços e pagamento</h1>
      <p>Anual e Passe Vestibular dão acesso a todas as obras. Um plano só aparece à venda no site quando estiver marcado como à venda, com preço, e o meio de pagamento estiver configurado no servidor.</p>
      {p.salvo === "1" && <p role="status">Salvo.</p>}{p.erro && <p role="alert">{erros[p.erro] || "Não foi possível salvar."}</p>}</section>
    <section className="dashboard-card"><h2>Meio de pagamento</h2>
      <p><strong>{prov.nome}</strong> · {prov.configurado ? "configurado: as vendas podem ser abertas" : "ainda sem as chaves no servidor: nada é vendido"}</p>
      {!prov.configurado && <p className="crm-entry-meta">No .env do servidor: PAYMENT_PROVIDER=mercadopago, MERCADOPAGO_ACCESS_TOKEN e MERCADOPAGO_WEBHOOK_SECRET. Endereço de notificação: https://(site)/api/pagamento/mercadopago</p>}</section>
    <div className="crm-entry-list">{plans.length ? plans.map(pl => <article className="dashboard-card crm-entry" key={pl.id}>
      <div className="crm-entry-head"><strong>{pl.name}</strong><span className="status-pill">{sellable(pl) && prov.configurado ? "À venda" : pl.active ? "À venda (falta o pagamento)" : "Fora de venda"}</span></div>
      <p>{pl.description}</p>
      <form action={savePlan}><input type="hidden" name="id" value={pl.id} />
        <label className="field">Preço (R$)<input name="preco" inputMode="decimal" placeholder="ex.: 99,90" defaultValue={pl.price_cents ? (pl.price_cents / 100).toFixed(2).replace(".", ",") : ""} /></label>
        {pl.id === "passe" ? <label className="field">Vale até (data da última prova)<input type="date" name="ate" defaultValue={pl.access_until || ""} /></label> : <p className="crm-entry-meta">Validade: 12 meses a partir da compra.</p>}
        <label className="field" style={{ display: "flex", gap: 8, alignItems: "center" }}><input type="checkbox" name="ativo" defaultChecked={pl.active} /> À venda no site</label>
        <button className="button button-primary" type="submit">Salvar</button></form>
    </article>) : <section className="dashboard-card"><p>A tabela de planos ainda não existe neste banco (migração 025).</p></section>}</div>
    <section className="dashboard-card"><h2>Últimos pedidos</h2>
      <p>{pagos.length} pagos · {formatBRL(pagos.reduce((a, x) => a + x.amount_cents, 0))} nos últimos 50 pedidos</p>
      {pedidos.length ? <table style={{ width: "100%" }}><thead><tr><th align="left">Quando</th><th align="left">Pessoa</th><th align="left">Plano</th><th align="right">Valor</th><th align="left">Situação</th></tr></thead><tbody>
        {pedidos.map(o => <tr key={o.id}><td>{new Date(o.created_at).toLocaleString("pt-BR", { timeZone: "America/Sao_Paulo" })}</td><td>{o.name}{o.email ? ` · ${o.email}` : ""}</td><td>{o.plano}</td><td align="right">{formatBRL(o.amount_cents)}</td><td>{etapas[o.status] || o.status}</td></tr>)}
      </tbody></table> : <p>Nenhum pedido ainda.</p>}</section>
  </div></main>;
}
