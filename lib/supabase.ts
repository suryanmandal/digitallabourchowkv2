import { createClient, type SupabaseClient } from "@supabase/supabase-js";

const supabaseUrl =
  process.env.NEXT_PUBLIC_SUPABASE_URL || "https://rnjblepvbfdacbnctyaw.supabase.co";

let cachedAnonClient: SupabaseClient | null = null;
let cachedAdminClient: SupabaseClient | null = null;

/**
 * Wraps client access in a Proxy so `next build` static page-data collection
 * succeeds even when runtime Supabase keys are not present at build time.
 */
function createLazyClientProxy(getClient: () => SupabaseClient): SupabaseClient {
  return new Proxy({} as SupabaseClient, {
    get(_target, prop) {
      const client = getClient();
      const value = Reflect.get(client as unknown as object, prop, client);
      return typeof value === "function" ? value.bind(client) : value;
    },
  });
}

/** Returns a lazily initialized public Supabase client (RLS enforced). */
export function getSupabase(): SupabaseClient {
  if (!cachedAnonClient) {
    const anonKey = process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY || "";
    if (!anonKey) {
      throw new Error("NEXT_PUBLIC_SUPABASE_ANON_KEY is required.");
    }
    cachedAnonClient = createClient(supabaseUrl, anonKey);
  }
  return cachedAnonClient;
}

/** Returns a lazily initialized admin Supabase client (RLS bypassed). */
export function getSupabaseAdmin(): SupabaseClient {
  if (!cachedAdminClient) {
    const anonKey = process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY || "";
    const serviceKey = process.env.SUPABASE_SERVICE_ROLE_KEY || anonKey;
    if (!serviceKey) {
      throw new Error("SUPABASE_SERVICE_ROLE_KEY or NEXT_PUBLIC_SUPABASE_ANON_KEY is required.");
    }
    cachedAdminClient = createClient(supabaseUrl, serviceKey, {
      auth: {
        persistSession: false,
        autoRefreshToken: false,
      },
    });
  }
  return cachedAdminClient;
}

// Client-side Supabase instance (restricted by Row Level Security)
export const supabase: SupabaseClient = createLazyClientProxy(getSupabase);

// Server-side administrative Supabase instance (bypasses RLS in trusted serverless API routes)
export const supabaseAdmin: SupabaseClient = createLazyClientProxy(getSupabaseAdmin);
