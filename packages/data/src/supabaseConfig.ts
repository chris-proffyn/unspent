export type EnvMap = Record<string, string | undefined>;

export type SupabasePublicConfig = {
  url: string;
  anonKey: string;
};

export class DataAccessConfigError extends Error {
  constructor(message: string) {
    super(message);
    this.name = "DataAccessConfigError";
  }
}

function readFirstValue(env: EnvMap, keys: string[]): string | undefined {
  for (const key of keys) {
    const value = env[key]?.trim();
    if (value) {
      return value;
    }
  }
  return undefined;
}

export function readSupabasePublicConfig(env: EnvMap): SupabasePublicConfig {
  const url = readFirstValue(env, [
    "NEXT_PUBLIC_SUPABASE_URL",
    "EXPO_PUBLIC_SUPABASE_URL",
  ]);
  const anonKey = readFirstValue(env, [
    "NEXT_PUBLIC_SUPABASE_ANON_KEY",
    "EXPO_PUBLIC_SUPABASE_ANON_KEY",
  ]);

  if (!url || !anonKey) {
    throw new DataAccessConfigError(
      "Supabase public URL and anon key must be configured before data access can start.",
    );
  }

  return { url, anonKey };
}
