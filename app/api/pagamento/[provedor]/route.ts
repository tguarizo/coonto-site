import { transaction } from "@/lib/transaction";
import { markOrderPaid } from "@/lib/plans";
import { paymentProvider } from "@/lib/payments";

// Notificação do meio de pagamento (webhook). O corpo recebido só diz "olhe o pagamento X";
// o status e o valor vêm da consulta autenticada ao próprio provedor.
export async function POST(request: Request, { params }: { params: Promise<{ provedor: string }> }) {
  const { provedor } = await params;
  const provider = paymentProvider();
  if (!provider || provider.id !== provedor) return new Response("ignorado", { status: 200 });
  const raw = (await request.text()).slice(0, 20_000);
  let st;
  try { st = await provider.readNotification(request, raw); }
  catch (e) {
    const msg = String((e as Error).message);
    console.error("payment_notification_failed", { provider: provider.id, error: msg });
    return new Response("erro", { status: msg === "assinatura_invalida" ? 401 : 502 }); // 502: o provedor tenta de novo
  }
  if (!st) return new Response("ok", { status: 200 });
  const s = st;
  const result = await transaction(async c => {
    if (s.status === "paid") return markOrderPaid(c, s.orderId, s.providerRef, s.amountCents);
    if (s.status === "failed") { await c.query("UPDATE payment_orders SET status='failed',provider_ref=COALESCE(provider_ref,$2),updated_at=NOW() WHERE id=$1 AND status='pending'", [s.orderId, s.providerRef]); return { ok: true }; }
    if (s.status === "refunded") {
      await c.query("UPDATE payment_orders SET status='refunded',updated_at=NOW() WHERE id=$1 AND status='paid'", [s.orderId]);
      await c.query("UPDATE plan_access SET revoked_at=NOW() WHERE order_id=$1 AND revoked_at IS NULL", [s.orderId]);
      return { ok: true };
    }
    return { ok: true };
  });
  if (!result.ok) console.error("payment_not_applied", { order: s.orderId, reason: "reason" in result ? result.reason : "" });
  return new Response("ok", { status: 200 });
}
