import {
  DataAccessConfigError,
  readSupabasePublicConfig,
} from "./supabaseConfig";

describe("readSupabasePublicConfig", () => {
  it("reads Next.js public environment variables", () => {
    expect(
      readSupabasePublicConfig({
        NEXT_PUBLIC_SUPABASE_URL: "https://example.supabase.co",
        NEXT_PUBLIC_SUPABASE_ANON_KEY: "anon-key",
      }),
    ).toEqual({
      url: "https://example.supabase.co",
      anonKey: "anon-key",
    });
  });

  it("reads Expo public environment variables", () => {
    expect(
      readSupabasePublicConfig({
        EXPO_PUBLIC_SUPABASE_URL: "https://example.supabase.co",
        EXPO_PUBLIC_SUPABASE_ANON_KEY: "anon-key",
      }),
    ).toEqual({
      url: "https://example.supabase.co",
      anonKey: "anon-key",
    });
  });

  it("throws a clear error when configuration is missing", () => {
    expect(() => readSupabasePublicConfig({})).toThrow(DataAccessConfigError);
    expect(() => readSupabasePublicConfig({})).toThrow(
      "Supabase public URL and anon key must be configured before data access can start.",
    );
  });

  it("ignores service-role keys and reads only public configuration", () => {
    expect(
      readSupabasePublicConfig({
        NEXT_PUBLIC_SUPABASE_URL: "https://example.supabase.co",
        NEXT_PUBLIC_SUPABASE_ANON_KEY: "anon-key",
        SUPABASE_SERVICE_ROLE_KEY: "service-role-secret",
        NEXT_PUBLIC_SUPABASE_SERVICE_ROLE_KEY: "public-service-role-secret",
      }),
    ).toEqual({
      url: "https://example.supabase.co",
      anonKey: "anon-key",
    });
  });
});
