"use server";
import { redirect } from "next/navigation";
import { requireCrmHost } from "@/lib/admin-host";
import { requireUser } from "@/lib/auth";
import { query } from "@/lib/db";

const etapas = ["new", "contacted", "proposal", "won", "lost"];

export async function updateRequestStatus(form: FormData) {
  await requireCrmHost();
  const user = await requireUser("/backoffice/propostas");
  if (user.role !== "admin") redirect("/backoffice");
  const id = String(form.get("id") || ""), status = String(form.get("status") || "");
  if (id && etapas.includes(status)) await query("UPDATE license_requests SET status=$2 WHERE id=$1", [id, status]);
  redirect("/backoffice/propostas?salvo=1");
}
