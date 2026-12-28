import { redirect } from "next/navigation";
import { getCurrentUser } from "@/lib/auth";
import { CorpApp } from "@/components/corp-app";
import { CorpEntrar } from "@/components/corp-entrar";

export const dynamic = "force-dynamic";
export const metadata = { title: "Entrar — Coonto Corporate", robots: { index: false } };

const seguro = (v?: string) => v && v.startsWith("/") && !v.startsWith("//") ? v : "/turma";

export default async function Entrar({ searchParams }: { searchParams: Promise<{ volta?: string }> }) {
  const volta = seguro((await searchParams).volta);
  if (await getCurrentUser()) redirect(volta);
  return <CorpApp titulo="Entrar">
    <section className="ct-cartao ct-estreito">
      <h1 className="ct-h1">Entrar no Coonto Corporate</h1>
      <p className="ct-sub">Sem senha: mandamos um código de 6 números para o seu e-mail ou celular.</p>
      <CorpEntrar volta={volta} />
    </section>
  </CorpApp>;
}
