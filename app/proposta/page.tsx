import { seo } from "@/lib/seo";
import { CvHeader } from "@/components/cv-header";
import { CvFooter } from "@/components/cv-footer";
import { ProposalForm } from "@/components/proposal-form";

export const metadata = seo({ linha: "literatura", caminho: "/proposta", titulo: "Solicitar proposta — Coonto", descricao: "Peça uma proposta do Coonto para a sua escola, rede de ensino ou órgão público." });
type Kind = "sala" | "escola" | "rede" | "governo";

export default async function Proposta({ searchParams }: { searchParams: Promise<{ tipo?: string }> }) {
  const tipo = (await searchParams).tipo;
  const initial: Kind = (["sala", "escola", "rede", "governo"] as const).includes(tipo as Kind) ? tipo as Kind : "escola";
  return <main className="cv cv-claro">
    <CvHeader />
    <section className="cv-sec cv-dark"><div className="cv-wrap cv-split" style={{ alignItems: "start" }}>
      <div><p className="cv-kicker">Licença institucional</p><h1>Solicitar proposta</h1>
        <p className="cv-lead" style={{ marginTop: 20 }}>Para turmas, escolas, redes e secretarias. A licença é por aluno ativo, por ano letivo, e inclui todas as obras do site.</p>
        <ul className="cv-list"><li>Resposta por e-mail com a proposta</li><li>Piloto com uma turma, se a escola preferir começar pequeno</li><li>Contratos públicos com a documentação necessária</li></ul></div>
      <ProposalForm initialKind={initial} />
    </div></section>
    <CvFooter />
  </main>;
}
