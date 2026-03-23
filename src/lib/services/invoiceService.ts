import {
  createInvoice as createInvoiceInSheet,
  addInvoiceItems as addInvoiceItemsInSheet,
} from "./googleSheetsService";
import type { CreateInvoicePayload } from "@/types";
import { PRICING_CONFIG } from "@/config/pricingConfig";

export interface CreateInvoiceResult {
  invoiceId: number;
  subtotal: number;
  tax: number;
  total: number;
}

export async function createInvoice(
  payload: CreateInvoicePayload
): Promise<CreateInvoiceResult> {
  const subtotal = payload.items.reduce((sum, item) => sum + item.total, 0);
  const taxRate = PRICING_CONFIG.defaultTaxRate;
  const tax = Math.round(subtotal * taxRate * 100) / 100;
  const total = Math.round((subtotal + tax) * 100) / 100;

  const invoiceId = await createInvoiceInSheet({
    customer_type: payload.customer_type,
    subtotal,
    tax,
    total,
    payment_method: payload.payment_method || "cash",
  });

  await addInvoiceItemsInSheet(invoiceId, payload.items);

  return { invoiceId, subtotal, tax, total };
}
