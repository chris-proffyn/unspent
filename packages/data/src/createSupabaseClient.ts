import { createClient, type SupabaseClient } from "@supabase/supabase-js";
import type { SupabasePublicConfig } from "./supabaseConfig";

export function createSupabaseClient(
  config: SupabasePublicConfig,
): SupabaseClient {
  return createClient(config.url, config.anonKey);
}
