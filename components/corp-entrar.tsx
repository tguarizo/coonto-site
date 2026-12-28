"use client";
import { useState } from "react";

type Props = { volta: string; email?: string; celular?: string; emailMascarado?: string; celularMascarado?: string };

// Entrada por código de 6 números, sem senha. Usa as mesmas rotas do login do Coonto.
export function CorpEntrar({ volta, email, celular, emailMascarado, celularMascarado }: Props) {
  const convite = Boolean(email || celular);
  const [canal, setCanal] = useState<"email" | "sms">("email");
  const [contato, setContato] = useState("");
  const [codigo, setCodigo] = useState("");
  const [nome, setNome] = useState("");
  const [fase, setFase] = useState<"contato" | "codigo" | "nome">("contato");
  const [msg, setMsg] = useState("");
  const [ocupado, setOcupado] = useState(false);

  const corpo = () => canal === "email" ? { channel: "email", email: convite ? email : contato } : { channel: "sms", phone: convite ? celular : contato };

  async function pedir() {
    setOcupado(true); setMsg("");
    const r = await fetch("/api/auth/request-code", { method: "POST", headers: { "Content-Type": "application/json" }, body: JSON.stringify(corpo()) });
    const j = await r.json().catch(() => ({}));
    setOcupado(false);
    if (!r.ok) return setMsg(j.error || "Não foi possível enviar o código.");
    setFase("codigo");
  }
  async function confirmar() {
    setOcupado(true); setMsg("");
    const r = await fetch("/api/auth/verify-code", { method: "POST", headers: { "Content-Type": "application/json" }, body: JSON.stringify({ ...corpo(), code: codigo, name: nome, returnTo: volta }) });
    const j = await r.json().catch(() => ({}));
    setOcupado(false);
    if (j.needsName) { setFase("nome"); return setMsg("Como podemos chamar você?"); }
    if (!r.ok) return setMsg(j.error || "Código não confere.");
    window.location.href = volta;
  }

  return <div className="ct-entrar">
    {fase === "contato" && <>
      <div className="ct-canais" role="radiogroup" aria-label="Receber o código por">
        <button type="button" role="radio" aria-checked={canal === "email"} className={canal === "email" ? "on" : ""} onClick={() => setCanal("email")}>E-mail</button>
        <button type="button" role="radio" aria-checked={canal === "sms"} className={canal === "sms" ? "on" : ""} onClick={() => setCanal("sms")}>SMS</button>
      </div>
      {convite
        ? <p className="ct-dica">Vamos mandar um código de 6 números para <strong>{canal === "email" ? emailMascarado : celularMascarado}</strong>.</p>
        : <label className="ct-campo">{canal === "email" ? "Seu e-mail" : "Seu celular com DDD"}
            <input value={contato} onChange={e => setContato(e.target.value)} type={canal === "email" ? "email" : "tel"} autoComplete={canal === "email" ? "email" : "tel"} inputMode={canal === "email" ? "email" : "tel"} required /></label>}
      <button className="cv-btn cv-btn-main" disabled={ocupado || (!convite && contato.length < 6)} onClick={pedir}>{ocupado ? "Enviando…" : "Receber código"}</button>
    </>}
    {fase !== "contato" && <>
      <p className="ct-dica">Digite o código que chegou por {canal === "email" ? "e-mail" : "SMS"}. Ele vale por 10 minutos.</p>
      <label className="ct-campo">Código<input value={codigo} onChange={e => setCodigo(e.target.value.replace(/\D/g, "").slice(0, 6))} inputMode="numeric" autoComplete="one-time-code" placeholder="000000" /></label>
      {fase === "nome" && <label className="ct-campo">Seu nome<input value={nome} onChange={e => setNome(e.target.value)} autoComplete="name" /></label>}
      <button className="cv-btn cv-btn-main" disabled={ocupado || codigo.length !== 6} onClick={confirmar}>{ocupado ? "Conferindo…" : "Entrar"}</button>
      <button type="button" className="ct-link" onClick={() => { setFase("contato"); setCodigo(""); setMsg(""); }}>Reenviar código</button>
    </>}
    {msg && <p className="ct-msg" role="alert">{msg}</p>}
  </div>;
}
