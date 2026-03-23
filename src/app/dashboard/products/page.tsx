"use client";

import { useEffect, useState } from "react";
import type { Product } from "@/types";

export default function ProductsPage() {
  const [products, setProducts] = useState<Product[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);

  useEffect(() => {
    fetch("/api/products")
      .then((res) => {
        if (!res.ok) throw new Error("Failed to fetch");
        return res.json();
      })
      .then(setProducts)
      .catch(() => setError("Failed to load products"))
      .finally(() => setLoading(false));
  }, []);

  if (loading) return <p className="text-zinc-500">Loading products…</p>;
  if (error) return <p className="text-red-600">{error}</p>;

  return (
    <div>
      <h1 className="text-2xl font-bold text-zinc-900">Products</h1>
      <p className="mt-1 text-zinc-600">
        Product catalog is stored in Google Sheets. Manage data in your sheet or add products here later.
      </p>
      <div className="mt-6 overflow-hidden rounded-lg border border-zinc-200 bg-white">
        <table className="w-full text-left text-sm">
          <thead className="bg-zinc-100">
            <tr>
              <th className="px-4 py-3 font-semibold">ID</th>
              <th className="px-4 py-3 font-semibold">Name</th>
              <th className="px-4 py-3 font-semibold">Barcode</th>
              <th className="px-4 py-3 font-semibold text-right">Retail</th>
              <th className="px-4 py-3 font-semibold text-right">Wholesale</th>
              <th className="px-4 py-3 font-semibold text-right">Stock</th>
            </tr>
          </thead>
          <tbody>
            {products.map((p) => (
              <tr key={p.id} className="border-t border-zinc-100">
                <td className="px-4 py-2">{p.id}</td>
                <td className="px-4 py-2 font-medium">{p.name}</td>
                <td className="px-4 py-2 font-mono text-zinc-600">{p.barcode}</td>
                <td className="px-4 py-2 text-right">₹{p.retail_price.toFixed(2)}</td>
                <td className="px-4 py-2 text-right">₹{p.wholesale_price.toFixed(2)}</td>
                <td className="px-4 py-2 text-right">{p.stock}</td>
              </tr>
            ))}
          </tbody>
        </table>
        {products.length === 0 && (
          <p className="p-6 text-center text-zinc-500">No products. Add rows to your Google Sheet.</p>
        )}
      </div>
    </div>
  );
}
