import { readFileSync } from "node:fs";
import { resolve } from "node:path";

const migrationPath = resolve(
  __dirname,
  "../../../supabase/migrations/20261222190000_create_published_catalogue.sql",
);

describe("published catalogue migration", () => {
  const sql = readFileSync(migrationPath, "utf8");

  it("creates the published catalogue table with integer pence prices", () => {
    expect(sql).toContain("create table public.catalogue_items");
    expect(sql).toContain("item_code text not null unique");
    expect(sql).toContain(
      "street_price_pence integer check (street_price_pence is null or street_price_pence >= 0)",
    );
    expect(sql).toContain(
      "alternative_pack_price_pence integer check (alternative_pack_price_pence is null or alternative_pack_price_pence >= 0)",
    );
  });

  it("seeds the 185-entry Unspent catalogue, including KitKat 4 Finger", () => {
    const inserts = sql.match(/\('[A-Za-z]{2}-\d{3}'/g) ?? [];
    expect(inserts).toHaveLength(185);
    expect(sql).toContain("'Sn-001'");
    expect(sql).toContain("'KitKat 4 Finger'");
    expect(sql).toContain("'snacks-and-treats'");
  });

  it("clears source-led favourites and standing prices", () => {
    expect(sql).toContain("delete from public.favourites;");
    expect(sql).toContain("delete from public.user_price_overrides;");
  });
});
