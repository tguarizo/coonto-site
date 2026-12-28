// Coonto Corporate: empresa, turma, participantes, corrida e mensagens.
// Regras de acesso ficam aqui, perto das consultas, para nenhuma tela esquecer de checar.
import { randomBytes, createHash, randomUUID } from "node:crypto";
import { query } from "@/lib/db";
import { transaction } from "@/lib/transaction";
import { loginContact } from "@/lib/login-contact";
import { sendEmail, sendSms } from "@/lib/message-provider.cjs";

export const TOTAL_DECISOES = 17;
export const LIMITE_LEMBRETE_HORAS = 20;
const hash = (v: string) => createHash("sha256").update(v).digest("hex");

export type Etapa = "lista" | "convite_enviado" | "convite_aberto" | "aceite" | "obra" | "obra_concluida" | "pratica_1" | "pratica_2" | "pratica_3";
export const ETAPAS: { id: Etapa; rotulo: string }[] = [
  { id: "lista", rotulo: "Na lista" },
  { id: "convite_enviado", rotulo: "Convite enviado" },
  { id: "convite_aberto", rotulo: "Convite aberto" },
  { id: "aceite", rotulo: "Aceite feito" },
  { id: "obra", rotulo: "Na obra" },
  { id: "obra_concluida", rotulo: "Obra concluída" },
  { id: "pratica_1", rotulo: "Situação 1" },
  { id: "pratica_2", rotulo: "Situação 2" },
  { id: "pratica_3", rotulo: "Situação 3" },
];

export function baseUrl() {
  const d = process.env.CORPORATE_DOMAIN;
  return d ? `https://${d}` : `https://${process.env.DOMAIN || "coonto.com"}/corporate`;
}

/* ---------- Leitura da lista de participantes (planilha colada ou CSV) ---------- */
export type LinhaParticipante = { nome: string; apelido: string; email: string; celular: string };
export type ErroLinha = { linha: number; texto: string; motivo: string };

export function lerParticipantes(texto: string): { ok: LinhaParticipante[]; erros: ErroLinha[] } {
  const ok: LinhaParticipante[] = [], erros: ErroLinha[] = [];
  const vistosEmail = new Set<string>(), vistosCel = new Set<string>();
  const linhas = texto.replace(/\r/g, "").split("\n");
  linhas.forEach((bruta, i) => {
    const t = bruta.trim();
    if (!t) return;
    const sep = t.includes("\t") ? "\t" : t.includes(";") ? ";" : ",";
    const c = t.split(sep).map(x => x.trim().replace(/^"|"$/g, ""));
    if (i === 0 && /nome/i.test(c[0] || "") && /mail/i.test(t)) return; // cabeçalho
    const [nome = "", apelidoOuEmail = "", a3 = "", a4 = ""] = c;
    // Aceita "nome; apelido; e-mail; celular" e "nome; e-mail; celular" (apelido = primeiro nome).
    const tem4 = c.length >= 4;
    const apelido = (tem4 ? apelidoOuEmail : nome.split(/\s+/)[0]) || "";
    const emailBruto = tem4 ? a3 : apelidoOuEmail, celBruto = tem4 ? a4 : a3;
    const email = loginContact({ channel: "email", email: emailBruto });
    const cel = loginContact({ channel: "sms", phone: celBruto });
    const erro = (motivo: string) => erros.push({ linha: i + 1, texto: t.slice(0, 120), motivo });
    if (nome.length < 3) return erro("Falta o nome completo");
    if (!email) return erro("E-mail inválido");
    if (!cel) return erro("Celular inválido (use DDD + número)");
    if (vistosEmail.has(email.value)) return erro("E-mail repetido na lista");
    if (vistosCel.has(cel.value)) return erro("Celular repetido na lista");
    vistosEmail.add(email.value); vistosCel.add(cel.value);
    ok.push({ nome: nome.replace(/\s+/g, " ").slice(0, 120), apelido: apelido.slice(0, 40), email: email.value, celular: cel.value });
  });
  return { ok, erros };
}

/* ---------- Acesso ---------- */
type Papel = "admin" | "gestor" | null;
export async function papelNaEmpresa(userId: string, organizationId: string): Promise<Papel> {
  const r = await query<{ role: string; admin: boolean }>(
    `SELECT COALESCE(m.role,'') AS role, (u.role='admin') AS admin FROM users u
       LEFT JOIN organization_memberships m ON m.user_id=u.id AND m.organization_id=$2 AND m.status='active'
       AND m.valid_from<=NOW() AND (m.valid_until IS NULL OR m.valid_until>NOW())
     WHERE u.id=$1`, [userId, organizationId]);
  const row = r.rows[0];
  if (!row) return null;
  if (row.role === "manager") return "gestor";
  return row.admin ? "admin" : null;
}
async function turmaDaEmpresa(classroomId: string) {
  const r = await query<{ organization_id: string; name: string; work_slug: string; starts_on: string; status: string; empresa: string }>(
    `SELECT c.organization_id, cl.name, c.work_slug, c.starts_on::text, c.status, o.name AS empresa
       FROM corporate_cohorts c JOIN classrooms cl ON cl.id=c.classroom_id JOIN organizations o ON o.id=c.organization_id
      WHERE c.classroom_id=$1`, [classroomId]);
  return r.rows[0] || null;
}
export async function podeGerirTurma(userId: string, classroomId: string) {
  const t = await turmaDaEmpresa(classroomId);
  if (!t) return null;
  return (await papelNaEmpresa(userId, t.organization_id)) ? t : null;
}

/* ---------- Coonto: cadastrar empresa e liberar o gestor ---------- */
export async function cadastrarEmpresa(adminId: string, dados: { empresa: string; segmento?: string; gestorNome: string; gestorEmail: string; gestorCelular?: string }) {
  const empresa = dados.empresa.trim(), nome = dados.gestorNome.trim();
  const email = loginContact({ channel: "email", email: dados.gestorEmail });
  const cel = dados.gestorCelular ? loginContact({ channel: "sms", phone: dados.gestorCelular }) : null;
  if (empresa.length < 2 || nome.length < 2 || !email) throw new Error("Confira empresa, nome e e-mail do gestor.");
  if (dados.gestorCelular && !cel) throw new Error("Celular do gestor inválido.");
  return transaction(async client => {
    const admin = await client.query<{ role: string }>("SELECT role FROM users WHERE id=$1", [adminId]);
    if (admin.rows[0]?.role !== "admin") throw new Error("Acesso negado");
    const orgId = randomUUID();
    await client.query("INSERT INTO organizations(id,name,kind,segment) VALUES($1,$2,'company',$3)", [orgId, empresa, dados.segmento?.trim() || null]);
    const userId = await garantirPessoa(client, nome, email.value, cel?.value || null);
    await client.query(`INSERT INTO organization_memberships(organization_id,user_id,role) VALUES($1,$2,'manager')
      ON CONFLICT(organization_id,user_id) DO UPDATE SET role='manager',status='active',valid_until=NULL,revoked_at=NULL`, [orgId, userId]);
    await client.query("INSERT INTO crm_events(id,event_type,user_id,related_type,related_id,metadata) VALUES($1,'corporate_company_created',$2,'organization',$3,$4::jsonb)",
      [randomUUID(), adminId, orgId, JSON.stringify({ empresa, gestor: email.value })]);
    return orgId;
  });
}

type Cliente = { query: <R extends Record<string, unknown> = Record<string, unknown>>(sql: string, v?: unknown[]) => Promise<{ rows: R[] }> };
async function garantirPessoa(client: Cliente, nome: string, email: string, celular: string | null) {
  const ex = await client.query<{ id: string; phone: string | null }>("SELECT id,phone FROM users WHERE email=$1", [email]);
  if (ex.rows[0]) {
    const id = ex.rows[0].id;
    if (celular && !ex.rows[0].phone) {
      const dono = await client.query<{ id: string }>("SELECT id FROM users WHERE phone=$1", [celular]);
      if (!dono.rows[0]) await client.query("UPDATE users SET phone=$2 WHERE id=$1", [id, celular]);
    }
    return id;
  }
  const dono = celular ? await client.query<{ id: string }>("SELECT id FROM users WHERE phone=$1", [celular]) : { rows: [] };
  const id = randomUUID();
  await client.query("INSERT INTO users(id,email,phone,name,account_kind,plan) VALUES($1,$2,$3,$4,'guest','guest')", [id, email, dono.rows[0] ? null : celular, nome]);
  return id;
}

/* ---------- Gestor: empresas, turmas e lista ---------- */
export async function empresasDoGestor(userId: string) {
  return (await query<{ id: string; name: string }>(
    `SELECT o.id,o.name FROM organizations o
      WHERE o.kind='company' AND o.status='active' AND (
        EXISTS (SELECT 1 FROM organization_memberships m WHERE m.organization_id=o.id AND m.user_id=$1 AND m.role='manager' AND m.status='active' AND (m.valid_until IS NULL OR m.valid_until>NOW()))
        OR EXISTS (SELECT 1 FROM users u WHERE u.id=$1 AND u.role='admin'))
      ORDER BY o.name`, [userId])).rows;
}

export async function turmasDoGestor(userId: string) {
  const empresas = await empresasDoGestor(userId);
  if (!empresas.length) return { empresas, turmas: [] };
  const turmas = (await query<{ id: string; organization_id: string; name: string; starts_on: string; status: string; participantes: number }>(
    `SELECT c.classroom_id AS id,c.organization_id,cl.name,c.starts_on::text,c.status,
            (SELECT COUNT(*)::int FROM corporate_participants p WHERE p.classroom_id=c.classroom_id AND p.removed_at IS NULL) AS participantes
       FROM corporate_cohorts c JOIN classrooms cl ON cl.id=c.classroom_id
      WHERE c.organization_id = ANY($1::text[]) ORDER BY c.starts_on DESC, cl.name`, [empresas.map(e => e.id)])).rows;
  return { empresas, turmas };
}

export async function criarTurma(userId: string, organizationId: string, nome: string, inicio: string) {
  if (!(await papelNaEmpresa(userId, organizationId))) throw new Error("Acesso negado");
  const n = nome.trim();
  if (n.length < 2 || n.length > 120) throw new Error("Dê um nome à turma.");
  if (!/^\d{4}-\d{2}-\d{2}$/.test(inicio)) throw new Error("Informe a data de início.");
  return transaction(async client => {
    const id = randomUUID();
    await client.query("INSERT INTO classrooms(id,organization_id,name) VALUES($1,$2,$3)", [id, organizationId, n]);
    await client.query("INSERT INTO corporate_cohorts(classroom_id,organization_id,starts_on,created_by) VALUES($1,$2,$3,$4)", [id, organizationId, inicio, userId]);
    return id;
  });
}

export async function incluirParticipantes(userId: string, classroomId: string, linhas: LinhaParticipante[]) {
  const t = await podeGerirTurma(userId, classroomId);
  if (!t) throw new Error("Acesso negado");
  let incluidos = 0;
  await transaction(async client => {
    for (const l of linhas) {
      const pid = await garantirPessoa(client, l.nome, l.email, l.celular);
      await client.query(`INSERT INTO organization_memberships(organization_id,user_id,role) VALUES($1,$2,'student')
        ON CONFLICT(organization_id,user_id) DO NOTHING`, [t.organization_id, pid]);
      await client.query(`INSERT INTO classroom_enrollments(organization_id,classroom_id,user_id) VALUES($1,$2,$3)
        ON CONFLICT(classroom_id,user_id) DO NOTHING`, [t.organization_id, classroomId, pid]);
      const r = await client.query(`INSERT INTO corporate_participants(classroom_id,user_id,full_name,nickname,email,phone) VALUES($1,$2,$3,$4,$5,$6)
        ON CONFLICT(classroom_id,user_id) DO UPDATE SET removed_at=NULL,full_name=EXCLUDED.full_name,nickname=EXCLUDED.nickname,email=EXCLUDED.email,phone=EXCLUDED.phone
        RETURNING user_id`, [classroomId, pid, l.nome, l.apelido || l.nome.split(" ")[0], l.email, l.celular]);
      if (r.rows.length) incluidos++;
    }
  });
  return incluidos;
}

export async function removerParticipante(userId: string, classroomId: string, participanteId: string) {
  if (!(await podeGerirTurma(userId, classroomId))) throw new Error("Acesso negado");
  await query("UPDATE corporate_participants SET removed_at=NOW(), invite_token_hash=NULL WHERE classroom_id=$1 AND user_id=$2", [classroomId, participanteId]);
}

/* ---------- A corrida ---------- */
export type LinhaCorrida = {
  userId: string; nome: string; apelido: string; email: string; celular: string;
  etapa: Etapa; decisoes: number; saiu: boolean; ultimaMensagem: string | null; podeLembrar: boolean;
};
export function etapaDe(p: { invited_at: unknown; invite_opened_at: unknown; accepted_at: unknown; decisoes: number; terminou: boolean; praticas: number }): Etapa {
  if (p.praticas >= 3) return "pratica_3";
  if (p.praticas === 2) return "pratica_2";
  if (p.praticas === 1) return "pratica_1";
  if (p.terminou) return "obra_concluida";
  if (p.decisoes > 0) return "obra";
  if (p.accepted_at) return "aceite";
  if (p.invite_opened_at) return "convite_aberto";
  if (p.invited_at) return "convite_enviado";
  return "lista";
}

export async function corrida(userId: string, classroomId: string) {
  const t = await podeGerirTurma(userId, classroomId);
  if (!t) return null;
  const rows = (await query<{ user_id: string; full_name: string; nickname: string; email: string; phone: string; invited_at: string | null; invite_opened_at: string | null; accepted_at: string | null; opted_out_at: string | null; decisoes: number; terminou: boolean; praticas: number; ultima: string | null }>(
    `SELECT p.user_id,p.full_name,p.nickname,p.email,p.phone,p.invited_at,p.invite_opened_at,p.accepted_at,p.opted_out_at,
       (SELECT COUNT(DISTINCT e.decision)::int FROM reading_events e WHERE e.user_id=p.user_id AND e.work=c.work_slug AND e.kind='decisao' AND e.created_at>=c.created_at) AS decisoes,
       EXISTS (SELECT 1 FROM reading_events e WHERE e.user_id=p.user_id AND e.work=c.work_slug AND e.kind='final' AND e.created_at>=c.created_at) AS terminou,
       (SELECT COUNT(*)::int FROM corporate_practice_answers a WHERE a.classroom_id=p.classroom_id AND a.user_id=p.user_id) AS praticas,
       (SELECT MAX(m.created_at)::text FROM corporate_messages m WHERE m.classroom_id=p.classroom_id AND m.user_id=p.user_id AND m.status='sent') AS ultima
     FROM corporate_participants p JOIN corporate_cohorts c ON c.classroom_id=p.classroom_id
    WHERE p.classroom_id=$1 AND p.removed_at IS NULL ORDER BY p.full_name`, [classroomId])).rows;
  const agora = Date.now();
  const linhas: LinhaCorrida[] = rows.map(r => {
    const etapa = etapaDe({ ...r, decisoes: Math.min(r.decisoes, TOTAL_DECISOES) });
    const recente = r.ultima ? agora - new Date(r.ultima).getTime() < LIMITE_LEMBRETE_HORAS * 3600e3 : false;
    return {
      userId: r.user_id, nome: r.full_name, apelido: r.nickname, email: r.email, celular: r.phone, etapa,
      decisoes: Math.min(r.decisoes, TOTAL_DECISOES), saiu: Boolean(r.opted_out_at), ultimaMensagem: r.ultima,
      podeLembrar: !recente && !r.opted_out_at && etapa !== "pratica_3",
    };
  });
  // Ordem por etapa, nunca por velocidade: quem está mais atrás aparece primeiro, para o follow-up.
  const ordem = (e: Etapa) => ETAPAS.findIndex(x => x.id === e);
  linhas.sort((a, b) => ordem(a.etapa) - ordem(b.etapa) || a.nome.localeCompare(b.nome, "pt-BR"));
  return { turma: t, linhas };
}

/* ---------- Convites e lembretes ---------- */
function novoToken() { return randomBytes(24).toString("base64url"); }

async function enviar(classroomId: string, p: { user_id: string; nickname: string; email: string; phone: string }, kind: string, assunto: string, textoEmail: string, textoSms: string, sentBy: string | null) {
  let algum = false;
  for (const canal of ["email", "sms"] as const) {
    try {
      if (canal === "email") await sendEmail(p.email, assunto, textoEmail);
      else await sendSms(p.phone, textoSms, randomUUID());
      algum = true;
      await query("INSERT INTO corporate_messages(classroom_id,user_id,kind,channel,status,sent_by) VALUES($1,$2,$3,$4,'sent',$5)", [classroomId, p.user_id, kind, canal, sentBy]);
    } catch (e) {
      console.error("corporate_message_failed", { kind, canal, motivo: (e as Error).message });
      await query("INSERT INTO corporate_messages(classroom_id,user_id,kind,channel,status,sent_by) VALUES($1,$2,$3,$4,'failed',$5)", [classroomId, p.user_id, kind, canal, sentBy]);
    }
  }
  return algum;
}

function textosConvite(apelido: string, empresa: string, link: string) {
  return {
    assunto: "Sua vivência de O Alienista está pronta",
    email: `Oi, ${apelido}.\n\nA ${empresa} convidou você para a vivência de O Alienista, de Machado de Assis, no Coonto Corporate.\n\nVocê decide no lugar dos personagens, no seu ritmo: são cerca de 2 horas, em sessões curtas, no celular ou no computador. Depois vêm três situações de trabalho de 5 minutos, uma por semana.\n\nEntre pelo seu link pessoal:\n${link}\n\nO link é só seu. Qualquer dúvida, responda este e-mail.\n\nCoonto Corporate`,
    sms: `Coonto: ${apelido}, a ${empresa} convidou voce para a vivencia de O Alienista. Seu link pessoal: ${link}`,
  };
}

export async function enviarConvites(userId: string, classroomId: string) {
  const t = await podeGerirTurma(userId, classroomId);
  if (!t) throw new Error("Acesso negado");
  const pend = (await query<{ user_id: string; nickname: string; email: string; phone: string }>(
    "SELECT user_id,nickname,email,phone FROM corporate_participants WHERE classroom_id=$1 AND removed_at IS NULL AND invited_at IS NULL AND opted_out_at IS NULL", [classroomId])).rows;
  let enviados = 0;
  for (const p of pend) {
    const token = novoToken();
    await query("UPDATE corporate_participants SET invite_token_hash=$3 WHERE classroom_id=$1 AND user_id=$2", [classroomId, p.user_id, hash(token)]);
    const tx = textosConvite(p.nickname, t.empresa, `${baseUrl()}/convite/${token}`);
    if (await enviar(classroomId, p, "convite", tx.assunto, tx.email, tx.sms, userId)) {
      await query("UPDATE corporate_participants SET invited_at=NOW() WHERE classroom_id=$1 AND user_id=$2", [classroomId, p.user_id]);
      enviados++;
    }
  }
  await query("UPDATE corporate_cohorts SET status='active',updated_at=NOW() WHERE classroom_id=$1 AND status='draft'", [classroomId]);
  return { enviados, total: pend.length };
}

export async function lembrar(userId: string, classroomId: string, participanteId: string) {
  const dados = await corrida(userId, classroomId);
  if (!dados) throw new Error("Acesso negado");
  const l = dados.linhas.find(x => x.userId === participanteId);
  if (!l) throw new Error("Participante não encontrado");
  if (!l.podeLembrar) return { ok: false, motivo: "Já recebeu uma mensagem nas últimas 20 horas." };
  const p = { user_id: l.userId, nickname: l.apelido, email: l.email, phone: l.celular };
  const empresa = dados.turma.empresa;
  let assunto: string, email: string, sms: string;
  if (["lista", "convite_enviado", "convite_aberto"].includes(l.etapa)) {
    // Novo link a cada lembrete: o anterior deixa de valer.
    const token = novoToken();
    await query("UPDATE corporate_participants SET invite_token_hash=$3, invited_at=COALESCE(invited_at,NOW()) WHERE classroom_id=$1 AND user_id=$2", [classroomId, l.userId, hash(token)]);
    const tx = textosConvite(l.apelido, empresa, `${baseUrl()}/convite/${token}`);
    assunto = "Lembrete: " + tx.assunto; email = tx.email; sms = tx.sms;
  } else {
    const link = `${baseUrl()}/meu-ciclo`;
    assunto = "A vila de Itaguaí espera sua decisão";
    email = `Oi, ${l.apelido}.\n\nSua vivência de O Alienista continua de onde você parou. Faltam poucos minutos para a próxima decisão.\n\n${link}\n\nCoonto Corporate`;
    sms = `Coonto: ${l.apelido}, a vila de Itaguai espera sua decisao. Continue de onde parou: ${link}`;
  }
  const ok = await enviar(classroomId, p, "lembrete_gestor", assunto, email, sms, userId);
  return ok ? { ok: true } : { ok: false, motivo: "Não foi possível enviar agora. Tente de novo mais tarde." };
}

/* ---------- Participante ---------- */
export async function abrirConvite(token: string) {
  if (!/^[A-Za-z0-9_-]{20,64}$/.test(token)) return null;
  const r = await query<{ classroom_id: string; user_id: string; nickname: string; email: string; phone: string; empresa: string; turma: string; removed_at: string | null }>(
    `SELECT p.classroom_id,p.user_id,p.nickname,p.email,p.phone,o.name AS empresa,cl.name AS turma,p.removed_at
       FROM corporate_participants p JOIN corporate_cohorts c ON c.classroom_id=p.classroom_id
       JOIN organizations o ON o.id=c.organization_id JOIN classrooms cl ON cl.id=c.classroom_id
      WHERE p.invite_token_hash=$1`, [hash(token)]);
  const p = r.rows[0];
  if (!p || p.removed_at) return null;
  await query("UPDATE corporate_participants SET invite_opened_at=COALESCE(invite_opened_at,NOW()) WHERE classroom_id=$1 AND user_id=$2", [p.classroom_id, p.user_id]);
  return p;
}

export const FRASES_AUTOPERCEPCAO = [
  { id: "discorda", texto: "Quando discordo do meu chefe, eu digo." },
  { id: "confia", texto: "Confio nas decisões de quem sabe mais do assunto, sem precisar conferir." },
  { id: "espera", texto: "Em reunião, espero ver o que os outros pensam antes de falar." },
  { id: "mantem", texto: "Mantenho minha posição mesmo quando quem manda muda de opinião." },
];

export async function meusCiclos(userId: string) {
  return (await query<{ classroom_id: string; turma: string; empresa: string; nickname: string; accepted_at: string | null; self_assessment: Record<string, number> | null; opted_out_at: string | null; work_slug: string; decisoes: number; terminou: boolean; praticas: number }>(
    `SELECT p.classroom_id,cl.name AS turma,o.name AS empresa,p.nickname,p.accepted_at,p.self_assessment,p.opted_out_at,c.work_slug,
       (SELECT COUNT(DISTINCT e.decision)::int FROM reading_events e WHERE e.user_id=p.user_id AND e.work=c.work_slug AND e.kind='decisao' AND e.created_at>=c.created_at) AS decisoes,
       EXISTS (SELECT 1 FROM reading_events e WHERE e.user_id=p.user_id AND e.work=c.work_slug AND e.kind='final' AND e.created_at>=c.created_at) AS terminou,
       (SELECT COUNT(*)::int FROM corporate_practice_answers a WHERE a.classroom_id=p.classroom_id AND a.user_id=p.user_id) AS praticas
     FROM corporate_participants p JOIN corporate_cohorts c ON c.classroom_id=p.classroom_id
     JOIN classrooms cl ON cl.id=c.classroom_id JOIN organizations o ON o.id=c.organization_id
    WHERE p.user_id=$1 AND p.removed_at IS NULL ORDER BY c.starts_on DESC`, [userId])).rows;
}

export async function aceitar(userId: string, classroomId: string, autopercepcao: Record<string, number> | null) {
  let valida: Record<string, number> | null = null;
  if (autopercepcao) {
    valida = {};
    for (const f of FRASES_AUTOPERCEPCAO) {
      const v = Number(autopercepcao[f.id]);
      if (Number.isInteger(v) && v >= 1 && v <= 5) valida[f.id] = v;
    }
    if (!Object.keys(valida).length) valida = null;
  }
  const r = await query("UPDATE corporate_participants SET accepted_at=COALESCE(accepted_at,NOW()), self_assessment=COALESCE($3::jsonb,self_assessment) WHERE classroom_id=$1 AND user_id=$2 AND removed_at IS NULL RETURNING user_id",
    [classroomId, userId, valida ? JSON.stringify(valida) : null]);
  return r.rows.length > 0;
}

export async function sair(userId: string, classroomId: string) {
  await query("UPDATE corporate_participants SET opted_out_at=COALESCE(opted_out_at,NOW()) WHERE classroom_id=$1 AND user_id=$2", [classroomId, userId]);
}
