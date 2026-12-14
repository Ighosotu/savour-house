import { createClient, SupabaseClient } from "@supabase/supabase-js";

/**
 * Supabase server-side client.
 *
 * Uses the SERVICE ROLE KEY which bypasses Row Level Security.
 * This key MUST NEVER be exposed to the browser — it is only safe
 * to use inside server components, route handlers, and server actions.
 *
 * For client-side code (e.g. real-time subscriptions), create a
 * separate client using NEXT_PUBLIC_SUPABASE_URL + NEXT_PUBLIC_SUPABASE_ANON_KEY.
 *
 * If the env vars are missing (e.g. during local dev before the user
 * has set up Supabase), `getSupabaseServer()` returns `null`. The API
 * routes fall back to mock mode in that case, so the site keeps working.
 */

const SUPABASE_URL = process.env.NEXT_PUBLIC_SUPABASE_URL ?? "";
const SERVICE_ROLE_KEY = process.env.SUPABASE_SERVICE_ROLE_KEY ?? "";

let cachedClient: SupabaseClient | null = null;
let initialised = false;

export function getSupabaseServer(): SupabaseClient | null {
  if (!SUPABASE_URL || !SERVICE_ROLE_KEY) {
    return null;
  }

  if (!initialised) {
    cachedClient = createClient(SUPABASE_URL, SERVICE_ROLE_KEY, {
      auth: { persistSession: false, autoRefreshToken: false },
    });
    initialised = true;
  }

  return cachedClient;
}

export function isSupabaseConfigured(): boolean {
  return Boolean(SUPABASE_URL && SERVICE_ROLE_KEY);
}
