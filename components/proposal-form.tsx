"use client";

import { useState } from "react";
import type { Idioma } from "@/lib/i18n";
import type { TextosComuns } from "@/lib/i18n-comum";

type Kind = "sala" | "escola" | "rede" | "governo" | "empresa";

// Textos originais (português do Brasil). Nos outros idiomas a landing passa os textos traduzidos em `t`.
const PT: TextosComuns["form"] = {
  ok: "Pedido recebido.", okP: "Vamos preparar a proposta e entrar em contato pelo e-mail informado.", voceE: "Você é de", empresa: "Empresa", publico: "Órgão público", quem: "Para quem é a licença?",
  escolaK: { sala: "Uma turma (piloto)", escola: "Escola", rede: "Rede de escolas", governo: "Secretaria de educação" },
  nome: "Seu nome", email: "E-mail", orgEmpresa: "Empresa", orgPublico: "Órgão ou prefeitura", orgEscola: "Escola", orgRede: "Rede ou mantenedora", orgGoverno: "Secretaria ou órgão",
  cargo: "Seu cargo", cargoCorp: "RH, gestão de pessoas, diretoria…", cargoEdu: "Coordenação, direção, professor…",
  pessoasCorp: "Quantas pessoas vão participar?", pessoasEdu: "Quantos alunos, aproximadamente?", telefone: "Telefone ou WhatsApp", cidade: "Cidade",
  temaCorp: "Que tema ou situação você quer trabalhar?", obrasEdu: "Quais obras interessam? (opcional)", enviando: "Enviando…", enviar: "Solicitar proposta", erro: "Não foi possível enviar. Confira a conexão e tente de novo.",
};

export function ProposalForm({ initialKind = "escola", corporate = false, idioma, t }: { initialKind?: Kind; corporate?: boolean; idioma?: Idioma; t?: TextosComuns["form"] }) {
  const L = t ?? PT;
  const traduzido = !!t;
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
  if (status === "ok") return <div className="cv-form cv-form-done" role="status"><strong>{L.ok}</strong><p>{L.okP}</p></div>;
  const peopleLabel = corporate ? L.pessoasCorp : L.pessoasEdu;
  return <form className="cv-form" onSubmit={submit}>
    {idioma && idioma !== "pt-BR" && <input type="hidden" name="lang" value={idioma} />}
    {!corporate && <fieldset className="cv-kinds"><legend>{L.quem}</legend>{(["sala", "escola", "rede", "governo"] as Kind[]).map(k => <label key={k} className={kind === k ? "on" : ""}><input type="radio" name="kind" value={k} checked={kind === k} onChange={() => setKind(k)} />{L.escolaK[k as "sala"]}</label>)}</fieldset>}
    {corporate && <><input type="hidden" name="line" value="corporate" /><fieldset className="cv-kinds"><legend>{L.voceE}</legend>{(["empresa", "governo"] as Kind[]).map(k => <label key={k} className={kind === k ? "on" : ""}><input type="radio" name="kind" value={k} checked={kind === k} onChange={() => setKind(k)} />{k === "empresa" ? L.empresa : L.publico}</label>)}</fieldset></>}
    <div className="cv-grid">
      <label>{L.nome}<input name="name" required autoComplete="name" /></label>
      <label>{L.email}<input name="email" type="email" required autoComplete="email" /></label>
      <label>{corporate ? (kind === "governo" ? L.orgPublico : L.orgEmpresa) : kind === "governo" ? L.orgGoverno : kind === "rede" ? L.orgRede : L.orgEscola}<input name="organization" required autoComplete="organization" /></label>
      <label>{L.cargo}<input name="role" placeholder={corporate ? L.cargoCorp : L.cargoEdu} /></label>
      <label>{peopleLabel}<input name="people" type="number" min={1} inputMode="numeric" /></label>
      <label>{L.telefone}<input name="phone" type="tel" autoComplete="tel" /></label>
      {!corporate && !traduzido && <><label>Cidade<input name="city" autoComplete="address-level2" /></label><label>Estado (UF)<input name="state" maxLength={2} autoComplete="address-level1" /></label></>}
      {traduzido && <label>{L.cidade}<input name="city" autoComplete="address-level2" /></label>}
    </div>
    <label>{corporate ? L.temaCorp : L.obrasEdu}<textarea name={corporate ? "message" : "works"} rows={3} /></label>
    <input name="website" tabIndex={-1} autoComplete="off" className="cv-hp" aria-hidden="true" />
    <button className="cv-btn cv-btn-main" type="submit" disabled={status === "sending"}>{status === "sending" ? L.enviando : L.enviar}</button>
    {status === "error" && <p className="cv-error" role="alert">{L.erro}</p>}
  </form>;
}
