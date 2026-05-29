import { getSupabase } from './supabase';

const TOKEN_ID = 'owner';

export async function getStoredToken(): Promise<string | null> {
  const { data } = await getSupabase()
    .from('ebay_tokens')
    .select('refresh_token')
    .eq('id', TOKEN_ID)
    .single();

  return data?.refresh_token ?? null;
}

export async function saveToken(refreshToken: string): Promise<void> {
  await getSupabase().from('ebay_tokens').upsert({
    id: TOKEN_ID,
    refresh_token: refreshToken,
    updated_at: new Date().toISOString(),
  });
}

export async function isConnected(): Promise<boolean> {
  const token = await getStoredToken();
  return token !== null;
}
