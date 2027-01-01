"use client";
import { create } from "zustand";
import { persist, createJSONStorage } from "zustand/middleware";
import type { CartLine } from "@/types";
import { getProduct } from "@/data/products";

const MAX_QTY = 20;
type Toast = { id: number; text: string };
type State = {
  cart: CartLine[]; wishlist: string[]; hydrated: boolean;
  cartOpen: boolean; searchOpen: boolean; quickView: string | null; toasts: Toast[];
  add: (id: string, qty?: number) => void; setQty: (id: string, qty: number) => void; remove: (id: string) => void; clear: () => void;
  toggleWish: (id: string) => void;
  setCartOpen: (v: boolean) => void; setSearchOpen: (v: boolean) => void; setQuickView: (id: string | null) => void;
  toast: (text: string) => void; dismiss: (id: number) => void;
};

let toastId = 0;
export const useShop = create<State>()(
  persist(
    (set, get) => ({
      cart: [], wishlist: [], hydrated: false, cartOpen: false, searchOpen: false, quickView: null, toasts: [],
      add: (id, qty = 1) => {
        set((s) => {
          const line = s.cart.find((l) => l.id === id);
          return { cart: line ? s.cart.map((l) => (l.id === id ? { ...l, qty: Math.min(MAX_QTY, l.qty + qty) } : l)) : [...s.cart, { id, qty }] };
        });
        get().toast(`${getProduct(id)?.name} added to cart`);
      },
      setQty: (id, qty) => set((s) => ({ cart: s.cart.map((l) => (l.id === id ? { ...l, qty: Math.max(1, Math.min(MAX_QTY, qty)) } : l)) })),
      remove: (id) => { set((s) => ({ cart: s.cart.filter((l) => l.id !== id) })); get().toast("Removed from cart"); },
      clear: () => set({ cart: [] }),
      toggleWish: (id) => {
        const had = get().wishlist.includes(id);
        set((s) => ({ wishlist: had ? s.wishlist.filter((x) => x !== id) : [...s.wishlist, id] }));
        get().toast(had ? "Removed from wishlist" : "Saved to wishlist");
      },
      setCartOpen: (cartOpen) => set({ cartOpen }),
      setSearchOpen: (searchOpen) => set({ searchOpen }),
      setQuickView: (quickView) => set({ quickView }),
      toast: (text) => {
        const id = ++toastId;
        set((s) => ({ toasts: [...s.toasts.slice(-2), { id, text }] }));
        setTimeout(() => get().dismiss(id), 2800);
      },
      dismiss: (id) => set((s) => ({ toasts: s.toasts.filter((t) => t.id !== id) })),
    }),
    {
      name: "volt-shop",
      storage: createJSONStorage(() => localStorage),
      partialize: (s) => ({ cart: s.cart, wishlist: s.wishlist }),
      skipHydration: true, // rehydrated after mount to avoid server/client mismatches
      // drop anything that no longer exists in the catalogue
      merge: (saved, current) => {
        const s = (saved ?? {}) as Partial<State>;
        return { ...current, cart: (s.cart ?? []).filter((l) => getProduct(l.id) && l.qty > 0), wishlist: (s.wishlist ?? []).filter((id) => getProduct(id)) };
      },
    },
  ),
);

export const cartCount = (cart: CartLine[]) => cart.reduce((n, l) => n + l.qty, 0);
export const cartSubtotal = (cart: CartLine[]) => cart.reduce((n, l) => n + (getProduct(l.id)?.price ?? 0) * l.qty, 0);
