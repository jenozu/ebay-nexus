import { createClient, SupabaseClient } from '@supabase/supabase-js';

// Lazy singleton — the client is created on first use, not at import time.
// This prevents build errors when env vars are only set at runtime.
let _client: SupabaseClient | null = null;

export function getSupabase(): SupabaseClient {
  if (!_client) {
    const url = process.env.SUPABASE_URL;
    const key = process.env.SUPABASE_SERVICE_ROLE_KEY;
    if (!url || !key) {
      throw new Error('SUPABASE_URL and SUPABASE_SERVICE_ROLE_KEY must be set in your environment variables.');
    }
    _client = createClient(url, key);
  }
  return _client;
}
