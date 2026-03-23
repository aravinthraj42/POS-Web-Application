/**
 * Barcode service abstraction.
 * Barcode scanners typically act as HID keyboard devices:
 * they type the barcode and send Enter.
 * This layer allows swapping to a different implementation
 * (e.g. camera, dedicated hardware API) later.
 */

export interface BarcodeScanResult {
  barcode: string;
  timestamp: number;
}

/**
 * Normalize barcode from scanner input (trim, no trailing newline).
 */
export function normalizeBarcode(input: string): string {
  return input.replace(/\r?\n$/, "").trim();
}

/**
 * Check if a string looks like a barcode (numeric or alphanumeric, reasonable length).
 */
export function isValidBarcodeFormat(value: string): boolean {
  const trimmed = value.trim();
  if (trimmed.length < 4 || trimmed.length > 64) return false;
  return /^[\dA-Za-z\-]+$/.test(trimmed);
}
