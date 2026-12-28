import { requireUser } from '@/lib/auth';
import { requireCrmHost } from '@/lib/admin-host';
import { query } from '@/lib/db';
import { SiteHeader } from '@/components/site-header';
import { baseUrl } from '@/lib/corporate';
import { acaoCadastrarEmpresa } from './actions';

export const dynamic = 'force-dynamic';
const SEGMENTOS = ['Construção civil', 'Metalurgia', 'Indústria', 'Comércio e varejo', 'Serviços', 'Saúde', 'Tecnologia', 'Agronegócio', 'Financeiro', 'Setor público', 'Educação', 'Outro'];

export default async function Empresas({ searchParams }: { searchParams: Promise<{ salvo?: string; erro?: string }> }) {
  await requireCrmHost();
  const user = await requireUser('/backoffice/empresas');
  if (user.role !== 'admin') return <main className="page"><SiteHeader /><h1>Área restrita</h1></main>;
  const p = await searchParams;
  const empresas = (await query<{ id: string; name: string; segment: string | null; gestores: string | null; turmas: number; participantes: number }>(
    `SELECT o.id,o.name,o.segment,
       (SELECT string_agg(u.name||' · '||COALESCE(u.email,''),', ') FROM organization_memberships m JOIN users u ON u.id=m.user_id WHERE m.organization_id=o.id AND m.role='manager' AND m.status='active') AS gestores,
       (SELECT COUNT(*)::int FROM corporate_cohorts c WHERE c.organization_id=o.id) AS turmas,
       (SELECT COUNT(*)::int FROM corporate_participants cp JOIN corporate_cohorts c ON c.classroom_id=cp.classroom_id WHERE c.organization_id=o.id AND cp.removed_at IS NULL) AS participantes
     FROM organizations o WHERE o.kind='company' ORDER BY o.created_at DESC`)).rows;
  const turmas = (await query<{ id: string; organization_id: string; name: string; starts_on: string; status: string }>(
    `SELECT c.classroom_id AS id,c.organization_id,cl.name,c.starts_on::text,c.status FROM corporate_cohorts c JOIN classrooms cl ON cl.id=c.classroom_id ORDER BY c.starts_on DESC`)).rows;
  const painel = baseUrl();
  return <main className="page"><SiteHeader /><div className="content member-page">
    <section className="page-hero"><span className="section-kicker">COONTO CORPORATE</span><h1>Empresas e gestores</h1>
      <p>O Coonto cadastra a empresa e libera o gestor responsável. Daí em diante, o gestor entra em <a href={`${painel}/turma`}>{painel.replace('https://', '')}/turma</a> com um código no e-mail, cria a turma e coloca os participantes.</p>
      {p.salvo && <p role="status">Empresa cadastrada. Avise o gestor para entrar no painel com o e-mail informado.</p>}
      {p.erro && <p role="alert">Não foi possível cadastrar: {p.erro}</p>}
    </section>
    <section className="dashboard-card"><h2>Cadastrar empresa e gestor</h2>
      <form action={acaoCadastrarEmpresa} className="crm-inline-form">
        <label className="field">Empresa<input name="empresa" required minLength={2} maxLength={200} /></label>
        <label className="field">Segmento<select name="segmento"><option value="">Não informado</option>{SEGMENTOS.map(s => <option key={s}>{s}</option>)}</select></label>
        <label className="field">Nome do gestor<input name="nome" required minLength={2} maxLength={120} /></label>
        <label className="field">E-mail do gestor<input name="email" type="email" required maxLength={320} /></label>
        <label className="field">Celular do gestor<input name="celular" type="tel" placeholder="(11) 98765-4321" /></label>
        <button className="button button-primary">Cadastrar</button>
      </form>
    </section>
    {empresas.map(e => <section className="dashboard-card" key={e.id}>
      <h2>{e.name}</h2>
      <p>{e.segment || 'Segmento não informado'} · {e.turmas} turma(s) · {e.participantes} participante(s)</p>
      <p>Gestor: {e.gestores || 'nenhum'}</p>
      {turmas.filter(t => t.organization_id === e.id).map(t => <p key={t.id}><a href={`${painel}/turma/${t.id}`}>{t.name}</a> · início {t.starts_on.split('-').reverse().join('/')} · {t.status === 'draft' ? 'convites não enviados' : t.status === 'active' ? 'em andamento' : 'encerrada'}</p>)}
    </section>)}
  </div></main>;
}
