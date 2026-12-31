import { Fragment } from "react";
import { pedacos } from "@/lib/i18n";

/** Texto com **negrito** e [[link]] (o link usa o href informado). */
export function Rico({ texto, href }: { texto: string; href?: string }) {
  return <>{pedacos(texto).map((p, i) => p.b ? <strong key={i}>{p.t}</strong> : p.link ? <a key={i} className="cv-link" href={href}>{p.t}</a> : <Fragment key={i}>{p.t}</Fragment>)}</>;
}
