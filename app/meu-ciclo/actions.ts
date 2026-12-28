"use server";
import { redirect } from "next/navigation";
import { getCurrentUser } from "@/lib/auth";
import { aceitar, sair, FRASES_AUTOPERCEPCAO } from "@/lib/corporate";

export async function acaoAceitar(form: FormData) {
  const u = await getCurrentUser();
  if (!u) redirect("/entrar?volta=/meu-ciclo");
  const respostas: Record<string, number> = {};
  for (const f of FRASES_AUTOPERCEPCAO) { const v = Number(form.get(f.id)); if (v) respostas[f.id] = v; }
  await aceitar(u.userId, String(form.get("turma") || ""), Object.keys(respostas).length ? respostas : null);
  redirect("/meu-ciclo");
}
export async function acaoSair(form: FormData) {
  const u = await getCurrentUser();
  if (!u) redirect("/entrar?volta=/meu-ciclo");
  await sair(u.userId, String(form.get("turma") || ""));
  redirect("/meu-ciclo?saiu=1");
}
