"use client";

import { useEffect, useState, type FormEvent } from "react";
import { formatPKR } from "@/src/lib/currency";
import type { Assignment4Resource, Assignment4Row } from "@/src/types/assignment4";

type FieldDefinition = {
  key: string;
  label: string;
  type: "text" | "email" | "number" | "textarea" | "select" | "checkbox";
  required?: boolean;
  options?: string[];
  initialValue?: string | boolean;
};

type TableDefinition = {
  resource: Assignment4Resource;
  title: string;
  description: string;
  columns: { key: string; label: string }[];
  fields: FieldDefinition[];
};

type FormValues = Record<string, string | boolean>;
type DialogState = {
  resource: Assignment4Resource;
  row?: Assignment4Row;
};

function addLabel(resource: Assignment4Resource): string {
  switch (resource) {
    case "products": return "product";
    case "categories": return "category";
    case "orders": return "order";
    case "customers": return "customer";
  }
}

const tables: TableDefinition[] = [
  {
    resource: "products",
    title: "Products / Watches",
    description: "Manage the Foundry collection, inventory, and availability.",
    columns: [
      { key: "name", label: "Product" },
      { key: "category", label: "Category" },
      { key: "priceUSD", label: "Price" },
      { key: "stock", label: "Stock" },
      { key: "status", label: "Status" },
    ],
    fields: [
      { key: "name", label: "Name", type: "text", required: true },
      { key: "category", label: "Category", type: "text", required: true },
      { key: "priceUSD", label: "Price (USD)", type: "number", required: true },
      { key: "stock", label: "Stock", type: "number", required: true },
      {
        key: "status",
        label: "Status",
        type: "select",
        required: true,
        options: ["Active", "Draft", "Archived"],
        initialValue: "Active",
      },
    ],
  },
  {
    resource: "categories",
    title: "Categories",
    description: "Organize products into browsable storefront categories.",
    columns: [
      { key: "name", label: "Name" },
      { key: "slug", label: "Slug" },
      { key: "description", label: "Description" },
      { key: "activeStatus", label: "Availability" },
    ],
    fields: [
      { key: "name", label: "Name", type: "text", required: true },
      { key: "slug", label: "Slug", type: "text", required: true },
      { key: "description", label: "Description", type: "textarea", required: true },
      { key: "activeStatus", label: "Active", type: "checkbox", initialValue: true },
    ],
  },
  {
    resource: "orders",
    title: "Orders",
    description: "Review order totals and keep fulfillment status current.",
    columns: [
      { key: "orderCode", label: "Order" },
      { key: "customerName", label: "Customer" },
      { key: "totalUSD", label: "Total" },
      { key: "status", label: "Status" },
    ],
    fields: [
      { key: "customerName", label: "Customer name", type: "text", required: true },
      { key: "orderCode", label: "Order code", type: "text", required: true },
      { key: "totalUSD", label: "Total (USD)", type: "number", required: true },
      {
        key: "status",
        label: "Status",
        type: "select",
        required: true,
        options: ["Pending", "Processing", "Shipped", "Delivered", "Cancelled"],
        initialValue: "Pending",
      },
    ],
  },
  {
    resource: "customers",
    title: "Customers / Inquiries",
    description: "Keep customer contact details and inquiry notes together.",
    columns: [
      { key: "fullName", label: "Full name" },
      { key: "email", label: "Email" },
      { key: "contactNo", label: "Contact" },
      { key: "notes", label: "Notes" },
    ],
    fields: [
      { key: "fullName", label: "Full name", type: "text", required: true },
      { key: "email", label: "Email", type: "email", required: true },
      { key: "contactNo", label: "Contact number", type: "text", required: true },
      { key: "notes", label: "Notes", type: "textarea", required: true },
    ],
  },
];

const emptyRecords: Record<Assignment4Resource, Assignment4Row[]> = {
  products: [],
  categories: [],
  orders: [],
  customers: [],
};

async function readApiResponse<T>(response: Response): Promise<T> {
  const result = (await response.json()) as T & { error?: string };
  if (!response.ok) throw new Error(result.error ?? "The request could not be completed.");
  return result;
}

function rowToFormValues(fields: FieldDefinition[], row?: Assignment4Row): FormValues {
  return Object.fromEntries(
    fields.map((field) => {
      const currentValue = row?.[field.key];
      return [
        field.key,
        currentValue !== undefined
          ? field.type === "checkbox" ? Boolean(currentValue) : String(currentValue)
          : (field.initialValue ?? ""),
      ];
    }),
  );
}

function displayCell(key: string, value: string | number | boolean | undefined): string {
  if (value === undefined || value === "") return "—";
  if (key === "priceUSD" || key === "totalUSD") {
    const amount = Number(value);
    return `$${amount.toFixed(2)} · ${formatPKR(amount)}`;
  }
  if (key === "activeStatus") return value ? "Active" : "Inactive";
  return String(value);
}

function RecordDialog({
  table,
  row,
  saving,
  onClose,
  onSubmit,
}: {
  table: TableDefinition;
  row?: Assignment4Row;
  saving: boolean;
  onClose: () => void;
  onSubmit: (values: FormValues) => Promise<void>;
}) {
  const [values, setValues] = useState<FormValues>(() => rowToFormValues(table.fields, row));
  const [formError, setFormError] = useState("");

  async function handleSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    setFormError("");
    try {
      await onSubmit(values);
    } catch (cause) {
      setFormError(cause instanceof Error ? cause.message : "Could not save this record.");
    }
  }

  return (
    <div className="a4-dialog-backdrop" onMouseDown={(event) => {
      if (event.target === event.currentTarget && !saving) onClose();
    }}>
      <section
        aria-labelledby="a4-dialog-title"
        aria-modal="true"
        className="a4-dialog"
        role="dialog"
      >
        <div className="a4-dialog-heading">
          <div>
            <span className="a4-eyebrow">{row ? "Edit record" : "New record"}</span>
            <h2 id="a4-dialog-title">{row ? "Update" : "Add"} {table.title}</h2>
          </div>
          <button aria-label="Close form" className="a4-icon-button" disabled={saving} onClick={onClose} type="button">×</button>
        </div>
        <form className="a4-form" onSubmit={handleSubmit}>
          {table.fields.map((field) => {
            const value = values[field.key] ?? "";
            if (field.type === "checkbox") {
              return (
                <label className="a4-checkbox-field" key={field.key}>
                  <input
                    checked={Boolean(value)}
                    onChange={(event) => setValues((current) => ({ ...current, [field.key]: event.target.checked }))}
                    type="checkbox"
                  />
                  <span>{field.label}</span>
                </label>
              );
            }

            return (
              <label className="a4-field" key={field.key}>
                <span>{field.label}</span>
                {field.type === "textarea" ? (
                  <textarea
                    onChange={(event) => setValues((current) => ({ ...current, [field.key]: event.target.value }))}
                    required={field.required}
                    rows={3}
                    value={String(value)}
                  />
                ) : field.type === "select" ? (
                  <select
                    onChange={(event) => setValues((current) => ({ ...current, [field.key]: event.target.value }))}
                    required={field.required}
                    value={String(value)}
                  >
                    {field.options?.map((option) => <option key={option} value={option}>{option}</option>)}
                  </select>
                ) : (
                  <input
                    min={
                      field.key === "priceUSD" || field.key === "totalUSD"
                        ? 0.01
                        : field.key === "stock" ? 0 : undefined
                    }
                    onChange={(event) => setValues((current) => ({ ...current, [field.key]: event.target.value }))}
                    required={field.required}
                    step={field.key === "stock" ? 1 : field.type === "number" ? "0.01" : undefined}
                    type={field.type}
                    value={String(value)}
                  />
                )}
              </label>
            );
          })}
          {formError && <p className="a4-alert a4-alert-error" role="alert">{formError}</p>}
          <div className="a4-form-actions">
            <button className="a4-button a4-button-secondary" disabled={saving} onClick={onClose} type="button">Cancel</button>
            <button className="a4-button a4-button-primary" disabled={saving} type="submit">
              {saving ? "Saving…" : row ? "Save changes" : "Add record"}
            </button>
          </div>
        </form>
      </section>
    </div>
  );
}

export default function Assignment4Tables() {
  const [records, setRecords] = useState(emptyRecords);
  const [loading, setLoading] = useState(true);
  const [saving, setSaving] = useState(false);
  const [deletingId, setDeletingId] = useState("");
  const [dialog, setDialog] = useState<DialogState | null>(null);
  const [error, setError] = useState("");
  const [success, setSuccess] = useState("");

  useEffect(() => {
    let active = true;
    Promise.all(
      tables.map(async (table) => {
        const response = await fetch(`/api/assignment4/${table.resource}`);
        const result = await readApiResponse<{ records: Assignment4Row[] }>(response);
        return [table.resource, result.records] as const;
      }),
    )
      .then((loaded) => {
        if (active) setRecords(Object.fromEntries(loaded) as Record<Assignment4Resource, Assignment4Row[]>);
      })
      .catch((cause: unknown) => {
        if (active) setError(cause instanceof Error ? cause.message : "Could not load the tables.");
      })
      .finally(() => {
        if (active) setLoading(false);
      });

    return () => {
      active = false;
    };
  }, []);

  async function saveRecord(values: FormValues) {
    if (!dialog) return;
    const isEditing = Boolean(dialog.row);
    const endpoint = `/api/assignment4/${dialog.resource}${dialog.row ? `/${dialog.row.id}` : ""}`;
    setSaving(true);
    try {
      const response = await fetch(endpoint, {
        method: isEditing ? "PATCH" : "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(values),
      });
      const result = await readApiResponse<{ record: Assignment4Row }>(response);
      setRecords((current) => ({
        ...current,
        [dialog.resource]: dialog.row
          ? current[dialog.resource].map((record) => record.id === dialog.row?.id ? result.record : record)
          : [...current[dialog.resource], result.record],
      }));
      setSuccess(`${dialog.row ? "Updated" : "Added"} record successfully.`);
      setError("");
      setDialog(null);
    } finally {
      setSaving(false);
    }
  }

  async function deleteRecord(resource: Assignment4Resource, row: Assignment4Row) {
    if (!window.confirm(`Delete "${displayCell("name", row.name ?? row.fullName ?? row.orderCode)}"? This cannot be undone.`)) {
      return;
    }
    setDeletingId(row.id);
    setError("");
    setSuccess("");
    try {
      const response = await fetch(`/api/assignment4/${resource}/${row.id}`, { method: "DELETE" });
      await readApiResponse<{ message: string }>(response);
      setRecords((current) => ({
        ...current,
        [resource]: current[resource].filter((record) => record.id !== row.id),
      }));
      setSuccess("Record deleted successfully.");
    } catch (cause) {
      setError(cause instanceof Error ? cause.message : "Could not delete the record.");
    } finally {
      setDeletingId("");
    }
  }

  return (
    <main className="a4-page">
      <header className="a4-page-header">
        <div>
          <span className="a4-eyebrow">Foundry · Store management</span>
          <h1>Assignment #4 CRUD tables</h1>
          <p>Manage products, categories, orders, and customer inquiries in one place.</p>
        </div>
        <span className="a4-header-count">4 data tables</span>
      </header>

      {error && <p className="a4-alert a4-alert-error" role="alert">{error}</p>}
      {success && <p className="a4-alert a4-alert-success" role="status">{success}</p>}

      <div className="a4-table-list">
        {tables.map((table) => (
          <section aria-labelledby={`a4-${table.resource}-title`} className="a4-table-card" key={table.resource}>
            <div className="a4-table-heading">
              <div>
                <h2 id={`a4-${table.resource}-title`}>{table.title}</h2>
                <p>{table.description}</p>
              </div>
              <button
                className="a4-button a4-button-primary"
                onClick={() => {
                  setError("");
                  setSuccess("");
                  setDialog({ resource: table.resource });
                }}
                type="button"
              >
                <span aria-hidden="true">＋</span> Add {addLabel(table.resource)}
              </button>
            </div>
            <div className="a4-table-scroll">
              <table className="a4-data-table">
                <thead>
                  <tr>
                    {table.columns.map((column) => <th key={column.key} scope="col">{column.label}</th>)}
                    <th scope="col">Actions</th>
                  </tr>
                </thead>
                <tbody>
                  {loading ? (
                    <tr><td className="a4-empty-cell" colSpan={table.columns.length + 1}>Loading records…</td></tr>
                  ) : records[table.resource].length === 0 ? (
                    <tr><td className="a4-empty-cell" colSpan={table.columns.length + 1}>No records yet. Add the first one above.</td></tr>
                  ) : records[table.resource].map((row) => (
                    <tr key={row.id}>
                      {table.columns.map((column) => (
                        <td key={column.key} title={String(row[column.key] ?? "")}>
                          {column.key === "status" || column.key === "activeStatus" ? (
                            <span className="a4-status">{displayCell(column.key, row[column.key])}</span>
                          ) : (
                            displayCell(column.key, row[column.key])
                          )}
                        </td>
                      ))}
                      <td className="a4-row-actions">
                        <button
                          className="a4-row-button"
                          onClick={() => {
                            setError("");
                            setSuccess("");
                            setDialog({ resource: table.resource, row });
                          }}
                          type="button"
                        >Update</button>
                        <button
                          className="a4-row-button a4-row-delete"
                          disabled={deletingId === row.id}
                          onClick={() => void deleteRecord(table.resource, row)}
                          type="button"
                        >{deletingId === row.id ? "Deleting…" : "Delete"}</button>
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
            <div className="a4-table-footer">
              <span>{records[table.resource].length} record{records[table.resource].length === 1 ? "" : "s"}</span>
              {table.resource === "products" && <span>Prices shown in USD and PKR</span>}
              {table.resource === "orders" && <span>Totals shown in USD and PKR</span>}
            </div>
          </section>
        ))}
      </div>

      {dialog && (
        <RecordDialog
          key={`${dialog.resource}-${dialog.row?.id ?? "new"}`}
          onClose={() => setDialog(null)}
          onSubmit={saveRecord}
          row={dialog.row}
          saving={saving}
          table={tables.find((table) => table.resource === dialog.resource)!}
        />
      )}
    </main>
  );
}
