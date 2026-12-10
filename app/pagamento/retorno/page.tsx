import { CvHeader } from "@/components/cv-header";
import { CvFooter } from "@/components/cv-footer";
import { requireUser } from "@/lib/auth";
import { query } from "@/lib/db";
import { lerHref } from "@/lib/site";

export const metadata = { title: "Pagamento — Coonto" };
export const dynamic = "force-dynamic";

export default async function Retorno({ searchParams }: { searchParams: Promise<{ pedido?: string }> }) {
  const { pedido = "" } = await searchParams;
  const user = await requireUser(`/pagamento/retorno?pedido=${encodeURIComponent(pedido)}`);
  const o = (await query<{ status: string; name: string; ends: Date | null }>(
    "SELECT o.status, p.name, a.ends_at AS ends FROM payment_orders o JOIN plans p ON p.id=o.plan_id LEFT JOIN plan_access a ON a.order_id=o.id AND a.revoked_at IS NULL WHERE o.id=$1 AND o.user_id=$2",
    [pedido, user.userId])).rows[0];
  const fim = o?.ends ? new Date(o.ends).toLocaleDateString("pt-BR", { timeZone: "America/Sao_Paulo" }) : "";
  const [titulo, texto] = !o ? ["Pedido não encontrado", "Confira se entrou com a mesma conta usada na compra."]
    : o.status === "paid" ? ["Pronto! Seu acesso está liberado.", `${o.name}: todas as obras do Coonto até ${fim}.`]
    : o.status === "pending" ? ["Estamos confirmando o pagamento.", "Pix e cartão costumam confirmar em instantes; boleto, em até 2 dias úteis. Esta página mostra a confirmação assim que ela chegar."]
    : ["O pagamento não foi concluído.", "Nada foi cobrado. Você pode tentar de novo na página de licenças."];
  return <main className="cv cv-claro">
    <CvHeader atual="/licencas" />
    <section className="cv-sec"><div className="cv-wrap" style={{ maxWidth: 720 }}>
      <p className="cv-kicker">Pagamento</p><h1 style={{ fontSize: "clamp(2rem,4vw,3rem)" }}>{titulo}</h1>
      <p className="cv-lead">{texto}</p>
      <div className="cv-actions">{o?.status === "paid" ? <a className="cv-btn cv-btn-main" href={lerHref("alienista")}>Começar a ler</a> : <a className="cv-btn cv-btn-blue" href="/licencas">Voltar às licenças</a>}
        {o?.status === "pending" && <a className="cv-btn cv-btn-line" href={`/pagamento/retorno?pedido=${encodeURIComponent(pedido)}`}>Atualizar</a>}</div>
    </div></section>
    <CvFooter />
  </main>;
}
