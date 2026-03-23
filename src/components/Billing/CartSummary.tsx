"use client";

import { PRICING_CONFIG } from "@/config/pricingConfig";

export interface CartSummaryProps {
  subtotal: number;
}

export function CartSummary({ subtotal }: CartSummaryProps) {
  const taxRate = PRICING_CONFIG.defaultTaxRate;
  const tax = Math.round(subtotal * taxRate * 100) / 100;
  const total = Math.round((subtotal + tax) * 100) / 100;

  return (
    <div className="rounded-lg border border-zinc-200 bg-zinc-50/50 p-4">
      <div className="space-y-1 text-sm">
        <div className="flex justify-between">
          <span className="text-zinc-600">Subtotal</span>
          <span>₹{subtotal.toFixed(2)}</span>
        </div>
        <div className="flex justify-between">
          <span className="text-zinc-600">Tax ({(taxRate * 100).toFixed(0)}%)</span>
          <span>₹{tax.toFixed(2)}</span>
        </div>
        <div className="flex justify-between border-t border-zinc-200 pt-2 text-base font-semibold">
          <span>Grand Total</span>
          <span>₹{total.toFixed(2)}</span>
        </div>
      </div>
    </div>
  );
}

export function getTaxAndTotal(subtotal: number): { tax: number; total: number } {
  const taxRate = PRICING_CONFIG.defaultTaxRate;
  const tax = Math.round(subtotal * taxRate * 100) / 100;
  const total = Math.round((subtotal + tax) * 100) / 100;
  return { tax, total };
}
