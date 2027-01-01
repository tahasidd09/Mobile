"use client";
import Link from "next/link";
import { cartSubtotal, useShop } from "@/store/shop";
import { pkr } from "@/lib/format";
import { site } from "@/lib/config";
import { CartLines } from "./CartLines";

export function CartView() {
  const cart = useShop((s) => s.cart);
  const hydrated = useShop((s) => s.hydrated);
  const subtotal = cartSubtotal(cart);
  return (
    <div className="wrap section !pt-12">
      <h1 className="h-section">Your cart</h1>
      {!hydrated ? <p className="mt-8 flex items-center gap-3 text-mist"><span className="spinner" /> Loading your cart</p> : !cart.length ? (
        <div className="mt-8 rounded-md bg-slate p-12 text-center"><p className="text-lg">Your cart is empty.</p><Link href="/shop" className="btn btn-primary mt-6">Browse the shop</Link></div>
      ) : (
        <div className="mt-8 grid gap-8 lg:grid-cols-[2fr_1fr]">
          <CartLines />
          <aside className="h-fit rounded-md bg-slate p-6 lg:sticky lg:top-24">
            <h2 className="text-xl font-semibold">Summary</h2>
            <dl className="mt-4 grid gap-2">
              <div className="flex justify-between"><dt className="text-mist">Subtotal</dt><dd className="price">{pkr(subtotal)}</dd></div>
              <div className="flex justify-between"><dt className="text-mist">Delivery (sample rate)</dt><dd className="price">{pkr(site.deliveryFee)}</dd></div>
              <div className="flex justify-between border-t border-mist/30 pt-4 text-xl"><dt>Total</dt><dd className="price" data-testid="total">{pkr(subtotal + site.deliveryFee)}</dd></div>
            </dl>
            <Link href="/checkout" className="btn btn-primary mt-6 w-full">Checkout</Link>
            <Link href="/shop" className="btn btn-ghost mt-2 w-full">Continue shopping</Link>
          </aside>
        </div>
      )}
    </div>
  );
}
