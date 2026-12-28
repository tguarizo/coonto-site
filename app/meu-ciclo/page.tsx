import { redirect } from "next/navigation";
import { getCurrentUser } from "@/lib/auth";
import { meusCiclos, FRASES_AUTOPERCEPCAO, TOTAL_DECISOES } from "@/lib/corporate";
import { CorpApp } from "@/components/corp-app";
import { acaoAceitar, acaoSair } from "./actions";

export const dynamic = "force-dynamic";
export const metadata = { title: "Meu ciclo — Coonto Corporate", robots: { index: false } };

export default async function MeuCiclo({ searchParams }: { searchParams: Promise<{ saiu?: string }> }) {
  const u = await getCurrentUser();
  if (!u) redirect("/entrar?volta=/meu-ciclo");
  const ciclos = await meusCiclos(u.userId);
  const q = await searchParams;
  if (!ciclos.length) return <CorpApp titulo="Meu ciclo" pessoa={u.displayName}>
    <section className="ct-cartao ct-estreito"><h1 className="ct-h1">Nenhuma vivência por aqui</h1>
      <p className="ct-sub">Você ainda não faz parte de uma turma do Coonto Corporate. Se recebeu um convite, entre pelo link da mensagem.</p></section>
  </CorpApp>;
  const c = ciclos[0];

  if (!c.accepted_at) return <CorpApp titulo="Meu ciclo" pessoa={u.displayName}>
    <section className="ct-cartao ct-estreito">
      <span className="cv-kicker">{c.empresa} · {c.turma}</span>
      <h1 className="ct-h1">Antes de começar, {c.nickname}</h1>
      <h2 className="ct-h3">O que a empresa vê</h2>
      <ul className="ct-lista-texto">
        <li>Em que etapa você está: convite, obra, situações de trabalho.</li>
        <li>O retrato do grupo inteiro, sem nomes. <strong>Nunca as suas respostas.</strong></li>
        <li>Grupos com menos de 5 pessoas não geram retrato.</li>
      </ul>
      <h2 className="ct-h3">As mensagens</h2>
      <ul className="ct-lista-texto">
        <li>Por e-mail e SMS, no máximo uma por dia, entre 8h e 20h: quando a vivência começa, quando uma etapa é liberada e um lembrete se você ficar parado.</li>
        <li>Você pode parar de receber a qualquer momento, aqui nesta página.</li>
      </ul>
      <form action={acaoAceitar} className="ct-form">
        <input type="hidden" name="turma" value={c.classroom_id} />
        <fieldset className="ct-auto">
          <legend>Como você se vê? <span>Opcional, cerca de 1 minuto. Só você verá a comparação com as suas decisões, no fim do ciclo.</span></legend>
          {FRASES_AUTOPERCEPCAO.map(f => <div key={f.id} className="ct-frase">
            <p>{f.texto}</p>
            <div className="ct-escala" role="radiogroup" aria-label={f.texto}>
              {[1, 2, 3, 4, 5].map(v => <label key={v}><input type="radio" name={f.id} value={v} /><span>{v}</span></label>)}
            </div>
            <div className="ct-escala-leg"><span>nada a ver comigo</span><span>muito a ver comigo</span></div>
          </div>)}
        </fieldset>
        <button className="cv-btn cv-btn-main">Aceito e quero começar</button>
      </form>
    </section>
  </CorpApp>;

  const obraFeita = c.terminou, d = Math.min(c.decisoes, TOTAL_DECISOES);
  const player = `/ler/corporate.html?obra=completo&turma=${encodeURIComponent(c.classroom_id)}&emp=${encodeURIComponent(c.empresa)}&nome=${encodeURIComponent(c.nickname)}`;
  const passos = [
    { nome: "A obra: O Alienista", estado: obraFeita ? "feito" : d > 0 ? "agora" : "agora", det: obraFeita ? "Concluída" : `${d} de ${TOTAL_DECISOES} decisões` },
    { nome: "Situação de trabalho 1", estado: c.praticas >= 1 ? "feito" : obraFeita ? "agora" : "", det: c.praticas >= 1 ? "Concluída" : obraFeita ? "Liberada" : "Depois da obra" },
    { nome: "Situação de trabalho 2", estado: c.praticas >= 2 ? "feito" : c.praticas === 1 ? "agora" : "", det: c.praticas >= 2 ? "Concluída" : "Uma semana depois da anterior" },
    { nome: "Situação de trabalho 3", estado: c.praticas >= 3 ? "feito" : c.praticas === 2 ? "agora" : "", det: c.praticas >= 3 ? "Concluída" : "Uma semana depois da anterior" },
  ];
  return <CorpApp titulo="Meu ciclo" pessoa={u.displayName}>
    <span className="cv-kicker">{c.empresa} · {c.turma}</span>
    <h1 className="ct-h1">Oi, {c.nickname}</h1>
    {q.saiu && <p className="ct-ok" role="status">Pronto: você não vai mais receber mensagens desta turma.</p>}
    <section className="ct-cartao ct-agora">
      <span className="cv-kicker">O que fazer agora</span>
      {!obraFeita
        ? <><h2 className="ct-h2">{d === 0 ? "Começar O Alienista" : "Continuar O Alienista"}</h2>
            <p className="ct-sub">{d === 0 ? "Use fone de ouvido ou o som ligado: há narração e vozes. Você pode parar quando quiser e voltar de onde parou." : `Você já tomou ${d} de ${TOTAL_DECISOES} decisões. Continue de onde parou.`}</p>
            <a className="cv-btn cv-btn-main" href={player}>{d === 0 ? "Começar" : "Continuar"}</a></>
        : <><h2 className="ct-h2">Situação de trabalho 1</h2><p className="ct-sub">Ela chega aqui e por mensagem quando for liberada. São cerca de 5 minutos.</p></>}
    </section>
    <section className="ct-cartao">
      <h2 className="ct-h2">Seu ciclo</h2>
      <ol className="ct-passos">{passos.map(p => <li key={p.nome} className={p.estado}><strong>{p.nome}</strong><span>{p.det}</span></li>)}</ol>
    </section>
    {!c.opted_out_at && <form action={acaoSair} className="ct-sair"><input type="hidden" name="turma" value={c.classroom_id} />
      <button className="ct-link">Parar de receber mensagens</button></form>}
  </CorpApp>;
}
