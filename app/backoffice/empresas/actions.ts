'use server';
import { redirect } from 'next/navigation';
import { requireUser } from '@/lib/auth';
import { requireCrmHost } from '@/lib/admin-host';
import { cadastrarEmpresa } from '@/lib/corporate';

const t = (f: FormData, k: string) => String(f.get(k) || '').trim();
export async function acaoCadastrarEmpresa(form: FormData) {
  await requireCrmHost();
  const user = await requireUser('/backoffice/empresas');
  if (user.role !== 'admin') throw new Error('Acesso negado');
  let erro = '';
  try {
    await cadastrarEmpresa(user.userId, { empresa: t(form, 'empresa'), segmento: t(form, 'segmento'), gestorNome: t(form, 'nome'), gestorEmail: t(form, 'email'), gestorCelular: t(form, 'celular') });
  } catch (e) { erro = (e as Error).message; }
  redirect(erro ? `/backoffice/empresas?erro=${encodeURIComponent(erro)}` : '/backoffice/empresas?salvo=1');
}
