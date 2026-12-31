import { query } from "@/lib/db";
import { recordCrmEvent } from "@/lib/crm-events";
import { sendEmail } from "@/lib/message-provider.cjs";

const kinds = ["sala", "escola", "rede", "governo", "empresa"] as const;
const text = (v: unknown, max: number) => String(v ?? "").trim().slice(0, max);

export async function POST(request: Request) {
  try {
    const body = await request.json() as Record<string, unknown>;
    const kind = text(body.kind, 20) as typeof kinds[number];
    const name = text(body.name, 160), email = text(body.email, 320).toLowerCase(), organization = text(body.organization, 200);
    if (!kinds.includes(kind) || !name || !organization || !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email))
      return Response.json({ error: "Dados incompletos" }, { status: 400 });
    if (text(body.website, 200)) return Response.json({ ok: true }, { status: 201 }); // armadilha para robôs
    const line = kind === "empresa" || text(body.line, 20) === "corporate" ? "corporate" : "literatura";
    const people = Number.parseInt(text(body.people, 9), 10);
    // Pedido vindo de uma landing em outro idioma: a equipe precisa saber em que língua responder.
    const idiomas: Record<string, string> = { en: "inglês", es: "espanhol", "pt-PT": "português de Portugal" };
    const idioma = idiomas[text(body.lang, 10)] || "";
    const mensagem = [idioma && `[Pedido feito na página em ${idioma}]`, text(body.message, 4000)].filter(Boolean).join("\n") || null;
    const id = crypto.randomUUID();
    await query(`INSERT INTO license_requests (id,line,kind,name,email,phone,organization,role,people,city,state,works,message)
      VALUES ($1,$2,$3,$4,$5,$6,$7,$8,$9,$10,$11,$12,$13)`,
      [id, line, kind, name, email, text(body.phone, 40) || null, organization, text(body.role, 120) || null,
        Number.isFinite(people) && people > 0 ? people : null, text(body.city, 120) || null, text(body.state, 2).toUpperCase() || null,
        text(body.works, 400) || null, mensagem]);
    await recordCrmEvent({ type: "license_request_received", relatedType: "license_request", relatedId: id, channel: `${line}:${kind}` });
    // Aviso para a equipe: um pedido não pode ficar parado no CRM sem ninguém saber.
    const equipe = (process.env.NOTIFY_EMAILS || process.env.ADMIN_EMAILS || "").split(",").map(x => x.trim()).filter(Boolean);
    if (equipe.length) {
      const linhas = [
        `Novo pedido de proposta (${line === "corporate" ? "Coonto Corporate" : "Coonto Literatura"}, ${kind})`, "",
        idioma && `Idioma da página: ${idioma} (responda nesse idioma)`,
        `Organização: ${organization}`, `Nome: ${name}`, `E-mail: ${email}`,
        text(body.phone, 40) && `Telefone: ${text(body.phone, 40)}`, text(body.role, 120) && `Cargo: ${text(body.role, 120)}`,
        Number.isFinite(people) && people > 0 && `Pessoas: ${people}`,
        (text(body.city, 120) || text(body.state, 2)) && `Local: ${[text(body.city, 120), text(body.state, 2).toUpperCase()].filter(Boolean).join(" / ")}`,
        text(body.works, 400) && `Obras: ${text(body.works, 400)}`, text(body.message, 4000) && `\nMensagem:\n${text(body.message, 4000)}`,
        "", "O pedido está no CRM, em Propostas (crm.coonto.com/backoffice/propostas).",
      ].filter(Boolean).join("\n");
      await Promise.allSettled(equipe.map(to => sendEmail(to, `Coonto: novo pedido de ${organization}`, linhas)));
    }
    return Response.json({ ok: true }, { status: 201 });
  } catch (error) {
    console.error("license_request_failed", error);
    return Response.json({ error: "Serviço temporariamente indisponível" }, { status: 503 });
  }
}
