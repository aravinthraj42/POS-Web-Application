"use client";

import { useState } from "react";
import { Button } from "@/components/UI/Button";
import { downloadInvoicePDF, openInvoicePDFInNewWindow } from "@/lib/pdfGenerator";
import type { PrintPayload } from "@/lib/services/printerService";

export interface InvoiceActionsProps {
  cartItems: Array<{ name: string; qty: number; price: number; total: number }>;
  subtotal: number;
  tax: number;
  total: number;
  storeName: string;
  onGenerateInvoice: () => Promise<{ invoiceId: number } | null>;
  onInvoiceCreated?: () => void;
}

export function InvoiceActions({
  cartItems,
  subtotal,
  tax,
  total,
  storeName,
  onGenerateInvoice,
  onInvoiceCreated,
}: InvoiceActionsProps) {
  const [loading, setLoading] = useState(false);
  const [lastInvoiceId, setLastInvoiceId] = useState<number | null>(null);

  const payload: PrintPayload = {
    storeName,
    invoiceId: lastInvoiceId ?? 0,
    date: new Date().toISOString().slice(0, 10),
    items: cartItems.map((i) => ({ product: i.name, qty: i.qty, price: i.price, total: i.total })),
    subtotal,
    tax,
    total,
  };

  const handleGenerate = async () => {
    setLoading(true);
    try {
      const result = await onGenerateInvoice();
      if (result) {
        setLastInvoiceId(result.invoiceId);
        onInvoiceCreated?.();
      }
    } finally {
      setLoading(false);
    }
  };

  const handlePrint = () => {
    openInvoicePDFInNewWindow(payload);
  };

  const handleDownloadPDF = () => {
    const id = lastInvoiceId ?? 0;
    downloadInvoicePDF({ ...payload, invoiceId: id }, `invoice-${id || "draft"}.pdf`);
  };

  return (
    <div className="flex flex-wrap gap-3">
      <Button
        onClick={handleGenerate}
        disabled={loading || cartItems.length === 0}
        size="lg"
      >
        {loading ? "Generating…" : "Generate Invoice"}
      </Button>
      <Button variant="secondary" onClick={handlePrint} size="lg">
        Print
      </Button>
      <Button variant="secondary" onClick={handleDownloadPDF} size="lg">
        Download PDF
      </Button>
    </div>
  );
}
