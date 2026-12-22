import type { SupabaseClient } from "@supabase/supabase-js";
import type { AuthResult } from "./auth";
import { mapCatalogueFailure } from "./catalogueFailure";

export type PriceProvenance = "source_default" | "user_adjustment" | "manual_entry";
export type StoredPriceProvenance = "user_adjustment" | "manual_entry";

export type UserPriceOverride = {
  id: string;
  userId: string;
  itemKey: string;
  amountPence: number;
  currency: "GBP";
  provenance: StoredPriceProvenance;
  createdAt: string;
  updatedAt: string;
};

export type FavouriteItem = {
  id: string;
  userId: string;
  itemKey: string;
  createdAt: string;
  updatedAt: string;
};

export type CustomItem = {
  id: string;
  userId: string;
  label: string;
  amountPence: number;
  currency: "GBP";
  provenance: "manual_entry";
  createdAt: string;
  updatedAt: string;
};

type PriceOverrideRow = {
  id: string;
  user_id: string;
  item_key: string;
  amount_pence: number;
  currency: string;
  provenance: string;
  created_at: string;
  updated_at: string;
};

type FavouriteRow = {
  id: string;
  user_id: string;
  item_key: string;
  created_at: string;
  updated_at: string;
};

type CustomItemRow = {
  id: string;
  user_id: string;
  label: string;
  amount_pence: number;
  currency: string;
  provenance: string;
  created_at: string;
  updated_at: string;
};

const PRICE_OVERRIDE_COLUMNS =
  "id, user_id, item_key, amount_pence, currency, provenance, created_at, updated_at";
const CUSTOM_ITEM_COLUMNS =
  "id, user_id, label, amount_pence, currency, provenance, created_at, updated_at";

function requireSignedIn(userId: string): AuthResult<string> {
  if (!userId.trim()) {
    return {
      ok: false,
      message: "Sign in to use your catalogue.",
    };
  }

  return { ok: true, data: userId };
}

function requireItemKey(itemKey: string): AuthResult<string> {
  const trimmed = itemKey.trim();
  if (!trimmed) {
    return {
      ok: false,
      message: "Choose an item before saving a catalogue change.",
    };
  }

  return { ok: true, data: trimmed };
}

function requireAmountPence(amountPence: number): AuthResult<number> {
  if (!Number.isInteger(amountPence) || amountPence < 0) {
    return {
      ok: false,
      message: "Enter a price in whole pence.",
    };
  }

  return { ok: true, data: amountPence };
}

function requireStoredProvenance(
  provenance: string,
): AuthResult<StoredPriceProvenance> {
  if (provenance === "user_adjustment" || provenance === "manual_entry") {
    return { ok: true, data: provenance };
  }

  return {
    ok: false,
    message: "Choose whether this price is an adjustment or a manual entry.",
  };
}

function toPriceOverride(row: PriceOverrideRow): UserPriceOverride {
  return {
    id: row.id,
    userId: row.user_id,
    itemKey: row.item_key,
    amountPence: row.amount_pence,
    currency: "GBP",
    provenance:
      row.provenance === "manual_entry" ? "manual_entry" : "user_adjustment",
    createdAt: row.created_at,
    updatedAt: row.updated_at,
  };
}

function toFavourite(row: FavouriteRow): FavouriteItem {
  return {
    id: row.id,
    userId: row.user_id,
    itemKey: row.item_key,
    createdAt: row.created_at,
    updatedAt: row.updated_at,
  };
}

function toCustomItem(row: CustomItemRow): CustomItem {
  return {
    id: row.id,
    userId: row.user_id,
    label: row.label,
    amountPence: row.amount_pence,
    currency: "GBP",
    provenance: "manual_entry",
    createdAt: row.created_at,
    updatedAt: row.updated_at,
  };
}

export function createCatalogueOperations(client: SupabaseClient) {
  return {
    async listPriceOverrides(
      userId: string,
    ): Promise<AuthResult<UserPriceOverride[]>> {
      const signedIn = requireSignedIn(userId);
      if (!signedIn.ok) {
        return signedIn;
      }

      try {
        const result = await client
          .from("user_price_overrides")
          .select(PRICE_OVERRIDE_COLUMNS)
          .eq("user_id", signedIn.data)
          .order("updated_at", { ascending: false });

        if (result.error) {
          return mapCatalogueFailure(result.error, "load");
        }

        return {
          ok: true,
          data: (result.data ?? []).map((row) =>
            toPriceOverride(row as PriceOverrideRow),
          ),
        };
      } catch (error) {
        return mapCatalogueFailure(error, "load");
      }
    },

    async getPriceOverride(
      userId: string,
      itemKey: string,
    ): Promise<AuthResult<UserPriceOverride | null>> {
      const signedIn = requireSignedIn(userId);
      if (!signedIn.ok) {
        return signedIn;
      }

      const key = requireItemKey(itemKey);
      if (!key.ok) {
        return key;
      }

      try {
        const result = await client
          .from("user_price_overrides")
          .select(PRICE_OVERRIDE_COLUMNS)
          .eq("user_id", signedIn.data)
          .eq("item_key", key.data)
          .maybeSingle();

        if (result.error) {
          return mapCatalogueFailure(result.error, "load");
        }

        return {
          ok: true,
          data: result.data
            ? toPriceOverride(result.data as PriceOverrideRow)
            : null,
        };
      } catch (error) {
        return mapCatalogueFailure(error, "load");
      }
    },

    async savePriceOverride(
      userId: string,
      itemKey: string,
      amountPence: number,
      provenance: StoredPriceProvenance,
    ): Promise<AuthResult<UserPriceOverride>> {
      const signedIn = requireSignedIn(userId);
      if (!signedIn.ok) {
        return signedIn;
      }

      const key = requireItemKey(itemKey);
      if (!key.ok) {
        return key;
      }

      const amount = requireAmountPence(amountPence);
      if (!amount.ok) {
        return amount;
      }

      const storedProvenance = requireStoredProvenance(provenance);
      if (!storedProvenance.ok) {
        return storedProvenance;
      }

      try {
        const result = await client
          .from("user_price_overrides")
          .upsert(
            {
              user_id: signedIn.data,
              item_key: key.data,
              amount_pence: amount.data,
              currency: "GBP",
              provenance: storedProvenance.data,
            },
            { onConflict: "user_id,item_key" },
          )
          .select(PRICE_OVERRIDE_COLUMNS)
          .single();

        if (result.error || !result.data) {
          return mapCatalogueFailure(
            result.error ?? new Error("Unable to save your price."),
            "save",
          );
        }

        return {
          ok: true,
          data: toPriceOverride(result.data as PriceOverrideRow),
        };
      } catch (error) {
        return mapCatalogueFailure(error, "save");
      }
    },

    async listFavourites(userId: string): Promise<AuthResult<FavouriteItem[]>> {
      const signedIn = requireSignedIn(userId);
      if (!signedIn.ok) {
        return signedIn;
      }

      try {
        const result = await client
          .from("favourites")
          .select("id, user_id, item_key, created_at, updated_at")
          .eq("user_id", signedIn.data)
          .order("created_at", { ascending: false });

        if (result.error) {
          return mapCatalogueFailure(result.error, "load");
        }

        return {
          ok: true,
          data: (result.data ?? []).map((row) => toFavourite(row as FavouriteRow)),
        };
      } catch (error) {
        return mapCatalogueFailure(error, "load");
      }
    },

    async saveFavourite(
      userId: string,
      itemKey: string,
    ): Promise<AuthResult<FavouriteItem>> {
      const signedIn = requireSignedIn(userId);
      if (!signedIn.ok) {
        return signedIn;
      }

      const key = requireItemKey(itemKey);
      if (!key.ok) {
        return key;
      }

      try {
        const result = await client
          .from("favourites")
          .upsert(
            {
              user_id: signedIn.data,
              item_key: key.data,
            },
            { onConflict: "user_id,item_key" },
          )
          .select("id, user_id, item_key, created_at, updated_at")
          .single();

        if (result.error || !result.data) {
          return mapCatalogueFailure(
            result.error ?? new Error("Unable to save this favourite."),
            "save",
          );
        }

        return { ok: true, data: toFavourite(result.data as FavouriteRow) };
      } catch (error) {
        return mapCatalogueFailure(error, "save");
      }
    },

    async removeFavourite(
      userId: string,
      itemKey: string,
    ): Promise<AuthResult<{ itemKey: string }>> {
      const signedIn = requireSignedIn(userId);
      if (!signedIn.ok) {
        return signedIn;
      }

      const key = requireItemKey(itemKey);
      if (!key.ok) {
        return key;
      }

      try {
        const result = await client
          .from("favourites")
          .delete()
          .eq("user_id", signedIn.data)
          .eq("item_key", key.data);

        if (result.error) {
          return mapCatalogueFailure(result.error, "save");
        }

        return { ok: true, data: { itemKey: key.data } };
      } catch (error) {
        return mapCatalogueFailure(error, "save");
      }
    },

    async listCustomItems(userId: string): Promise<AuthResult<CustomItem[]>> {
      const signedIn = requireSignedIn(userId);
      if (!signedIn.ok) {
        return signedIn;
      }

      try {
        const result = await client
          .from("custom_items")
          .select(CUSTOM_ITEM_COLUMNS)
          .eq("user_id", signedIn.data)
          .order("created_at", { ascending: false });

        if (result.error) {
          return mapCatalogueFailure(result.error, "load");
        }

        return {
          ok: true,
          data: (result.data ?? []).map((row) =>
            toCustomItem(row as CustomItemRow),
          ),
        };
      } catch (error) {
        return mapCatalogueFailure(error, "load");
      }
    },

    async createCustomItem(
      userId: string,
      label: string,
      amountPence: number,
    ): Promise<AuthResult<CustomItem>> {
      const signedIn = requireSignedIn(userId);
      if (!signedIn.ok) {
        return signedIn;
      }

      const trimmedLabel = label.trim();
      if (!trimmedLabel) {
        return {
          ok: false,
          message: "Enter a name for this item.",
        };
      }

      const amount = requireAmountPence(amountPence);
      if (!amount.ok) {
        return amount;
      }

      try {
        const result = await client
          .from("custom_items")
          .insert({
            user_id: signedIn.data,
            label: trimmedLabel,
            amount_pence: amount.data,
            currency: "GBP",
            provenance: "manual_entry",
          })
          .select(CUSTOM_ITEM_COLUMNS)
          .single();

        if (result.error || !result.data) {
          return mapCatalogueFailure(
            result.error ?? new Error("Unable to add this item."),
            "save",
          );
        }

        return { ok: true, data: toCustomItem(result.data as CustomItemRow) };
      } catch (error) {
        return mapCatalogueFailure(error, "save");
      }
    },
  };
}
