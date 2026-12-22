import type { SupabaseClient } from "@supabase/supabase-js";
import { mapAuthFailure, type AuthResult } from "./auth";

export type WorkspaceProfile = {
  id: string;
  createdAt: string;
  updatedAt: string;
};

type ProfileRow = {
  id: string;
  created_at: string;
  updated_at: string;
};

function toWorkspaceProfile(row: ProfileRow): WorkspaceProfile {
  return {
    id: row.id,
    createdAt: row.created_at,
    updatedAt: row.updated_at,
  };
}

export function createWorkspaceOperations(client: SupabaseClient) {
  return {
    async loadOrCreateProfile(
      userId: string,
    ): Promise<AuthResult<WorkspaceProfile>> {
      if (!userId.trim()) {
        return {
          ok: false,
          message: "Sign in to open your private workspace.",
        };
      }

      try {
        const existing = await client
          .from("profiles")
          .select("id, created_at, updated_at")
          .eq("id", userId)
          .maybeSingle();

        if (existing.error) {
          return mapAuthFailure(existing.error);
        }

        if (existing.data) {
          return { ok: true, data: toWorkspaceProfile(existing.data) };
        }

        const sessionUser = await client.auth.getUser();
        if (
          sessionUser.error ||
          !sessionUser.data.user ||
          sessionUser.data.user.id !== userId
        ) {
          return {
            ok: false,
            message: "Your session is no longer valid. Sign in again.",
          };
        }

        const created = await client
          .from("profiles")
          .insert({ id: userId })
          .select("id, created_at, updated_at")
          .single();

        if (created.error || !created.data) {
          const failure = mapAuthFailure(
            created.error ?? new Error("Unable to create your workspace."),
          );
          if (
            failure.message.toLowerCase().includes("profiles_id_fkey") ||
            failure.message.toLowerCase().includes("foreign key")
          ) {
            return {
              ok: false,
              message: "Your session is no longer valid. Sign in again.",
            };
          }

          return failure;
        }

        return { ok: true, data: toWorkspaceProfile(created.data) };
      } catch (error) {
        return mapAuthFailure(error);
      }
    },
  };
}
