import { createHmac, timingSafeEqual } from "node:crypto";

// Meio de pagamento trocável: o site só conhece esta interface. Para trocar de
// provedor (Asaas, Pagar.me, Stripe), escreve-se outro objeto com os mesmos métodos
// e muda-se PAYMENT_PROVIDER no .env do servidor. Sem as chaves, nada é vendido.
export type CheckoutInput = { orderId: string; title: string; amountCents: number; email: string; baseUrl: string };
export type PaymentStatus = { orderId: string; providerRef: string; status: "paid" | "pending" | "failed" | "refunded"; amountCents: number };
export interface PaymentProvider {
  id: string;
  nome: string;
  configured(): boolean;
  createCheckout(input: CheckoutInput): Promise<{ redirectUrl: string; providerRef?: string }>;
  /** Lê a notificação e consulta o provedor: a resposta do provedor é a fonte da verdade, nunca o corpo recebido. */
  readNotification(request: Request, rawBody: string): Promise<PaymentStatus | null>;
}

const MP_API = "https://api.mercadopago.com";

const mercadoPago: PaymentProvider = {
  id: "mercadopago",
  nome: "Mercado Pago",
  configured: () => (process.env.MERCADOPAGO_ACCESS_TOKEN || "").length > 20,
  async createCheckout(i) {
    const res = await fetch(`${MP_API}/checkout/preferences`, {
      method: "POST",
      headers: { Authorization: `Bearer ${process.env.MERCADOPAGO_ACCESS_TOKEN}`, "Content-Type": "application/json", "X-Idempotency-Key": i.orderId },
      body: JSON.stringify({
        items: [{ id: i.orderId, title: i.title, quantity: 1, unit_price: i.amountCents / 100, currency_id: "BRL" }],
        payer: { email: i.email || undefined },
        external_reference: i.orderId,
        back_urls: { success: `${i.baseUrl}/pagamento/retorno?pedido=${i.orderId}`, pending: `${i.baseUrl}/pagamento/retorno?pedido=${i.orderId}`, failure: `${i.baseUrl}/pagamento/retorno?pedido=${i.orderId}` },
        auto_return: "approved",
        notification_url: `${i.baseUrl}/api/pagamento/mercadopago`,
        statement_descriptor: "COONTO",
      }),
    });
    if (!res.ok) throw new Error(`mercadopago_preference_${res.status}`);
    const j = await res.json() as { id?: string; init_point?: string };
    if (!j.init_point) throw new Error("mercadopago_sem_link");
    return { redirectUrl: j.init_point, providerRef: undefined };
  },
  async readNotification(request, rawBody) {
    const url = new URL(request.url);
    let body: { type?: string; topic?: string; data?: { id?: string | number } } = {};
    try { body = rawBody ? JSON.parse(rawBody) : {}; } catch { /* notificação sem corpo */ }
    const type = body.type || body.topic || url.searchParams.get("type") || url.searchParams.get("topic");
    const id = String(body.data?.id ?? url.searchParams.get("data.id") ?? url.searchParams.get("id") ?? "");
    if (type !== "payment" || !/^\d{1,30}$/.test(id)) return null;
    if (!mpSignatureOk(request, id)) throw new Error("assinatura_invalida");
    const res = await fetch(`${MP_API}/v1/payments/${id}`, { headers: { Authorization: `Bearer ${process.env.MERCADOPAGO_ACCESS_TOKEN}` } });
    if (!res.ok) throw new Error(`mercadopago_payment_${res.status}`);
    const p = await res.json() as { status?: string; external_reference?: string; transaction_amount?: number; currency_id?: string };
    if (!p.external_reference || p.currency_id !== "BRL") return null;
    const status = p.status === "approved" ? "paid" : p.status === "refunded" || p.status === "charged_back" ? "refunded" : p.status === "rejected" || p.status === "cancelled" ? "failed" : "pending";
    return { orderId: p.external_reference, providerRef: id, status, amountCents: Math.round((p.transaction_amount || 0) * 100) };
  },
};

// Assinatura x-signature do Mercado Pago (quando MERCADOPAGO_WEBHOOK_SECRET está definido).
function mpSignatureOk(request: Request, dataId: string) {
  const secret = process.env.MERCADOPAGO_WEBHOOK_SECRET || "";
  if (!secret) return true; // sem segredo, vale a consulta autenticada ao provedor
  const sig = request.headers.get("x-signature") || "", reqId = request.headers.get("x-request-id") || "";
  const parts = Object.fromEntries(sig.split(",").map(s => s.trim().split("=", 2) as [string, string]));
  if (!parts.ts || !parts.v1) return false;
  const manifest = `id:${dataId.toLowerCase()};request-id:${reqId};ts:${parts.ts};`;
  const expected = createHmac("sha256", secret).update(manifest).digest("hex");
  const a = Buffer.from(expected), b = Buffer.from(parts.v1);
  return a.length === b.length && timingSafeEqual(a, b);
}

const providers: Record<string, PaymentProvider> = { mercadopago: mercadoPago };

export function paymentProvider(): PaymentProvider | null {
  const p = providers[(process.env.PAYMENT_PROVIDER || "mercadopago").toLowerCase()];
  return p && p.configured() ? p : null;
}

export function paymentProviderName() {
  const id = (process.env.PAYMENT_PROVIDER || "mercadopago").toLowerCase();
  return { id, nome: providers[id]?.nome || id, configurado: !!paymentProvider() };
}
