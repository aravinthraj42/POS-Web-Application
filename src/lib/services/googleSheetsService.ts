import { google } from "googleapis";
import type { Product, Customer, Invoice, InvoiceItem } from "@/types";

const SHEET_NAMES = {
  Products: "Products",
  Customers: "Customers",
  Invoices: "Invoices",
  InvoiceItems: "InvoiceItems",
} as const;

let sheets: ReturnType<typeof google.sheets> | null = null;

function getSheetsClient() {
  if (sheets) return sheets;

  const sheetId = process.env.GOOGLE_SHEET_ID;
  const clientEmail = process.env.GOOGLE_CLIENT_EMAIL;
  const privateKey = process.env.GOOGLE_PRIVATE_KEY;

  if (!sheetId || !clientEmail || !privateKey) {
    throw new Error(
      "Missing Google Sheets config: GOOGLE_SHEET_ID, GOOGLE_CLIENT_EMAIL, GOOGLE_PRIVATE_KEY"
    );
  }

  const auth = new google.auth.GoogleAuth({
    credentials: {
      client_email: clientEmail,
      private_key: privateKey.replace(/\\n/g, "\n"),
    },
    scopes: ["https://www.googleapis.com/auth/spreadsheets"],
  });

  const authClient = google.sheets({ version: "v4", auth });
  sheets = authClient;
  return authClient;
}

function range(sheet: string, start: string, end?: string) {
  const sheetId = process.env.GOOGLE_SHEET_ID!;
  return `'${sheet}'!${start}${end ? `:${end}` : ""}`;
}

/** Read all rows from a sheet (skips header row 1) */
export async function getSheetRows<T>(
  sheetName: string,
  columns: readonly string[],
  mapRow: (row: string[]) => T
): Promise<T[]> {
  const client = getSheetsClient();
  const sheetId = process.env.GOOGLE_SHEET_ID!;
  const colEnd = String.fromCharCode(64 + columns.length);
  const res = await client.spreadsheets.values.get({
    spreadsheetId: sheetId,
    range: range(sheetName, "A2", colEnd),
  });
  const rows = (res.data.values as string[][] | undefined) ?? [];
  return rows.map((row) => {
    const padded = [...row];
    while (padded.length < columns.length) padded.push("");
    return mapRow(padded);
  });
}

/** Append rows to a sheet */
export async function appendRows(
  sheetName: string,
  rows: (string | number)[][]
): Promise<void> {
  const client = getSheetsClient();
  const sheetId = process.env.GOOGLE_SHEET_ID!;
  await client.spreadsheets.values.append({
    spreadsheetId: sheetId,
    range: `${sheetName}!A:A`,
    valueInputOption: "USER_ENTERED",
    insertDataOption: "INSERT_ROWS",
    requestBody: { values: rows },
  });
}

/** Get next ID from a sheet (max of column A + 1) */
export async function getNextId(sheetName: string): Promise<number> {
  const client = getSheetsClient();
  const sheetId = process.env.GOOGLE_SHEET_ID!;
  const res = await client.spreadsheets.values.get({
    spreadsheetId: sheetId,
    range: `${sheetName}!A2:A1000`,
  });
  const rows = (res.data.values as string[][] | undefined) ?? [];
  const ids = rows.map((r) => parseInt(r[0], 10)).filter((n) => !isNaN(n));
  return ids.length === 0 ? 1 : Math.max(...ids) + 1;
}

// --- Products ---

function mapProduct(row: string[]): Product {
  return {
    id: parseInt(row[0], 10) || 0,
    name: row[1] ?? "",
    barcode: row[2] ?? "",
    retail_price: parseFloat(row[3]) || 0,
    wholesale_price: parseFloat(row[4]) || 0,
    stock: parseInt(row[5], 10) || 0,
  };
}

export async function getProducts(): Promise<Product[]> {
  return getSheetRows(
    SHEET_NAMES.Products,
    ["id", "name", "barcode", "retail_price", "wholesale_price", "stock"],
    mapProduct
  );
}

export async function getProductByBarcode(barcode: string): Promise<Product | null> {
  const products = await getProducts();
  const normalized = barcode.trim();
  return products.find((p) => p.barcode === normalized) ?? null;
}

// --- Customers ---

function mapCustomer(row: string[]): Customer {
  return {
    id: parseInt(row[0], 10) || 0,
    name: row[1] ?? "",
    type: (row[2] === "wholesale" ? "wholesale" : "retail") as "retail" | "wholesale",
  };
}

export async function getCustomers(): Promise<Customer[]> {
  return getSheetRows(
    SHEET_NAMES.Customers,
    ["id", "name", "type"],
    mapCustomer
  );
}

// --- Invoices ---

export interface CreateInvoiceData {
  customer_type: "retail" | "wholesale";
  subtotal: number;
  tax: number;
  total: number;
  payment_method: string;
}

export async function createInvoice(data: CreateInvoiceData): Promise<number> {
  const id = await getNextId(SHEET_NAMES.Invoices);
  const date = new Date().toISOString().slice(0, 10);
  await appendRows(SHEET_NAMES.Invoices, [
    [
      id,
      data.customer_type,
      data.subtotal,
      data.tax,
      data.total,
      data.payment_method,
      date,
    ],
  ]);
  return id;
}

export async function addInvoiceItems(
  invoiceId: number,
  items: Array<{ product_id: number; qty: number; price: number; total: number }>
): Promise<void> {
  const rows = items.map((item) => [
    invoiceId,
    item.product_id,
    item.qty,
    item.price,
    item.total,
  ]);
  await appendRows(SHEET_NAMES.InvoiceItems, rows);
}
