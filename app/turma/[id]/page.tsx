import { notFound, redirect } from "next/navigation";
import Link from "next/link";
import { getCurrentUser } from "@/lib/auth";
import { corrida, ETAPAS, TOTAL_DECISOES } from "@/lib/corporate";
import { CorpApp } from "@/components/corp-app";
import { CorpLista } from "@/components/corp-lista";
import { acaoConvites, acaoLembrar, acaoRemover } from "../actions";

export const dynamic = "force-dynamic";
export const metadata = { title: "Painel da turma — Coonto Corporate", robots: { index: false } };
const data = (d: string) => d.split("-").reverse().join("/");
const quando = (d: string | null) => {
  if (!d) return "";
  const h = (Date.now() - new Date(d).getTime()) / 3600e3;
  return h < 1 ? "há pouco" : h < 24 ? `há ${Math.floor(h)} h` : `há ${Math.floor(h / 24)} dia(s)`;
};

export default async function Turma({ params, searchParams }: { params: Promise<{ id: string }>; searchParams: Promise<{ convites?: string; lembrete?: string }> }) {
  const { id } = await params, q = await searchParams;
  const u = await getCurrentUser();
  if (!u) redirect(`/entrar?volta=/turma/${id}`);
  const c = await corrida(u.userId, id);
  if (!c) notFound();
  const { turma, linhas } = c;
  const naLista = linhas.filter(l => l.etapa === "lista").length;
  const contagem = ETAPAS.map(e => ({ ...e, n: linhas.filter(l => l.etapa === e.id).length }));
  const [env, tot] = (q.convites || "").split("-").map(Number);
  return <CorpApp titulo="Painel da turma" pessoa={u.displayName}>
    <p className="ct-voltar"><Link href="/turma">← Suas turmas</Link></p>
    <div className="ct-cab">
      <div><span className="cv-kicker">{turma.empresa} · O Alienista</span><h1 className="ct-h1">{turma.name}</h1>
        <p className="ct-sub">Início {data(turma.starts_on)} · {linhas.length} participante(s)</p></div>
      {naLista > 0 && <form action={acaoConvites}><input type="hidden" name="turma" value={id} />
        <button className="cv-btn cv-btn-main">Enviar convites ({naLista})</button>
        <p className="ct-mini">Por e-mail e SMS, com o link pessoal de cada um.</p></form>}
    </div>
    {q.convites && <p className={env ? "ct-ok" : "ct-erros"} role="status">{env ? `${env} convite(s) enviado(s).` : "Nenhum convite saiu. Tente de novo em alguns minutos."}{tot > env && env > 0 ? ` ${tot - env} não saíram; tente de novo.` : ""}</p>}
    {q.lembrete && <p className={q.lembrete === "ok" ? "ct-ok" : "ct-erros"} role="status">{q.lembrete === "ok" ? "Lembrete enviado por e-mail e SMS." : "O lembrete não saiu: essa pessoa já recebeu uma mensagem nas últimas 20 horas, ou o envio falhou."}</p>}

    {linhas.length > 0 && <>
      <section className="ct-resumo" aria-label="Quantas pessoas em cada etapa">
        {contagem.filter(e => e.n > 0).map(e => <div key={e.id} className="ct-resumo-item"><strong>{e.n}</strong><span>{e.rotulo}</span></div>)}
      </section>
      <section className="ct-cartao ct-corrida" aria-label="Corrida da turma">
        <div className="ct-corrida-cab"><h2 className="ct-h2">Corrida</h2><p className="ct-mini">Ordem por etapa: quem está mais atrás aparece primeiro. A empresa vê a etapa de cada pessoa, nunca as respostas.</p></div>
        <div className="ct-trilha-legenda" aria-hidden="true"><span /><ol>{ETAPAS.map(e => <li key={e.id}>{e.rotulo}</li>)}</ol><span /></div>
        <ul className="ct-pessoas">
          {linhas.map(l => {
            const idx = ETAPAS.findIndex(e => e.id === l.etapa);
            return <li key={l.userId} className={`ct-pessoa-linha${l.saiu ? " ct-saiu" : ""}`}>
              <div className="ct-quem"><strong>{l.nome}</strong><span>{l.saiu ? "Pediu para sair" : ETAPAS[idx].rotulo}{l.etapa === "obra" ? ` · ${l.decisoes} de ${TOTAL_DECISOES} decisões` : ""}</span></div>
              <div className="ct-trilha" role="img" aria-label={`Etapa ${idx + 1} de ${ETAPAS.length}: ${ETAPAS[idx].rotulo}`}>
                {ETAPAS.map((e, i) => <span key={e.id} className={i < idx ? "feito" : i === idx ? "agora" : ""} />)}
              </div>
              <div className="ct-acoes">
                {l.ultimaMensagem && <span className="ct-mini">Última mensagem {quando(l.ultimaMensagem)}</span>}
                {l.podeLembrar && l.etapa !== "lista" && <form action={acaoLembrar}><input type="hidden" name="turma" value={id} /><input type="hidden" name="pessoa" value={l.userId} /><button className="ct-botao">Lembrar</button></form>}
                {l.etapa === "lista" && <form action={acaoRemover}><input type="hidden" name="turma" value={id} /><input type="hidden" name="pessoa" value={l.userId} /><button className="ct-link">Tirar da lista</button></form>}
              </div>
            </li>;
          })}
        </ul>
      </section>
    </>}

    <section className="ct-cartao">
      <h2 className="ct-h2">{linhas.length ? "Incluir mais pessoas" : "Colocar os participantes"}</h2>
      <CorpLista turma={id} />
    </section>
    <p className="ct-mini ct-rodape">O retrato do grupo chega no dia 11 do ciclo, ou antes se todos terminarem a obra. Grupos com menos de 5 pessoas não geram retrato.</p>
  </CorpApp>;
}
