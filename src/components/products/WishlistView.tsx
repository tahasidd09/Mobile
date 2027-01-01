"use client";
import Link from "next/link";
import { useShop } from "@/store/shop";
import { getProduct } from "@/data/products";
import { ProductCard } from "./ProductCard";

export function WishlistView() {
  const ids = useShop((s) => s.wishlist);
  const hydrated = useShop((s) => s.hydrated);
  return (
    <div className="wrap section !pt-12">
      <h1 className="h-section">Wishlist</h1>
      {!hydrated ? <p className="mt-8 flex items-center gap-3 text-mist"><span className="spinner" /> Loading your wishlist</p> : ids.length ? (
        <ul className="mt-8 grid grid-cols-2 gap-x-4 gap-y-12 md:grid-cols-3 lg:grid-cols-4">{ids.map((id) => <li key={id}><ProductCard product={getProduct(id)!} /></li>)}</ul>
      ) : (
        <div className="mt-8 rounded-md bg-slate p-12 text-center"><p className="text-lg">No saved products yet.</p><p className="mt-2 text-mist">Tap the heart on any product to keep it here.</p><Link href="/shop" className="btn btn-primary mt-6">Browse the shop</Link></div>
      )}
    </div>
  );
}
