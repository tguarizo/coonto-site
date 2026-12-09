"use client";

import { useState } from "react";

type Kind = "sala" | "escola" | "rede" | "governo" | "empresa";
const labels: Record<Kind, string> = { sala: "Uma turma (piloto)", escola: "Escola", rede: "Rede de escolas", governo: "Secretaria de educação", empresa: "Empresa" };

export function ProposalForm({ initialKind = "escola", corporate = false }: { initialKind?: Kind; corporate?: boolean }) {
  const [status, setStatus] = useState<"idle" | "sending" | "ok" | "error">("idle");
  const [kind, setKind] = useState<Kind>(corporate ? "empresa" : initialKind);
  async function submit(event: React.FormEvent<HTMLFormElement>) {
    event.preventDefault(); if (status === "sending") return;
    const element = event.currentTarget;
    setStatus("sending");
    try {
      const response = await fetch("/api/propostas", { method: "POST", headers: { "Content-Type": "application/json" }, body: JSON.stringify(Object.fromEntries(new FormData(element).entries())) });
      if (!response.ok) throw new Error();
      setStatus("ok"); element.reset();
    } catch { setStatus("error"); }
  }
  if (status === "ok") return <div className="cv-form cv-form-done" role="status"><strong>Pedido recebido.</strong><p>Vamos preparar a proposta e entrar em contato pelo e-mail informado.</p></div>;
  const peopleLabel = corporate ? "Quantas pessoas vão participar?" : "Quantos alunos, aproximadamente?";
  return <form className="cv-form" onSubmit={submit}>
    {!corporate && <fieldset className="cv-kinds"><legend>Para quem é a licença?</legend>{(["sala", "escola", "rede", "governo"] as Kind[]).map(k => <label key={k} className={kind === k ? "on" : ""}><input type="radio" name="kind" value={k} checked={kind === k} onChange={() => setKind(k)} />{labels[k]}</label>)}</fieldset>}
    {corporate && <><input type="hidden" name="line" value="corporate" /><fieldset className="cv-kinds"><legend>Você é de</legend>{(["empresa", "governo"] as Kind[]).map(k => <label key={k} className={kind === k ? "on" : ""}><input type="radio" name="kind" value={k} checked={kind === k} onChange={() => setKind(k)} />{k === "empresa" ? "Empresa" : "Órgão público"}</label>)}</fieldset></>}
    <div className="cv-grid">
      <label>Seu nome<input name="name" required autoComplete="name" /></label>
      <label>E-mail<input name="email" type="email" required autoComplete="email" /></label>
      <label>{corporate ? (kind === "governo" ? "Órgão ou prefeitura" : "Empresa") : kind === "governo" ? "Secretaria ou órgão" : kind === "rede" ? "Rede ou mantenedora" : "Escola"}<input name="organization" required autoComplete="organization" /></label>
      <label>Seu cargo<input name="role" placeholder={corporate ? "RH, gestão de pessoas, diretoria…" : "Coordenação, direção, professor…"} /></label>
      <label>{peopleLabel}<input name="people" type="number" min={1} inputMode="numeric" /></label>
      <label>Telefone ou WhatsApp<input name="phone" type="tel" autoComplete="tel" /></label>
      {!corporate && <><label>Cidade<input name="city" autoComplete="address-level2" /></label><label>Estado (UF)<input name="state" maxLength={2} autoComplete="address-level1" /></label></>}
    </div>
    <label>{corporate ? "Que tema ou situação você quer trabalhar?" : "Quais obras interessam? (opcional)"}<textarea name={corporate ? "message" : "works"} rows={3} /></label>
    <input name="website" tabIndex={-1} autoComplete="off" className="cv-hp" aria-hidden="true" />
    <button className="cv-btn cv-btn-main" type="submit" disabled={status === "sending"}>{status === "sending" ? "Enviando…" : "Solicitar proposta"}</button>
    {status === "error" && <p className="cv-error" role="alert">Não foi possível enviar. Confira a conexão e tente de novo.</p>}
  </form>;
}
