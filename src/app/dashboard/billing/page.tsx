"use client";

import { useCallback, useState } from "react";
import { useCartStore, selectSubtotal } from "@/store/cartStore";
import { BarcodeInput } from "@/components/Billing/BarcodeInput";
import { CartTable } from "@/components/Billing/CartTable";
import { CartSummary } from "@/components/Billing/CartSummary";
import { CustomerTypeSelector } from "@/components/Billing/CustomerTypeSelector";
import { ProductSearch } from "@/components/Billing/ProductSearch";
import { FileUploadFallback } from "@/components/Billing/FileUploadFallback";
import { InvoiceActions } from "@/components/Invoice/InvoiceActions";
import { getTaxAndTotal } from "@/components/Billing/CartSummary";
import type { Product } from "@/types";

const STORE_NAME = "My Store";

export default function BillingPage() {
  const [error, setError] = useState<string | null>(null);
  const items = useCartStore((s) => s.items);
  const customerType = useCartStore((s) => s.customerType);
  const addItem = useCartStore((s) => s.addItem);
  const increaseQty = useCartStore((s) => s.increaseQty);
  const decreaseQty = useCartStore((s) => s.decreaseQty);
  const removeItem = useCartStore((s) => s.removeItem);
  const setCustomerType = useCartStore((s) => s.setCustomerType);
  const clearCart = useCartStore((s) => s.clearCart);
  const subtotal = useCartStore(selectSubtotal);
  const { tax, total } = getTaxAndTotal(subtotal);

  const handleScan = useCallback(async (barcode: string) => {
    setError(null);
    try {
      const res = await fetch(`/api/products/barcode/${encodeURIComponent(barcode)}`);
      if (!res.ok) {
        if (res.status === 404) setError("Product not found");
        return;
      }
      const product: Product = await res.json();
      addItem(product);
    } catch {
      setError("Failed to lookup product");
    }
  }, [addItem]);

  const fetchProducts = useCallback(async (): Promise<Product[]> => {
    const res = await fetch("/api/products");
    if (!res.ok) throw new Error("Failed to fetch products");
    return res.json();
  }, []);

  const handleGenerateInvoice = useCallback(async () => {
    if (items.length === 0) return null;
    setError(null);
    try {
      const res = await fetch("/api/invoice", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          customer_type: customerType,
          payment_method: "cash",
          items: items.map((i) => ({
            product_id: i.productId,
            qty: i.qty,
            price: i.price,
            total: i.total,
          })),
        }),
      });
      if (!res.ok) {
        const data = await res.json().catch(() => ({}));
        setError(data.error || "Failed to create invoice");
        return null;
      }
      const data = await res.json();
      clearCart();
      return { invoiceId: data.invoiceId };
    } catch {
      setError("Failed to create invoice");
      return null;
    }
  }, [items, customerType, clearCart]);

  const handleProductsFromCSV = useCallback(
    (products: Product[]) => {
      products.forEach((p) => addItem(p));
    },
    [addItem]
  );

  return (
    <div className="space-y-6">
      <h1 className="text-2xl font-bold text-zinc-900">Billing (POS)</h1>

      <div className="grid gap-6 lg:grid-cols-3">
        <div className="lg:col-span-2 space-y-4">
          <div>
            <label className="mb-1 block text-sm font-medium text-zinc-700">
              Scan barcode
            </label>
            <BarcodeInput onScan={handleScan} data-testid="barcode-input" />
          </div>

          <div>
            <label className="mb-1 block text-sm font-medium text-zinc-700">
              Or search product
            </label>
            <ProductSearch onSelect={addItem} fetchProducts={fetchProducts} />
          </div>

          <FileUploadFallback
            onProductsParsed={handleProductsFromCSV}
            onBarcodeImage={undefined}
          />

          {error && (
            <div className="rounded-lg bg-red-50 px-4 py-2 text-sm text-red-700">
              {error}
            </div>
          )}

          <div>
            <label className="mb-2 block text-sm font-medium text-zinc-700">
              Customer type
            </label>
            <CustomerTypeSelector value={customerType} onChange={setCustomerType} />
          </div>

          <div>
            <label className="mb-2 block text-sm font-medium text-zinc-700">
              Cart
            </label>
            <CartTable
              items={items}
              onIncrease={increaseQty}
              onDecrease={decreaseQty}
              onRemove={removeItem}
            />
          </div>
        </div>

        <div className="space-y-4">
          <CartSummary subtotal={subtotal} />
          <InvoiceActions
            cartItems={items.map((i) => ({
              name: i.name,
              qty: i.qty,
              price: i.price,
              total: i.total,
            }))}
            subtotal={subtotal}
            tax={tax}
            total={total}
            storeName={STORE_NAME}
            onGenerateInvoice={handleGenerateInvoice}
          />
        </div>
      </div>
    </div>
  );
}
