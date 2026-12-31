import { query } from "@/lib/db";
import { getCurrentUser } from "@/lib/auth";

const kinds = ["inicio", "retomada", "capitulo", "decisao", "final"];
const works = ["alienista", "lideranca", "regua", "completo", "mandarim", "bartleby", "lucanor"];
const s = (v: unknown, n: number) => (v == null ? null : String(v).slice(0, n) || null);
const i = (v: unknown) => (Number.isInteger(Number(v)) && v !== null && v !== "" ? Number(v) : null);

// Recebe os eventos do player. Falha em silêncio para nunca atrapalhar a leitura.
export async function POST(request: Request) {
  try {
    const b = await request.json() as Record<string, unknown>;
    const kind = String(b.tipo || ""), work = String(b.obra || "");
    if (!kinds.includes(kind) || !works.includes(work)) return new Response(null, { status: 204 });
    const user = await getCurrentUser().catch(() => null);
    await query(`INSERT INTO reading_events (user_id,sid,work,kind,chapter,decision,option_index,posture,option_text,ending,ending_title,position,total)
      VALUES ($1,$2,$3,$4,$5,$6,$7,$8,$9,$10,$11,$12,$13)`,
      [user?.userId || null, s(b.sid, 64), work, kind, i(b.capitulo), s(b.decisao, 40), i(b.opcao), s(b.postura, 20), s(b.texto, 300), s(b.final, 40), s(b.titulo, 160), i(b.pos), i(b.total)]);
  } catch (error) { console.error("reading_event_failed", error); }
  return new Response(null, { status: 204 });
}
