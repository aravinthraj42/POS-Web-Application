import { create } from "zustand";
import type { CartItem } from "@/types";
import { getPriceForCustomer } from "@/config/pricingConfig";
import type { CustomerType } from "@/config/pricingConfig";
import type { Product } from "@/types";

export interface CartState {
  items: CartItem[];
  customerType: CustomerType;
  addItem: (product: Product) => void;
  increaseQty: (productId: number) => void;
  decreaseQty: (productId: number) => void;
  removeItem: (productId: number) => void;
  setQuantity: (productId: number, qty: number) => void;
  setCustomerType: (type: CustomerType) => void;
  clearCart: () => void;
  getItemPrice: (product: Product) => number;
}

export const useCartStore = create<CartState>((set, get) => ({
  items: [],
  customerType: "retail",

  getItemPrice: (product: Product) => {
    const { customerType } = get();
    return getPriceForCustomer(
      product.retail_price,
      product.wholesale_price,
      customerType
    );
  },

  addItem: (product: Product) => {
    const { items, getItemPrice } = get();
    const price = getItemPrice(product);
    const existing = items.find((i) => i.productId === product.id);
    if (existing) {
      set({
        items: items.map((i) =>
          i.productId === product.id
            ? {
                ...i,
                qty: i.qty + 1,
                total: (i.qty + 1) * i.price,
              }
            : i
        ),
      });
    } else {
      set({
        items: [
          ...items,
          {
            productId: product.id,
            name: product.name,
            barcode: product.barcode,
            qty: 1,
            price,
            total: price,
            retail_price: product.retail_price,
            wholesale_price: product.wholesale_price,
          },
        ],
      });
    }
  },

  increaseQty: (productId: number) => {
    set((state) => ({
      items: state.items.map((i) =>
        i.productId === productId
          ? { ...i, qty: i.qty + 1, total: (i.qty + 1) * i.price }
          : i
      ),
    }));
  },

  decreaseQty: (productId: number) => {
    set((state) => {
      const item = state.items.find((i) => i.productId === productId);
      if (!item) return state;
      if (item.qty <= 1) {
        return { items: state.items.filter((i) => i.productId !== productId) };
      }
      return {
        items: state.items.map((i) =>
          i.productId === productId
            ? { ...i, qty: i.qty - 1, total: (i.qty - 1) * i.price }
            : i
        ),
      };
    });
  },

  removeItem: (productId: number) => {
    set((state) => ({
      items: state.items.filter((i) => i.productId !== productId),
    }));
  },

  setQuantity: (productId: number, qty: number) => {
    if (qty < 1) {
      get().removeItem(productId);
      return;
    }
    set((state) => ({
      items: state.items.map((i) =>
        i.productId === productId
          ? { ...i, qty, total: qty * i.price }
          : i
      ),
    }));
  },

  setCustomerType: (customerType: CustomerType) => {
    set({ customerType });
    set((state) => ({
      items: state.items.map((i) => {
        const newPrice = getPriceForCustomer(
          i.retail_price,
          i.wholesale_price,
          customerType
        );
        return { ...i, price: newPrice, total: i.qty * newPrice };
      }),
    }));
  },

  clearCart: () => set({ items: [] }),
}));

export function selectSubtotal(state: CartState): number {
  return state.items.reduce((sum, i) => sum + i.total, 0);
}
