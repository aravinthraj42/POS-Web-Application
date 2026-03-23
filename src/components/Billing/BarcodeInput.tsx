"use client";

import { useRef, useEffect } from "react";
import { useBarcodeScanner } from "@/hooks/useBarcodeScanner";

export interface BarcodeInputProps {
  onScan: (barcode: string) => void | Promise<void>;
  placeholder?: string;
  className?: string;
  "data-testid"?: string;
}

export function BarcodeInput({
  onScan,
  placeholder = "Scan barcode or type and press Enter",
  className = "",
  "data-testid": testId,
}: BarcodeInputProps) {
  const inputRef = useRef<HTMLInputElement>(null);
  const { handleKeyDown } = useBarcodeScanner({ onScan });

  useEffect(() => {
    const input = inputRef.current;
    if (!input) return;
    const focus = () => input.focus();
    const t = setInterval(focus, 2000);
    return () => clearInterval(t);
  }, []);

  return (
    <input
      ref={inputRef}
      type="text"
      autoFocus
      autoComplete="off"
      placeholder={placeholder}
      onKeyDown={handleKeyDown}
      className={`w-full rounded-lg border border-zinc-300 bg-white px-4 py-3 text-lg focus:border-emerald-500 focus:outline-none focus:ring-2 focus:ring-emerald-500/20 ${className}`}
      data-testid={testId}
    />
  );
}
