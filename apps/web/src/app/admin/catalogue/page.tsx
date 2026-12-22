"use client";

import {
  CATALOGUE_CATEGORIES,
  type AdminCatalogueItem,
  type AdminCatalogueItemInput,
} from "@unspent/data";
import { useEffect, useState, type FormEvent } from "react";
import { createWebDataAccess } from "../../../lib/webDataAccess";

const EMPTY_FORM: AdminCatalogueItemInput = {
  itemCode: "",
  categoryKey: CATALOGUE_CATEGORIES[0]?.key ?? "",
  subcategory: null,
  displayName: "",
  comparisonUnit: null,
  streetChannel: null,
  streetPricePence: null,
  streetPriceBasis: null,
  streetSource: null,
  alternativeChannel: null,
  alternativeDescription: null,
  alternativePackPricePence: null,
  equivalentUnits: null,
  alternativePriceBasis: null,
  comparisonType: null,
  alternativeSource: null,
  notes: null,
  displayOrder: 1,
  status: "published",
};

function textOrNull(value: string): string | null {
  const trimmed = value.trim();
  return trimmed ? trimmed : null;
}

function penceOrNull(value: string): number | null {
  const trimmed = value.trim();
  if (!trimmed) {
    return null;
  }
  return Number(trimmed);
}

export default function AdminCataloguePage() {
  const [items, setItems] = useState<AdminCatalogueItem[]>([]);
  const [form, setForm] = useState<AdminCatalogueItemInput>(EMPTY_FORM);
  const [streetPrice, setStreetPrice] = useState("");
  const [alternativePrice, setAlternativePrice] = useState("");
  const [equivalentUnits, setEquivalentUnits] = useState("");
  const [displayOrder, setDisplayOrder] = useState("1");
  const [error, setError] = useState<string | null>(null);
  const [message, setMessage] = useState<string | null>(null);
  const [retireCode, setRetireCode] = useState<string | null>(null);

  async function currentUserId() {
    const session = await createWebDataAccess().auth.getSession();
    return session.ok && session.data ? session.data.user.id : null;
  }

  async function load() {
    const userId = await currentUserId();
    if (!userId) {
      return;
    }
    const result = await createWebDataAccess().admin.listCatalogueItems(userId);
    if (!result.ok) {
      setError(result.message);
      return;
    }
    setItems(result.data);
  }

  useEffect(() => {
    let cancelled = false;

    async function loadItems() {
      const session = await createWebDataAccess().auth.getSession();
      if (!session.ok || !session.data || cancelled) {
        return;
      }
      const result = await createWebDataAccess().admin.listCatalogueItems(
        session.data.user.id,
      );
      if (cancelled) {
        return;
      }
      if (!result.ok) {
        setError(result.message);
        return;
      }
      setItems(result.data);
    }

    void loadItems();
    return () => {
      cancelled = true;
    };
  }, []);

  function fillForm(item: AdminCatalogueItem) {
    setForm({
      itemCode: item.itemCode,
      categoryKey: item.categoryKey,
      subcategory: item.subcategory,
      displayName: item.displayName,
      comparisonUnit: item.comparisonUnit,
      streetChannel: item.streetChannel,
      streetPricePence: item.streetPricePence,
      streetPriceBasis: item.streetPriceBasis,
      streetSource: item.streetSource,
      alternativeChannel: item.alternativeChannel,
      alternativeDescription: item.alternativeDescription,
      alternativePackPricePence: item.alternativePackPricePence,
      equivalentUnits: item.equivalentUnits,
      alternativePriceBasis: item.alternativePriceBasis,
      comparisonType: item.comparisonType,
      alternativeSource: item.alternativeSource,
      notes: item.notes,
      displayOrder: item.displayOrder,
      status: item.status,
    });
    setStreetPrice(item.streetPricePence === null ? "" : String(item.streetPricePence));
    setAlternativePrice(
      item.alternativePackPricePence === null
        ? ""
        : String(item.alternativePackPricePence),
    );
    setEquivalentUnits(
      item.equivalentUnits === null ? "" : String(item.equivalentUnits),
    );
    setDisplayOrder(String(item.displayOrder));
  }

  async function saveItem(event: FormEvent) {
    event.preventDefault();
    const userId = await currentUserId();
    if (!userId) {
      return;
    }

    const result = await createWebDataAccess().admin.saveCatalogueItem(userId, {
      ...form,
      streetPricePence: penceOrNull(streetPrice),
      alternativePackPricePence: penceOrNull(alternativePrice),
      equivalentUnits: equivalentUnits.trim() ? Number(equivalentUnits) : null,
      displayOrder: Number(displayOrder),
      status: form.status ?? "published",
    });

    if (!result.ok) {
      setError(result.message);
      return;
    }

    setError(null);
    setMessage("Catalogue item saved.");
    setForm(EMPTY_FORM);
    setStreetPrice("");
    setAlternativePrice("");
    setEquivalentUnits("");
    setDisplayOrder("1");
    await load();
  }

  async function importFile(file: File) {
    const userId = await currentUserId();
    if (!userId) {
      return;
    }
    if (!file.name.toLowerCase().endsWith(".csv")) {
      setError("Import a CSV file. Workbook files should be saved as CSV first.");
      return;
    }
    const csv = await file.text();
    const result = await createWebDataAccess().admin.importCatalogueCsv(userId, csv);
    if (!result.ok) {
      setError(result.message);
      return;
    }
    setError(null);
    setMessage(`Imported ${result.data} catalogue items.`);
    await load();
  }

  async function confirmRetire() {
    if (!retireCode) {
      return;
    }
    const userId = await currentUserId();
    if (!userId) {
      return;
    }
    const result = await createWebDataAccess().admin.retireCatalogueItem(
      userId,
      retireCode,
    );
    if (!result.ok) {
      setError(result.message);
      return;
    }
    setRetireCode(null);
    setMessage("Catalogue item retired.");
    await load();
  }

  return (
    <section>
      <h1 className="text-2xl font-semibold">Catalogue</h1>
      <p className="mt-2 max-w-2xl leading-7">
        Edit published items directly. Prices are stored as whole pence. A blank
        price stays missing. Retired items stay available for historical records.
      </p>
      {error ? (
        <p role="alert" className="mt-4">
          {error}
        </p>
      ) : null}
      {message ? <p className="mt-4">{message}</p> : null}

      <form
        className="mt-6 grid gap-3 rounded border bg-white p-4"
        onSubmit={(event) => void saveItem(event)}
      >
        <h2 className="font-semibold">Add or update an item</h2>
        <Field
          label="Item code"
          value={form.itemCode}
          onChange={(itemCode) => setForm({ ...form, itemCode })}
        />
        <label className="flex flex-col gap-1 text-sm font-medium">
          Category
          <select
            className="min-h-11 rounded border px-3"
            value={form.categoryKey}
            onChange={(event) =>
              setForm({ ...form, categoryKey: event.target.value })
            }
          >
            {CATALOGUE_CATEGORIES.map((category) => (
              <option key={category.key} value={category.key}>
                {category.label}
              </option>
            ))}
          </select>
        </label>
        <Field
          label="Subcategory"
          value={form.subcategory ?? ""}
          onChange={(subcategory) =>
            setForm({ ...form, subcategory: textOrNull(subcategory) })
          }
        />
        <Field
          label="Display name"
          value={form.displayName}
          onChange={(displayName) => setForm({ ...form, displayName })}
        />
        <Field
          label="Comparison unit"
          value={form.comparisonUnit ?? ""}
          onChange={(comparisonUnit) =>
            setForm({ ...form, comparisonUnit: textOrNull(comparisonUnit) })
          }
        />
        <Field
          label="Street channel"
          value={form.streetChannel ?? ""}
          onChange={(streetChannel) =>
            setForm({ ...form, streetChannel: textOrNull(streetChannel) })
          }
        />
        <Field
          label="Street price in pence"
          value={streetPrice}
          onChange={setStreetPrice}
        />
        <Field
          label="Street price basis"
          value={form.streetPriceBasis ?? ""}
          onChange={(streetPriceBasis) =>
            setForm({ ...form, streetPriceBasis: textOrNull(streetPriceBasis) })
          }
        />
        <Field
          label="Street source"
          value={form.streetSource ?? ""}
          onChange={(streetSource) =>
            setForm({ ...form, streetSource: textOrNull(streetSource) })
          }
        />
        <Field
          label="Alternative channel"
          value={form.alternativeChannel ?? ""}
          onChange={(alternativeChannel) =>
            setForm({
              ...form,
              alternativeChannel: textOrNull(alternativeChannel),
            })
          }
        />
        <Field
          label="Alternative description"
          value={form.alternativeDescription ?? ""}
          onChange={(alternativeDescription) =>
            setForm({
              ...form,
              alternativeDescription: textOrNull(alternativeDescription),
            })
          }
        />
        <Field
          label="Alternative pack price in pence"
          value={alternativePrice}
          onChange={setAlternativePrice}
        />
        <Field
          label="Equivalent units"
          value={equivalentUnits}
          onChange={setEquivalentUnits}
        />
        <Field
          label="Alternative price basis"
          value={form.alternativePriceBasis ?? ""}
          onChange={(alternativePriceBasis) =>
            setForm({
              ...form,
              alternativePriceBasis: textOrNull(alternativePriceBasis),
            })
          }
        />
        <Field
          label="Comparison type"
          value={form.comparisonType ?? ""}
          onChange={(comparisonType) =>
            setForm({ ...form, comparisonType: textOrNull(comparisonType) })
          }
        />
        <Field
          label="Alternative source"
          value={form.alternativeSource ?? ""}
          onChange={(alternativeSource) =>
            setForm({
              ...form,
              alternativeSource: textOrNull(alternativeSource),
            })
          }
        />
        <Field
          label="Notes"
          value={form.notes ?? ""}
          onChange={(notes) => setForm({ ...form, notes: textOrNull(notes) })}
        />
        <Field label="Display order" value={displayOrder} onChange={setDisplayOrder} />
        <button type="submit" className="min-h-11 rounded border px-4">
          Save item
        </button>
      </form>

      <label className="mt-6 flex flex-col gap-2 text-sm font-medium">
        Import CSV
        <input
          className="min-h-11"
          type="file"
          accept=".csv,text/csv"
          onChange={(event) => {
            const file = event.target.files?.[0];
            if (file) {
              void importFile(file);
            }
          }}
        />
      </label>

      <ul className="mt-6 flex flex-col gap-3">
        {items.map((item) => (
          <li key={item.id} className="rounded border bg-white p-4">
            <p className="font-medium">
              {item.displayName} · {item.itemCode}
            </p>
            <p className="text-sm">
              {item.status} · street{" "}
              {item.streetPricePence === null
                ? "missing"
                : `${item.streetPricePence} pence`}
            </p>
            <div className="mt-3 flex flex-wrap gap-2">
              <button
                type="button"
                className="min-h-11 rounded border px-3"
                onClick={() => fillForm(item)}
              >
                Edit
              </button>
              {item.status === "published" ? (
                <button
                  type="button"
                  className="min-h-11 rounded border px-3"
                  onClick={() => setRetireCode(item.itemCode)}
                >
                  Retire
                </button>
              ) : null}
            </div>
          </li>
        ))}
      </ul>

      {retireCode ? (
        <div
          role="dialog"
          aria-modal="true"
          className="fixed inset-0 flex items-center justify-center bg-black/40 p-6"
        >
          <div className="max-w-md rounded bg-white p-6">
            <h2 className="text-lg font-semibold">Retire this item?</h2>
            <p className="mt-2 leading-7">
              The item will leave the published catalogue. Historical records stay
              unchanged.
            </p>
            <div className="mt-4 flex gap-3">
              <button
                type="button"
                className="min-h-11 rounded border px-4"
                onClick={() => setRetireCode(null)}
              >
                Cancel
              </button>
              <button
                type="button"
                className="min-h-11 rounded border px-4"
                onClick={() => void confirmRetire()}
              >
                Confirm
              </button>
            </div>
          </div>
        </div>
      ) : null}
    </section>
  );
}

function Field({
  label,
  value,
  onChange,
}: {
  label: string;
  value: string;
  onChange: (value: string) => void;
}) {
  return (
    <label className="flex flex-col gap-1 text-sm font-medium">
      {label}
      <input
        className="min-h-11 rounded border px-3"
        value={value}
        onChange={(event) => onChange(event.target.value)}
      />
    </label>
  );
}
