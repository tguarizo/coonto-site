"use server";
import { redirect } from "next/navigation";
import { revalidatePath } from "next/cache";
import { requireCrmHost } from "@/lib/admin-host";
import { requireUser } from "@/lib/auth";
import { query } from "@/lib/db";
import { recordCrmEvent } from "@/lib/crm-events";

export async function savePlan(form: FormData) {
  await requireCrmHost();
  const user = await requireUser("/backoffice/precos");
  if (user.role !== "admin") redirect("/backoffice");
  const id = String(form.get("id") || "");
  if (!["anual", "passe"].includes(id)) redirect("/backoffice/precos?erro=plano");
  const precoTxt = String(form.get("preco") || "").trim().replace(/\./g, "").replace(",", ".");
  const preco = precoTxt ? Number(precoTxt) : null;
  if (preco !== null && (!Number.isFinite(preco) || preco < 1 || preco > 10000)) redirect("/backoffice/precos?erro=preco");
  const ate = String(form.get("ate") || "").trim();
  if (ate && !/^\d{4}-\d{2}-\d{2}$/.test(ate)) redirect("/backoffice/precos?erro=data");
  const dias = id === "anual" ? 365 : null;
  const ativo = form.get("ativo") === "on";
  if (ativo && (preco === null || (id === "passe" && !ate))) redirect("/backoffice/precos?erro=incompleto");
  await query("UPDATE plans SET price_cents=$2,access_until=$3,duration_days=$4,active=$5,updated_at=NOW() WHERE id=$1",
    [id, preco === null ? null : Math.round(preco * 100), id === "passe" ? (ate || null) : null, dias, ativo]);
  await recordCrmEvent({ type: "plan_updated", userId: user.userId, relatedType: "plan", relatedId: id, channel: "crm", metadata: { preco_centavos: preco === null ? null : Math.round(preco * 100), ativo, ate: ate || null } });
  revalidatePath("/licencas");
  redirect("/backoffice/precos?salvo=1");
}
