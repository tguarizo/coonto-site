"use client";
import { useActionState, useRef } from "react";
import { acaoIncluir, type EstadoLista } from "@/app/turma/actions";

// Colar da planilha (Excel e Google Planilhas colam com tabulação) ou subir um CSV.
export function CorpLista({ turma }: { turma: string }) {
  const [estado, agir, pendente] = useActionState<EstadoLista, FormData>(acaoIncluir, { erros: [], incluidos: 0, texto: "" });
  const area = useRef<HTMLTextAreaElement>(null);
  async function arquivo(e: React.ChangeEvent<HTMLInputElement>) {
    const f = e.target.files?.[0];
    if (!f) return;
    if (!/\.(csv|txt|tsv)$/i.test(f.name)) { alert("Use um arquivo CSV. No Excel: Arquivo > Salvar como > CSV. Ou copie as linhas e cole aqui."); return; }
    const txt = await f.text();
    if (area.current) area.current.value = txt;
  }
  return <form action={agir} className="ct-form">
    <input type="hidden" name="turma" value={turma} />
    <p className="ct-dica">Uma pessoa por linha, nesta ordem: <strong>nome completo, como é chamado, e-mail, celular com DDD</strong>. Pode copiar as colunas da planilha e colar aqui.</p>
    <textarea ref={area} name="lista" rows={6} defaultValue={estado.texto} placeholder={"Roberto Almeida\tBeto\tbeto@empresa.com.br\t(11) 98765-4321\nAna Souza\tAna\tana@empresa.com.br\t(11) 91234-5678"} />
    <div className="ct-linha">
      <label className="ct-arquivo">Ou escolha um arquivo CSV<input type="file" accept=".csv,.txt,.tsv,text/csv" onChange={arquivo} /></label>
      <button className="cv-btn cv-btn-main" disabled={pendente}>{pendente ? "Conferindo…" : "Conferir e incluir"}</button>
    </div>
    {estado.incluidos > 0 && <p className="ct-ok" role="status">{estado.incluidos} pessoa(s) incluída(s).</p>}
    {estado.erros.length > 0 && <div className="ct-erros" role="alert">
      <strong>Nada foi salvo. Corrija {estado.erros.length === 1 ? "a linha abaixo" : `as ${estado.erros.length} linhas abaixo`} e confira de novo:</strong>
      <ul>{estado.erros.map((e, i) => <li key={i}>{e.linha ? `Linha ${e.linha}: ` : ""}{e.motivo}{e.texto && <span> — {e.texto}</span>}</li>)}</ul>
    </div>}
  </form>;
}
