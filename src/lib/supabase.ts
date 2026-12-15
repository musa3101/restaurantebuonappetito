// Configuración pública centralizada de Supabase para Buon Appetito
// Solo utiliza la clave pública (publishable/anon). Nunca incluir claves secretas aquí.

export const SUPABASE_URL =
  import.meta.env.PUBLIC_SUPABASE_URL || 'https://mxnwvpjmeicrmzaxhbfe.supabase.co';

export const SUPABASE_PUBLISHABLE_KEY =
  import.meta.env.PUBLIC_SUPABASE_ANON_KEY || 'sb_publishable_fMhCXV_UU76GzT9_KtCU9g_pc8dMWTT';

export type SupabaseSchemaProfile = 'web' | 'app';

export function supabaseRestHeaders(
  profile?: SupabaseSchemaProfile,
  isWrite = false
): Record<string, string> {
  const headers: Record<string, string> = {
    apikey: SUPABASE_PUBLISHABLE_KEY,
    Authorization: `Bearer ${SUPABASE_PUBLISHABLE_KEY}`,
  };

  if (profile) {
    headers[isWrite ? 'Content-Profile' : 'Accept-Profile'] = profile;
  }

  if (isWrite) {
    headers['Content-Type'] = 'application/json';
    headers['Prefer'] = 'return=minimal';
  }

  return headers;
}
