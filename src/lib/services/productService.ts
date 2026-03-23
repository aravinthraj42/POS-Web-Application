import {
  getProducts as getProductsFromSheet,
  getProductByBarcode as getProductByBarcodeFromSheet,
} from "./googleSheetsService";
import type { Product } from "@/types";

export async function getProducts(): Promise<Product[]> {
  return getProductsFromSheet();
}

export async function getProductByBarcode(barcode: string): Promise<Product | null> {
  const trimmed = barcode.trim();
  if (!trimmed) return null;
  return getProductByBarcodeFromSheet(trimmed);
}
