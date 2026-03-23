"use client";

import { useRef, useState } from "react";
import type { Product } from "@/types";
import { Button } from "@/components/UI/Button";

export interface FileUploadFallbackProps {
  onProductsParsed: (products: Product[]) => void;
  onBarcodeImage?: (file: File) => void;
}

/** Parse CSV with columns: id,name,barcode,retail_price,wholesale_price,stock */
function parseProductCSV(text: string): Product[] {
  const lines = text.trim().split(/\r?\n/);
  if (lines.length < 2) return [];
  const header = lines[0].toLowerCase();
  const cols = header.split(",").map((c) => c.trim());
  const idIdx = cols.indexOf("id");
  const nameIdx = cols.indexOf("name");
  const barcodeIdx = cols.indexOf("barcode");
  const retailIdx = cols.indexOf("retail_price");
  const wholesaleIdx = cols.indexOf("wholesale_price");
  const stockIdx = cols.indexOf("stock");
  if (nameIdx === -1 || retailIdx === -1) return [];

  const products: Product[] = [];
  for (let i = 1; i < lines.length; i++) {
    const values = lines[i].split(",").map((v) => v.trim());
    const id = idIdx >= 0 ? parseInt(values[idIdx], 10) || i : i;
    const name = nameIdx >= 0 ? values[nameIdx] ?? "" : "";
    const barcode = barcodeIdx >= 0 ? values[barcodeIdx] ?? "" : "";
    const retail_price = retailIdx >= 0 ? parseFloat(values[retailIdx]) || 0 : 0;
    const wholesale_price = wholesaleIdx >= 0 ? parseFloat(values[wholesaleIdx]) || retail_price : retail_price;
    const stock = stockIdx >= 0 ? parseInt(values[stockIdx], 10) || 0 : 0;
    if (name) products.push({ id, name, barcode, retail_price, wholesale_price, stock });
  }
  return products;
}

export function FileUploadFallback({
  onProductsParsed,
  onBarcodeImage,
}: FileUploadFallbackProps) {
  const [expanded, setExpanded] = useState(false);
  const [csvError, setCsvError] = useState<string | null>(null);
  const fileInputRef = useRef<HTMLInputElement>(null);
  const barcodeInputRef = useRef<HTMLInputElement>(null);

  const handleCSV = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    e.target.value = "";
    setCsvError(null);
    if (!file) return;
    const reader = new FileReader();
    reader.onload = () => {
      try {
        const text = reader.result as string;
        const products = parseProductCSV(text);
        if (products.length === 0) setCsvError("No valid products in CSV. Expected columns: id,name,barcode,retail_price,wholesale_price,stock");
        else onProductsParsed(products);
      } catch {
        setCsvError("Failed to parse CSV");
      }
    };
    reader.readAsText(file);
  };

  const handleBarcodeImage = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    e.target.value = "";
    if (!file || !onBarcodeImage) return;
    onBarcodeImage(file);
  };

  return (
    <div className="rounded-lg border border-zinc-200 bg-zinc-50/50 p-3">
      <button
        type="button"
        onClick={() => setExpanded(!expanded)}
        className="text-sm font-medium text-zinc-600 hover:text-zinc-900"
      >
        {expanded ? "− Hide file upload" : "+ Upload product list CSV / barcode image"}
      </button>
      {expanded && (
        <div className="mt-2 flex flex-wrap items-center gap-3">
          <input
            ref={fileInputRef}
            type="file"
            accept=".csv"
            onChange={handleCSV}
            className="hidden"
          />
          <Button
            variant="secondary"
            size="sm"
            onClick={() => fileInputRef.current?.click()}
          >
            Upload product CSV
          </Button>
          {onBarcodeImage && (
            <>
              <input
                ref={barcodeInputRef}
                type="file"
                accept="image/*"
                onChange={handleBarcodeImage}
                className="hidden"
              />
              <Button
                variant="secondary"
                size="sm"
                onClick={() => barcodeInputRef.current?.click()}
              >
                Upload barcode image
              </Button>
            </>
          )}
          {csvError && <span className="text-sm text-red-600">{csvError}</span>}
        </div>
      )}
    </div>
  );
}
