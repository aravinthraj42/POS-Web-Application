"use client";

import { useCallback, useRef } from "react";
import { normalizeBarcode } from "@/lib/services/barcodeService";

export interface UseBarcodeScannerOptions {
  /** Called when a barcode is detected (after Enter). Return true if product was found. */
  onScan: (barcode: string) => void | Promise<void>;
  /** Optional: min length to consider as barcode (default 4) */
  minLength?: number;
  /** Optional: debounce ms to avoid duplicate scans */
  debounceMs?: number;
}

/**
 * Barcode scanner hook.
 * Scanners act as keyboard: they type the barcode and send Enter.
 * We capture the input field value on Enter and treat it as a scan.
 */
export function useBarcodeScanner(options: UseBarcodeScannerOptions) {
  const { onScan, minLength = 4, debounceMs = 100 } = options;
  const lastScanRef = useRef<string>("");
  const lastScanTimeRef = useRef<number>(0);

  const handleKeyDown = useCallback(
    (e: React.KeyboardEvent<HTMLInputElement>) => {
      if (e.key !== "Enter") return;
      e.preventDefault();
      const input = e.currentTarget;
      const raw = input.value;
      const barcode = normalizeBarcode(raw);
      input.value = "";
      if (barcode.length < minLength) return;
      const now = Date.now();
      if (barcode === lastScanRef.current && now - lastScanTimeRef.current < debounceMs) {
        return;
      }
      lastScanRef.current = barcode;
      lastScanTimeRef.current = now;
      void onScan(barcode);
    },
    [onScan, minLength, debounceMs]
  );

  return { handleKeyDown };
}
