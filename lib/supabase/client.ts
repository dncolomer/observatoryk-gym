import { createBrowserClient } from "@supabase/ssr";
import { supabaseConfigured, supabaseKey, supabaseUrl } from "@/lib/supabase/env";
import type { SupabaseClient } from "@supabase/supabase-js";

export function createClient(): SupabaseClient | null {
  if (!supabaseConfigured()) return null;
  return createBrowserClient(supabaseUrl()!, supabaseKey()!);
}
