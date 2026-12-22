import { DataAccessConfigError } from "./supabaseConfig";
import { createAppDataAccess } from "./createAppDataAccess";

describe("createAppDataAccess", () => {
  it("fails clearly when public configuration is missing", () => {
    expect(() => createAppDataAccess({})).toThrow(DataAccessConfigError);
    expect(() => createAppDataAccess({})).toThrow(
      "Supabase public URL and anon key must be configured before data access can start.",
    );
  });
});
