import { getCurrentUser, loginPath } from "@/lib/auth";
import { query } from "@/lib/db";
import { recordCrmEvent } from "@/lib/crm-events";
import { sameRequestOrigin } from "@/lib/request-origin";
import { getPlan, sellable, accessEndsAt } from "@/lib/plans";
import { paymentProvider } from "@/lib/payments";

// Formulário "Comprar" da página de licenças: cria o pedido e leva ao meio de pagamento.
export async function POST(request: Request) {
  const back = (path: string) => Response.redirect(new URL(path, publicBase(request)), 303);
  if (!sameRequestOrigin(request)) return Response.json({ error: "Origem inválida." }, { status: 403 });
  const form = await request.formData().catch(() => null);
  const planId = String(form?.get("plano") || "");
  const user = await getCurrentUser();
  if (!user) return back(loginPath(`/licencas?plano=${encodeURIComponent(planId)}`));
  const plan = await getPlan(planId);
  const provider = paymentProvider();
  if (!plan || !sellable(plan) || !provider) return back("/licencas?venda=indisponivel");
  const orderId = crypto.randomUUID();
  await query("INSERT INTO payment_orders(id,user_id,plan_id,amount_cents,provider,access_ends_at) VALUES($1,$2,$3,$4,$5,$6)",
    [orderId, user.userId, plan.id, plan.price_cents, provider.id, accessEndsAt(plan)]);
  try {
    const r = await provider.createCheckout({ orderId, title: `Coonto · ${plan.name}`, amountCents: plan.price_cents!, email: user.email, baseUrl: publicBase(request) });
    if (r.providerRef) await query("UPDATE payment_orders SET provider_ref=$2 WHERE id=$1", [orderId, r.providerRef]);
    await recordCrmEvent({ type: "payment_started", userId: user.userId, relatedType: "payment_order", relatedId: orderId, channel: provider.id, metadata: { plano: plan.id, valor: plan.price_cents } });
    return Response.redirect(r.redirectUrl, 303);
  } catch (e) {
    console.error("payment_checkout_failed", { provider: provider.id, error: String((e as Error).message) });
    await query("UPDATE payment_orders SET status='failed',updated_at=NOW() WHERE id=$1", [orderId]);
    return back("/licencas?venda=erro");
  }
}

function publicBase(request: Request) {
  const domain = process.env.DOMAIN;
  if (domain && /^[a-z0-9.-]+$/i.test(domain)) return `https://${domain}`;
  return new URL(request.url).origin;
}
