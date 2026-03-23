"use client";

import type { CartItem } from "@/types";
import { Button } from "@/components/UI/Button";

export interface CartTableProps {
  items: CartItem[];
  onIncrease: (productId: number) => void;
  onDecrease: (productId: number) => void;
  onRemove: (productId: number) => void;
}

export function CartTable({ items, onIncrease, onDecrease, onRemove }: CartTableProps) {
  if (items.length === 0) {
    return (
      <div className="rounded-lg border border-zinc-200 bg-zinc-50/50 p-8 text-center text-zinc-500">
        Cart is empty. Scan a barcode or search for a product.
      </div>
    );
  }

  return (
    <div className="overflow-hidden rounded-lg border border-zinc-200">
      <table className="w-full text-left text-sm">
        <thead className="bg-zinc-100">
          <tr>
            <th className="px-4 py-3 font-semibold">Product</th>
            <th className="px-4 py-3 font-semibold text-right">Qty</th>
            <th className="px-4 py-3 font-semibold text-right">Price</th>
            <th className="px-4 py-3 font-semibold text-right">Total</th>
            <th className="w-24 px-4 py-3" />
          </tr>
        </thead>
        <tbody>
          {items.map((item) => (
            <tr key={item.productId} className="border-t border-zinc-100">
              <td className="px-4 py-2 font-medium">{item.name}</td>
              <td className="px-4 py-2 text-right">
                <span className="inline-flex items-center gap-1">
                  <Button
                    type="button"
                    variant="ghost"
                    size="sm"
                    onClick={() => onDecrease(item.productId)}
                    aria-label="Decrease quantity"
                  >
                    −
                  </Button>
                  <span className="min-w-[2ch]">{item.qty}</span>
                  <Button
                    type="button"
                    variant="ghost"
                    size="sm"
                    onClick={() => onIncrease(item.productId)}
                    aria-label="Increase quantity"
                  >
                    +
                  </Button>
                </span>
              </td>
              <td className="px-4 py-2 text-right">₹{item.price.toFixed(2)}</td>
              <td className="px-4 py-2 text-right font-medium">₹{item.total.toFixed(2)}</td>
              <td className="px-4 py-2">
                <Button
                  type="button"
                  variant="ghost"
                  size="sm"
                  onClick={() => onRemove(item.productId)}
                  className="text-red-600 hover:bg-red-50"
                >
                  Remove
                </Button>
              </td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
}
