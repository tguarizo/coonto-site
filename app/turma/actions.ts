"use server";
import { redirect } from "next/navigation";
import { revalidatePath } from "next/cache";
import { getCurrentUser } from "@/lib/auth";
import { criarTurma, incluirParticipantes, lerParticipantes, removerParticipante, enviarConvites, lembrar, type ErroLinha } from "@/lib/corporate";

async function gestor(volta: string) {
  const u = await getCurrentUser();
  if (!u) redirect(`/entrar?volta=${encodeURIComponent(volta)}`);
  return u;
}
const t = (f: FormData, k: string) => String(f.get(k) || "").trim();

export async function acaoCriarTurma(form: FormData) {
  const u = await gestor("/turma");
  const id = await criarTurma(u.userId, t(form, "empresa"), t(form, "nome"), t(form, "inicio"));
  redirect(`/turma/${id}`);
}

export type EstadoLista = { erros: ErroLinha[]; incluidos: number; texto: string };
export async function acaoIncluir(_: EstadoLista, form: FormData): Promise<EstadoLista> {
  const turma = t(form, "turma");
  const u = await gestor(`/turma/${turma}`);
  const texto = String(form.get("lista") || "").slice(0, 60000);
  const { ok, erros } = lerParticipantes(texto);
  // Nada é salvo enquanto houver erro: a pessoa corrige a lista inteira e confere de novo.
  if (erros.length) return { erros, incluidos: 0, texto };
  if (!ok.length) return { erros: [{ linha: 0, texto: "", motivo: "A lista está vazia." }], incluidos: 0, texto };
  if (ok.length > 60) return { erros: [{ linha: 0, texto: "", motivo: "Até 60 pessoas por vez." }], incluidos: 0, texto };
  const incluidos = await incluirParticipantes(u.userId, turma, ok);
  revalidatePath(`/turma/${turma}`);
  return { erros: [], incluidos, texto: "" };
}

export async function acaoRemover(form: FormData) {
  const turma = t(form, "turma");
  const u = await gestor(`/turma/${turma}`);
  await removerParticipante(u.userId, turma, t(form, "pessoa"));
  revalidatePath(`/turma/${turma}`);
}

export async function acaoConvites(form: FormData) {
  const turma = t(form, "turma");
  const u = await gestor(`/turma/${turma}`);
  const r = await enviarConvites(u.userId, turma);
  redirect(`/turma/${turma}?convites=${r.enviados}-${r.total}`);
}

export async function acaoLembrar(form: FormData) {
  const turma = t(form, "turma");
  const u = await gestor(`/turma/${turma}`);
  const r = await lembrar(u.userId, turma, t(form, "pessoa"));
  redirect(`/turma/${turma}?lembrete=${r.ok ? "ok" : "nao"}`);
}
