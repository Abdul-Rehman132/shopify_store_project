import type { HydratedDocument, Model } from "mongoose";
import { isValidObjectId } from "mongoose";
import Assignment4Category from "@/src/models/Assignment4Category";
import Assignment4Customer from "@/src/models/Assignment4Customer";
import Assignment4Order from "@/src/models/Assignment4Order";
import Assignment4Product from "@/src/models/Assignment4Product";
import { connectToDatabase } from "@/src/lib/mongodb";
import type {
  Assignment4Resource,
  CategoryData,
  CustomerData,
  OrderData,
  ProductData,
} from "@/src/types/assignment4";

type ParseResult<T> = { ok: true; value: T } | { ok: false; error: string };
type FieldKind = "text" | "email" | "number" | "integer" | "boolean" | "enum";
type FieldSpec = {
  key: string;
  label: string;
  kind: FieldKind;
  min?: number;
  max?: number;
  values?: readonly string[];
  allowEmpty?: boolean;
};

type ApiRecord = { id: string; [key: string]: unknown };
type CollectionApi = {
  list: () => Promise<ApiRecord[]>;
  create: (input: unknown) => Promise<ParseResult<ApiRecord>>;
  update: (id: string, input: unknown) => Promise<ParseResult<ApiRecord | null>>;
  remove: (id: string) => Promise<boolean>;
};

const productFields: FieldSpec[] = [
  { key: "name", label: "Name", kind: "text", min: 2, max: 120 },
  { key: "category", label: "Category", kind: "text", min: 1, max: 60 },
  { key: "priceUSD", label: "Price (USD)", kind: "number", min: 0.01 },
  { key: "stock", label: "Stock", kind: "integer", min: 0 },
  { key: "status", label: "Status", kind: "enum", values: ["Active", "Draft", "Archived"] },
];
const categoryFields: FieldSpec[] = [
  { key: "name", label: "Name", kind: "text", min: 2, max: 80 },
  { key: "slug", label: "Slug", kind: "text", min: 2, max: 100 },
  { key: "description", label: "Description", kind: "text", max: 500, allowEmpty: true },
  { key: "activeStatus", label: "Active status", kind: "boolean" },
];
const orderFields: FieldSpec[] = [
  { key: "customerName", label: "Customer name", kind: "text", min: 2, max: 120 },
  { key: "orderCode", label: "Order code", kind: "text", min: 2, max: 40 },
  { key: "totalUSD", label: "Total (USD)", kind: "number", min: 0.01 },
  {
    key: "status",
    label: "Status",
    kind: "enum",
    values: ["Pending", "Processing", "Shipped", "Delivered", "Cancelled"],
  },
];
const customerFields: FieldSpec[] = [
  { key: "fullName", label: "Full name", kind: "text", min: 2, max: 120 },
  { key: "email", label: "Email", kind: "email", max: 254 },
  { key: "contactNo", label: "Contact number", kind: "text", min: 7, max: 30 },
  { key: "notes", label: "Notes", kind: "text", max: 1000, allowEmpty: true },
];

function isObject(input: unknown): input is Record<string, unknown> {
  return typeof input === "object" && input !== null && !Array.isArray(input);
}

function parseFields<T extends object>(
  input: unknown,
  fields: FieldSpec[],
  partial: boolean,
): ParseResult<T | Partial<T>> {
  if (!isObject(input)) return { ok: false, error: "Request body must be a JSON object." };

  const allowed = new Set(fields.map((field) => field.key));
  const unknownKey = Object.keys(input).find((key) => !allowed.has(key));
  if (unknownKey) return { ok: false, error: `Unknown field: ${unknownKey}.` };

  const result: Record<string, string | number | boolean> = {};
  for (const field of fields) {
    if (!Object.prototype.hasOwnProperty.call(input, field.key)) {
      if (!partial) return { ok: false, error: `${field.label} is required.` };
      continue;
    }

    const raw = input[field.key];
    if (field.kind === "boolean") {
      if (typeof raw !== "boolean") {
        return { ok: false, error: `${field.label} must be true or false.` };
      }
      result[field.key] = raw;
      continue;
    }

    if (field.kind === "number" || field.kind === "integer") {
      const number = typeof raw === "number" ? raw : Number(raw);
      if (
        (typeof raw !== "number" && typeof raw !== "string") ||
        (typeof raw === "string" && raw.trim() === "") ||
        !Number.isFinite(number) ||
        (field.kind === "integer" && !Number.isInteger(number)) ||
        (field.min !== undefined && number < field.min) ||
        (field.max !== undefined && number > field.max)
      ) {
        return { ok: false, error: `${field.label} is invalid.` };
      }
      result[field.key] = number;
      continue;
    }

    if (typeof raw !== "string") {
      return { ok: false, error: `${field.label} must be text.` };
    }
    const value = raw.trim();
    if ((!field.allowEmpty && value.length === 0) || value.length < (field.min ?? 0)) {
      return { ok: false, error: `${field.label} is required or too short.` };
    }
    if (field.max !== undefined && value.length > field.max) {
      return { ok: false, error: `${field.label} must be at most ${field.max} characters.` };
    }
    if (field.kind === "email" && !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(value)) {
      return { ok: false, error: "Enter a valid email address." };
    }
    if (field.kind === "enum" && !field.values?.includes(value)) {
      return { ok: false, error: `${field.label} is not a valid option.` };
    }
    result[field.key] = field.kind === "email" ? value.toLowerCase() : value;
  }

  if (partial && Object.keys(result).length === 0) {
    return { ok: false, error: "Provide at least one field to update." };
  }
  return { ok: true, value: result as T | Partial<T> };
}

function serialize<T extends object>(document: HydratedDocument<T>): ApiRecord {
  const record = document.toObject() as Record<string, unknown>;
  const { _id, __v, ...fields } = record;
  return { id: String(_id), ...fields };
}

function createCollection<T extends object>(
  model: Model<T>,
  seeds: T[],
  fields: FieldSpec[],
): CollectionApi {
  return {
    async list() {
      await connectToDatabase();
      if ((await model.countDocuments()) === 0) {
        await model.insertMany(seeds);
      }
      const documents = await model.find().sort({ createdAt: 1 }).exec();
      return documents.map(serialize);
    },
    async create(input) {
      const parsed = parseFields<T>(input, fields, false);
      if (!parsed.ok) return parsed;
      await connectToDatabase();
      const document = await model.create(parsed.value);
      return { ok: true, value: serialize(document) };
    },
    async update(id, input) {
      const parsed = parseFields<T>(input, fields, true);
      if (!parsed.ok) return parsed;
      if (!isValidObjectId(id)) return { ok: true, value: null };
      await connectToDatabase();
      const document = await model
        .findByIdAndUpdate(id, parsed.value, { new: true, runValidators: true })
        .exec();
      return { ok: true, value: document ? serialize(document) : null };
    },
    async remove(id) {
      if (!isValidObjectId(id)) return false;
      await connectToDatabase();
      const document = await model.findByIdAndDelete(id).exec();
      return document !== null;
    },
  };
}

const collections: Record<Assignment4Resource, CollectionApi> = {
  products: createCollection<ProductData>(
    Assignment4Product,
    [
      { name: "Foundry Meridian", category: "Watches", priceUSD: 285, stock: 18, status: "Active" },
      { name: "Foundry Fieldline", category: "Watches", priceUSD: 195, stock: 7, status: "Active" },
      { name: "Foundry Nocturne", category: "Watches", priceUSD: 340, stock: 0, status: "Draft" },
    ],
    productFields,
  ),
  categories: createCollection<CategoryData>(
    Assignment4Category,
    [
      { name: "Watches", slug: "watches", description: "Thoughtful timepieces for every day.", activeStatus: true },
      { name: "Accessories", slug: "accessories", description: "The finishing touches.", activeStatus: true },
      { name: "Home", slug: "home", description: "Useful objects for considered spaces.", activeStatus: true },
    ],
    categoryFields,
  ),
  orders: createCollection<OrderData>(
    Assignment4Order,
    [
      { customerName: "Ava Morgan", orderCode: "FD-2401", totalUSD: 285, status: "Processing" },
      { customerName: "Noah Bennett", orderCode: "FD-2402", totalUSD: 195, status: "Pending" },
      { customerName: "Mia Chen", orderCode: "FD-2403", totalUSD: 340, status: "Shipped" },
    ],
    orderFields,
  ),
  customers: createCollection<CustomerData>(
    Assignment4Customer,
    [
      { fullName: "Ava Morgan", email: "ava@example.com", contactNo: "+1 202 555 0146", notes: "Prefers email updates." },
      { fullName: "Noah Bennett", email: "noah@example.com", contactNo: "+1 202 555 0182", notes: "Interested in field watches." },
      { fullName: "Mia Chen", email: "mia@example.com", contactNo: "+1 202 555 0129", notes: "Asked about gift packaging." },
    ],
    customerFields,
  ),
};

export function getAssignment4Collection(resource: string): CollectionApi | null {
  if (!Object.prototype.hasOwnProperty.call(collections, resource)) return null;
  return collections[resource as Assignment4Resource];
}
