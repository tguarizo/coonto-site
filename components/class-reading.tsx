import type { ClassReading } from "@/lib/reading-report";

const nomes: Record<string, string> = { confiar: "Confiar", questionar: "Questionar", proteger: "Proteger" };

function Barras({ itens }: { itens: { label: string; n: number }[] }) {
  const max = Math.max(1, ...itens.map(i => i.n));
  return <div style={{ display: "grid", gap: 8 }}>{itens.map(i => <div key={i.label} style={{ display: "grid", gridTemplateColumns: "180px 1fr 40px", gap: 10, alignItems: "center" }}>
    <span>{i.label}</span><span style={{ height: 12, borderRadius: 6, background: "#e6ebf5" }}><span style={{ display: "block", height: 12, borderRadius: 6, width: `${(i.n / max) * 100}%`, background: "#2454ff" }} /></span><strong>{i.n}</strong></div>)}</div>;
}

export function ClassReadingCard({ name, data }: { name: string; data: ClassReading }) {
  return <article className="dashboard-card" style={{ display: "grid", gap: 18 }}>
    <div style={{ display: "flex", justifyContent: "space-between", flexWrap: "wrap", gap: 10 }}><h3 style={{ margin: 0 }}>{name} · O Alienista</h3>
      <span>{data.started} começaram · <strong>{data.finished} terminaram</strong></span></div>
    {data.finished > 0 ? <div><strong>Onde a turma chegou</strong><Barras itens={data.endings.map(e => ({ label: e.title || e.ending, n: e.n }))} /></div> : <p>Ninguém da turma chegou ao final ainda.</p>}
    {data.postures.length > 0 && <div><strong>Como a turma decidiu</strong><Barras itens={data.postures.map(p => ({ label: nomes[p.posture] || p.posture, n: p.n }))} /></div>}
    <p style={{ margin: 0, color: "#5d6782", fontSize: ".9rem" }}>Números da turma toda. O caminho de cada aluno não é mostrado.</p>
  </article>;
}
