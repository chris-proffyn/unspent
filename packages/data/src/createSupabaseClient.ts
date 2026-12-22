import {
  createClient,
  type SupportedStorage,
  type SupabaseClient,
} from "@supabase/supabase-js";
import type { SupabasePublicConfig } from "./supabaseConfig";

export type CreateSupabaseClientOptions = {
  storage?: SupportedStorage;
  detectSessionInUrl?: boolean;
};

export function createSupabaseClient(
  config: SupabasePublicConfig,
  options: CreateSupabaseClientOptions = {},
): SupabaseClient {
  return createClient(config.url, config.anonKey, {
    auth: {
      persistSession: true,
      autoRefreshToken: true,
      detectSessionInUrl: options.detectSessionInUrl ?? false,
      ...(options.storage ? { storage: options.storage } : {}),
    },
  });
}
