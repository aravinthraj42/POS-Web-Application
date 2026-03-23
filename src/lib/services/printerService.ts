/**
 * Printer service abstraction.
 * Modes: thermal_printer (future), browser_print, pdf_download.
 * Until a physical thermal printer is connected, use PDF fallback.
 */

import type { PrinterMode } from "@/types";

export const DEFAULT_PRINTER_MODE: PrinterMode = "pdf_download";

export interface PrintPayload {
  storeName: string;
  invoiceId: number;
  date: string;
  items: Array<{ product: string; qty: number; price: number; total: number }>;
  subtotal: number;
  tax: number;
  total: number;
}

/**
 * Resolve effective print mode (thermal not implemented yet → pdf_download).
 */
export function getEffectivePrintMode(configured?: PrinterMode): PrinterMode {
  if (configured === "thermal_printer") {
    // TODO: when thermal printer is connected, return "thermal_printer"
    return "pdf_download";
  }
  return configured ?? DEFAULT_PRINTER_MODE;
}

/**
 * Client-side: trigger browser print dialog for current document.
 */
export function browserPrint(): void {
  if (typeof window === "undefined") return;
  window.print();
}
