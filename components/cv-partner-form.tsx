"use client";

import { useState } from "react";

const roles = [
  ["influenciador", "Influenciador ou criador de conteúdo"],
  ["educador", "Professor com audiência (canal, cursinho, perfil)"],
  ["comercial", "Representante comercial para escolas"],
  ["curador", "Curador ou especialista em literatura"],
] as const;

export function CvPartnerForm({ initialRole = "influenciador" }: { initialRole?: string }) {
  const [role, setRole] = useState(initialRole);
  const [status, setStatus] = useState<"idle" | "sending" | "ok" | "error">("idle");
  async function submit(event: React.FormEvent<HTMLFormElement>) {
    event.preventDefault(); if (status === "sending") return;
    const element = event.currentTarget; setStatus("sending");
    try {
      const r = await fetch("/api/partners", { method: "POST", headers: { "Content-Type": "application/json" }, body: JSON.stringify(Object.fromEntries(new FormData(element).entries())) });
      if (!r.ok) throw new Error(); setStatus("ok"); element.reset();
    } catch { setStatus("error"); }
  }
  if (status === "ok") return <div className="cv-form cv-form-done" role="status"><strong>Recebemos.</strong><p>Vamos responder com os próximos passos para esse tipo de parceria.</p></div>;
  return <form className="cv-form" onSubmit={submit}>
    <fieldset className="cv-kinds"><legend>Como você quer participar?</legend>
      {roles.map(([v, l]) => <label key={v} className={role === v ? "on" : ""}><input type="radio" name="role" value={v} checked={role === v} onChange={() => setRole(v)} />{l}</label>)}</fieldset>
    <div className="cv-grid">
      <label>Seu nome<input name="name" required autoComplete="name" /></label>
      <label>E-mail<input name="email" type="email" required autoComplete="email" /></label>
    </div>
    <label>{role === "comercial" ? "Região e escolas que você atende" : "Canal, perfil ou organização (com link, se tiver)"}<input name="organization" /></label>
    <label>O que podemos construir juntos?<textarea name="message" rows={4} required /></label>
    <button className="cv-btn cv-btn-main" type="submit" disabled={status === "sending"}>{status === "sending" ? "Enviando…" : "Quero ser parceiro"}</button>
    {status === "error" && <p className="cv-error" role="alert">Não foi possível enviar. Confira a conexão e tente de novo.</p>}
  </form>;
}
