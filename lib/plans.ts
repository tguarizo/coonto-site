import type { PoolClient } from "pg";
import { query } from "@/lib/db";
import { formatBRL } from "@/lib/commercial";

// Licença individual (anual e Passe Vestibular). Preço, validade e "à venda" são
// editados no CRM (/backoffice/precos). Um plano só aparece com preço e botão de
// compra quando está ativo E o meio de pagamento está configurado.
export type Plan = { id: string; name: string; description: string; price_cents: number | null; duration_days: number | null; access_until: string | null; active: boolean; sort: number };

export async function listPlans(): Promise<Plan[]> {
  try {
    const r = await query<Plan & { access_until: Date | null }>("SELECT id,name,description,price_cents,duration_days,access_until,active,sort FROM plans ORDER BY sort,id");
    return r.rows.map(p => ({ ...p, access_until: p.access_until ? isoDate(p.access_until) : null }));
  } catch {
    return []; // banco ainda sem a migração 025: o site continua como "grátis nesta fase"
  }
}

export async function getPlan(id: string) {
  return (await listPlans()).find(p => p.id === id) || null;
}

/** Plano pode ser vendido: ativo, com preço e com validade definida (dias ou data). */
export function sellable(p: Plan) {
  if (!p.active || !p.price_cents) return false;
  if (p.access_until) return new Date(p.access_until + "T23:59:59-03:00").getTime() > Date.now();
  return !!p.duration_days;
}

/** Fim do acesso para uma compra feita agora. O Passe vale até a data da última prova, seja qual for o dia da compra. */
export function accessEndsAt(p: Plan, from = new Date()) {
  if (p.access_until) return new Date(p.access_until + "T23:59:59-03:00");
  return new Date(from.getTime() + (p.duration_days || 365) * 86400_000);
}

export function priceText(p: Plan | null | undefined) {
  return p && sellable(p) && p.price_cents ? formatBRL(p.price_cents) : "";
}

export function untilText(p: Plan | null | undefined) {
  if (!p?.access_until) return "até a data da última prova da temporada";
  const [y, m, d] = p.access_until.split("-");
  return `até ${d}/${m}/${y}, data da última prova da temporada`;
}

/** Acesso pago ativo (anual ou Passe) dá todas as obras. */
export async function activePlanAccess(userId: string, execute: typeof query = query) {
  try {
    const r = await execute<{ id: string; expires_at: Date }>("SELECT id, ends_at AS expires_at FROM plan_access WHERE user_id=$1 AND revoked_at IS NULL AND starts_at<=NOW() AND ends_at>NOW() ORDER BY ends_at DESC LIMIT 1", [userId]);
    return r.rows[0] || null;
  } catch {
    return null;
  }
}

/** Confirma um pedido pago e libera o acesso. Idempotente: repetir a notificação não duplica nada. */
export async function markOrderPaid(client: Pick<PoolClient, "query">, orderId: string, providerRef: string, amountCents: number) {
  const o = (await client.query<{ id: string; user_id: string; plan_id: string; amount_cents: number; status: string; access_ends_at: Date | null }>(
    "SELECT id,user_id,plan_id,amount_cents,status,access_ends_at FROM payment_orders WHERE id=$1 FOR UPDATE", [orderId])).rows[0];
  if (!o) return { ok: false as const, reason: "pedido_inexistente" };
  if (o.status === "paid") return { ok: true as const, already: true };
  if (amountCents !== o.amount_cents) return { ok: false as const, reason: "valor_diferente" };
  const ends = o.access_ends_at || new Date(Date.now() + 365 * 86400_000);
  await client.query("UPDATE payment_orders SET status='paid',provider_ref=COALESCE(provider_ref,$2),paid_at=NOW(),updated_at=NOW() WHERE id=$1", [orderId, providerRef]);
  await client.query("INSERT INTO plan_access(id,user_id,plan_id,order_id,ends_at) VALUES($1,$2,$3,$4,$5) ON CONFLICT (order_id) DO NOTHING", [crypto.randomUUID(), o.user_id, o.plan_id, o.id, ends]);
  await client.query("INSERT INTO crm_events(id,event_type,user_id,related_type,related_id,channel) VALUES($1,'payment_paid',$2,'payment_order',$3,'web')", [crypto.randomUUID(), o.user_id, o.id]);
  return { ok: true as const, already: false };
}

function isoDate(d: Date) {
  return new Date(d.getTime() - d.getTimezoneOffset() * 60000).toISOString().slice(0, 10);
}
