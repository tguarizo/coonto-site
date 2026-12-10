import { getCurrentUser } from "@/lib/auth";
import { query } from "@/lib/db";
import {institutionalWorkAccess} from "@/lib/institutional-license-access";

export const ALIENISTA_SLUG = "o-alienista";

export async function getMember() {
  const user = await getCurrentUser();
  if (!user) return null;
  await query("UPDATE users SET last_seen_at = NOW() WHERE id = $1", [user.userId]);
  return user;
}

export async function ensureWorkEntitlement(userId: string,slug:string,usage:"activate"|"used"|null=null,execute:typeof query=query) {
  const result = await execute<{ id: string;expires_at:Date|null }>("SELECT id,expires_at FROM entitlements WHERE user_id = $1 AND work_slug = $2 AND status = 'active' AND (expires_at IS NULL OR expires_at > NOW()) LIMIT 1", [userId, slug]);
  return result.rows[0] ?? await planAccess(userId,execute) ?? await institutionalWorkAccess(userId,slug,usage,execute);
}

// Licença individual paga (anual ou Passe Vestibular): dá todas as obras. Sem a tabela (banco antigo), não dá nada.
async function planAccess(userId:string,execute:typeof query) {
  try {
    const r = await execute<{ id: string;expires_at:Date|null }>("SELECT id,ends_at AS expires_at FROM plan_access WHERE user_id=$1 AND revoked_at IS NULL AND starts_at<=NOW() AND ends_at>NOW() ORDER BY ends_at DESC LIMIT 1",[userId]);
    return r.rows[0] ?? null;
  } catch { return null; }
}

export function ensureAlienistaEntitlement(userId:string,usage:"activate"|"used"|null=null){return ensureWorkEntitlement(userId,ALIENISTA_SLUG,usage);}
