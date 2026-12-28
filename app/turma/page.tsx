import { redirect } from "next/navigation";
import Link from "next/link";
import { getCurrentUser } from "@/lib/auth";
import { turmasDoGestor } from "@/lib/corporate";
import { CorpApp } from "@/components/corp-app";
import { acaoCriarTurma } from "./actions";

export const dynamic = "force-dynamic";
export const metadata = { title: "Painel da turma — Coonto Corporate", robots: { index: false } };
const data = (d: string) => d.split("-").reverse().join("/");

export default async function Turmas() {
  const u = await getCurrentUser();
  if (!u) redirect("/entrar?volta=/turma");
  const { empresas, turmas } = await turmasDoGestor(u.userId);
  if (!empresas.length) redirect("/meu-ciclo");
  const hoje = new Date().toISOString().slice(0, 10);
  return <CorpApp titulo="Painel da turma" pessoa={u.displayName}>
    <h1 className="ct-h1">Suas turmas</h1>
    {turmas.length === 0 && <p className="ct-sub">Nenhuma turma ainda. Crie a primeira abaixo: depois você coloca os participantes e envia os convites.</p>}
    <div className="ct-turmas">
      {turmas.map(tm => <Link key={tm.id} href={`/turma/${tm.id}`} className="ct-cartao ct-turma">
        <span className="cv-kicker">{empresas.find(e => e.id === tm.organization_id)?.name}</span>
        <strong>{tm.name}</strong>
        <span>{tm.participantes} participante(s) · início {data(tm.starts_on)} · {tm.status === "draft" ? "convites não enviados" : tm.status === "active" ? "em andamento" : "encerrada"}</span>
      </Link>)}
    </div>
    <section className="ct-cartao">
      <h2 className="ct-h2">Criar turma</h2>
      <form action={acaoCriarTurma} className="ct-form">
        {empresas.length > 1
          ? <label className="ct-campo">Empresa<select name="empresa" required>{empresas.map(e => <option key={e.id} value={e.id}>{e.name}</option>)}</select></label>
          : <input type="hidden" name="empresa" value={empresas[0].id} />}
        <label className="ct-campo">Nome da turma<input name="nome" required minLength={2} maxLength={120} placeholder="Liderança Comercial 2027" /></label>
        <label className="ct-campo">Data de início<input name="inicio" type="date" required min={hoje} /></label>
        <button className="cv-btn cv-btn-main">Criar turma</button>
      </form>
    </section>
  </CorpApp>;
}
