"use client";

import { useState, useCallback } from "react";
import type { Product } from "@/types";

export interface ProductSearchProps {
  onSelect: (product: Product) => void;
  fetchProducts: () => Promise<Product[]>;
  placeholder?: string;
}

export function ProductSearch({
  onSelect,
  fetchProducts,
  placeholder = "Search products by name or barcode...",
}: ProductSearchProps) {
  const [query, setQuery] = useState("");
  const [results, setResults] = useState<Product[]>([]);
  const [loading, setLoading] = useState(false);
  const [open, setOpen] = useState(false);

  const search = useCallback(async () => {
    if (!query.trim()) return;
    setLoading(true);
    try {
      const all = await fetchProducts();
      const q = query.trim().toLowerCase();
      const filtered = all.filter(
        (p) =>
          p.name.toLowerCase().includes(q) || p.barcode.includes(q)
      );
      setResults(filtered.slice(0, 10));
      setOpen(true);
    } finally {
      setLoading(false);
    }
  }, [query, fetchProducts]);

  return (
    <div className="relative">
      <div className="flex gap-2">
        <input
          type="text"
          value={query}
          onChange={(e) => setQuery(e.target.value)}
          onKeyDown={(e) => e.key === "Enter" && search()}
          onFocus={() => results.length > 0 && setOpen(true)}
          placeholder={placeholder}
          className="flex-1 rounded-lg border border-zinc-300 px-4 py-2 focus:border-emerald-500 focus:outline-none focus:ring-2 focus:ring-emerald-500/20"
        />
        <button
          type="button"
          onClick={search}
          disabled={loading}
          className="rounded-lg bg-zinc-200 px-4 py-2 text-sm font-medium hover:bg-zinc-300 disabled:opacity-50"
        >
          {loading ? "..." : "Search"}
        </button>
      </div>
      {open && results.length > 0 && (
        <>
          <div
            className="fixed inset-0 z-10"
            aria-hidden
            onClick={() => setOpen(false)}
          />
          <ul className="absolute z-20 mt-1 max-h-60 w-full overflow-auto rounded-lg border border-zinc-200 bg-white shadow-lg">
            {results.map((p) => (
              <li key={p.id}>
                <button
                  type="button"
                  className="w-full px-4 py-2 text-left hover:bg-zinc-100"
                  onClick={() => {
                    onSelect(p);
                    setOpen(false);
                    setQuery("");
                    setResults([]);
                  }}
                >
                  <span className="font-medium">{p.name}</span>
                  <span className="ml-2 text-zinc-500">₹{p.retail_price} / ₹{p.wholesale_price}</span>
                </button>
              </li>
            ))}
          </ul>
        </>
      )}
    </div>
  );
}
