import type { SupabaseClient } from "@supabase/supabase-js";
import { createWorkspaceOperations } from "./workspace";

function createClientMock() {
  const maybeSingle = jest.fn();
  const single = jest.fn();
  const eq = jest.fn(() => ({ maybeSingle }));
  const select = jest.fn(() => ({ eq, single }));
  const insert = jest.fn(() => ({ select }));
  const from = jest.fn(() => ({ select, insert }));
  const getUser = jest.fn();

  return {
    client: { from, auth: { getUser } } as unknown as SupabaseClient,
    maybeSingle,
    single,
    insert,
    from,
    getUser,
  };
}

describe("createWorkspaceOperations", () => {
  it("loads the signed-in user's existing workspace", async () => {
    const mock = createClientMock();
    mock.maybeSingle.mockResolvedValue({
      data: {
        id: "user-1",
        created_at: "2026-12-22T00:00:00.000Z",
        updated_at: "2026-12-22T00:00:00.000Z",
      },
      error: null,
    });

    const workspace = createWorkspaceOperations(mock.client);
    await expect(workspace.loadOrCreateProfile("user-1")).resolves.toEqual({
      ok: true,
      data: {
        id: "user-1",
        createdAt: "2026-12-22T00:00:00.000Z",
        updatedAt: "2026-12-22T00:00:00.000Z",
      },
    });
    expect(mock.from).toHaveBeenCalledWith("profiles");
    expect(mock.insert).not.toHaveBeenCalled();
  });

  it("creates a workspace when none exists", async () => {
    const mock = createClientMock();
    mock.maybeSingle.mockResolvedValue({ data: null, error: null });
    mock.getUser.mockResolvedValue({
      data: { user: { id: "user-1" } },
      error: null,
    });
    mock.single.mockResolvedValue({
      data: {
        id: "user-1",
        created_at: "2026-12-22T00:00:00.000Z",
        updated_at: "2026-12-22T00:00:00.000Z",
      },
      error: null,
    });

    const workspace = createWorkspaceOperations(mock.client);
    await expect(workspace.loadOrCreateProfile("user-1")).resolves.toEqual({
      ok: true,
      data: {
        id: "user-1",
        createdAt: "2026-12-22T00:00:00.000Z",
        updatedAt: "2026-12-22T00:00:00.000Z",
      },
    });
    expect(mock.insert).toHaveBeenCalledWith({ id: "user-1" });
  });

  it("rejects workspace access without a signed-in user", async () => {
    const mock = createClientMock();
    const workspace = createWorkspaceOperations(mock.client);

    await expect(workspace.loadOrCreateProfile("")).resolves.toEqual({
      ok: false,
      message: "Sign in to open your private workspace.",
    });
    expect(mock.from).not.toHaveBeenCalled();
  });

  it("maps a denied workspace read without leaking secrets", async () => {
    const mock = createClientMock();
    mock.maybeSingle.mockResolvedValue({
      data: null,
      error: { message: "permission denied for table profiles" },
    });

    const workspace = createWorkspaceOperations(mock.client);
    await expect(workspace.loadOrCreateProfile("user-1")).resolves.toEqual({
      ok: false,
      message: "permission denied for table profiles",
    });
  });

  it("asks the user to sign in again when the session user no longer exists", async () => {
    const mock = createClientMock();
    mock.maybeSingle.mockResolvedValue({ data: null, error: null });
    mock.getUser.mockResolvedValue({
      data: { user: null },
      error: { message: "User from sub claim in JWT does not exist" },
    });

    const workspace = createWorkspaceOperations(mock.client);
    await expect(workspace.loadOrCreateProfile("user-1")).resolves.toEqual({
      ok: false,
      message: "Your session is no longer valid. Sign in again.",
    });
    expect(mock.insert).not.toHaveBeenCalled();
  });

  it("does not show a raw foreign-key error when workspace creation fails", async () => {
    const mock = createClientMock();
    mock.maybeSingle.mockResolvedValue({ data: null, error: null });
    mock.getUser.mockResolvedValue({
      data: { user: { id: "user-1" } },
      error: null,
    });
    mock.single.mockResolvedValue({
      data: null,
      error: {
        message:
          'insert or update on table "profiles" violates foreign key constraint "profiles_id_fkey"',
      },
    });

    const workspace = createWorkspaceOperations(mock.client);
    await expect(workspace.loadOrCreateProfile("user-1")).resolves.toEqual({
      ok: false,
      message: "Your session is no longer valid. Sign in again.",
    });
  });
});
