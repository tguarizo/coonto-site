import { redirect } from "next/navigation";
import { getCurrentUser } from "@/lib/auth";
import { abrirConvite } from "@/lib/corporate";
import { CorpApp } from "@/components/corp-app";
import { CorpEntrar } from "@/components/corp-entrar";

export const dynamic = "force-dynamic";
export const metadata = { title: "Seu convite — Coonto Corporate", robots: { index: false } };

const mascaraEmail = (e: string) => { const [a, d] = e.split("@"); return `${a.slice(0, 2)}${"•".repeat(Math.max(1, a.length - 2))}@${d}`; };
const mascaraCel = (c: string) => `(${c.slice(2, 4)}) •••••-${c.slice(-4)}`;

export default async function Convite({ params }: { params: Promise<{ token: string }> }) {
  const { token } = await params;
  const c = await abrirConvite(token);
  if (!c) return <CorpApp titulo="Convite">
    <section className="ct-cartao ct-estreito"><h1 className="ct-h1">Este link não vale mais</h1>
      <p className="ct-sub">Pode ser que um link mais novo tenha sido enviado para você. Procure a mensagem mais recente do Coonto no seu e-mail ou SMS, ou peça um novo convite a quem organizou a turma.</p></section>
  </CorpApp>;
  const u = await getCurrentUser();
  if (u?.userId === c.user_id) redirect("/meu-ciclo");
  return <CorpApp titulo="Convite">
    <section className="ct-cartao ct-estreito">
      <span className="cv-kicker">{c.empresa} · {c.turma}</span>
      <h1 className="ct-h1">Oi, {c.nickname}. Sua vivência de O Alienista está pronta.</h1>
      <p className="ct-sub">Você vai decidir no lugar dos personagens de Machado de Assis, no seu ritmo: cerca de 2 horas, em sessões curtas. Depois vêm três situações de trabalho de 5 minutos, uma por semana.</p>
      <p className="ct-sub">Para confirmar que é você, mandamos um código de 6 números.</p>
      <CorpEntrar volta="/meu-ciclo" email={c.email} celular={c.phone} emailMascarado={mascaraEmail(c.email)} celularMascarado={mascaraCel(c.phone)} />
    </section>
  </CorpApp>;
}
