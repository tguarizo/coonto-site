import { query } from "@/lib/db";

// Resumo da leitura por turma, só em números agregados: o professor vê como a turma
// leu e decidiu, não o caminho individual de cada aluno.
export type ClassReading = {
  started: number; finished: number;
  endings: { ending: string; title: string; n: number }[];
  postures: { posture: string; n: number }[];
  decisions: { decision: string; posture: string; n: number }[];
};

export async function classroomReading(organizationId: string, classroomId: string, work = "alienista"): Promise<ClassReading> {
  const students = `SELECT e.user_id FROM classroom_enrollments e WHERE e.organization_id=$1 AND e.classroom_id=$2`;
  const [counts, endings, postures, decisions] = await Promise.all([
    query<{ started: string; finished: string }>(`SELECT
        COUNT(DISTINCT user_id) FILTER (WHERE kind IN ('inicio','retomada','capitulo'))::text started,
        COUNT(DISTINCT user_id) FILTER (WHERE kind='final')::text finished
      FROM reading_events WHERE work=$3 AND user_id IN (${students})`, [organizationId, classroomId, work]),
    query<{ ending: string; title: string; n: string }>(`SELECT ending, MAX(ending_title) title, COUNT(DISTINCT user_id)::text n
      FROM (SELECT DISTINCT ON (user_id) user_id, ending, ending_title FROM reading_events
            WHERE work=$3 AND kind='final' AND user_id IN (${students}) ORDER BY user_id, created_at DESC) f
      GROUP BY ending ORDER BY COUNT(*) DESC`, [organizationId, classroomId, work]),
    query<{ posture: string; n: string }>(`SELECT posture, COUNT(*)::text n FROM
        (SELECT DISTINCT ON (user_id, decision) user_id, decision, posture FROM reading_events
         WHERE work=$3 AND kind='decisao' AND posture IS NOT NULL AND user_id IN (${students}) ORDER BY user_id, decision, created_at DESC) d
      GROUP BY posture ORDER BY COUNT(*) DESC`, [organizationId, classroomId, work]),
    query<{ decision: string; posture: string; n: string }>(`SELECT decision, posture, COUNT(*)::text n FROM
        (SELECT DISTINCT ON (user_id, decision) user_id, decision, posture FROM reading_events
         WHERE work=$3 AND kind='decisao' AND posture IS NOT NULL AND user_id IN (${students}) ORDER BY user_id, decision, created_at DESC) d
      GROUP BY decision, posture ORDER BY decision, COUNT(*) DESC`, [organizationId, classroomId, work]),
  ]);
  return {
    started: Number(counts.rows[0]?.started || 0), finished: Number(counts.rows[0]?.finished || 0),
    endings: endings.rows.map(r => ({ ...r, n: Number(r.n) })),
    postures: postures.rows.map(r => ({ ...r, n: Number(r.n) })),
    decisions: decisions.rows.map(r => ({ ...r, n: Number(r.n) })),
  };
}

export async function overallReading(work?: string) {
  const w = work || null;
  const r = await query<{ work: string; readers: string; finished: string; decisions: string }>(`SELECT work,
      COUNT(DISTINCT COALESCE(user_id,sid)) FILTER (WHERE kind IN ('inicio','retomada'))::text readers,
      COUNT(DISTINCT COALESCE(user_id,sid)) FILTER (WHERE kind='final')::text finished,
      COUNT(*) FILTER (WHERE kind='decisao')::text decisions
    FROM reading_events WHERE ($1::text IS NULL OR work=$1) GROUP BY work ORDER BY work`, [w]);
  const e = await query<{ work: string; ending: string; title: string; n: string }>(`SELECT work, ending, MAX(ending_title) title, COUNT(*)::text n
    FROM (SELECT DISTINCT ON (work, COALESCE(user_id,sid)) work, ending, ending_title FROM reading_events WHERE kind='final' ORDER BY work, COALESCE(user_id,sid), created_at DESC) f
    GROUP BY work, ending ORDER BY work, COUNT(*) DESC`);
  return { works: r.rows, endings: e.rows };
}
