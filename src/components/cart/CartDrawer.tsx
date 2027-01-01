"use client";
import Link from "next/link";
import { AnimatePresence, motion } from "framer-motion";
import { X } from "lucide-react";
import { cartCount, cartSubtotal, useShop } from "@/store/shop";
import { useDialog } from "@/hooks/useDialog";
import { pkr } from "@/lib/format";
import { CartLines } from "./CartLines";

export function CartDrawer() {
  const open = useShop((s) => s.cartOpen);
  const cart = useShop((s) => s.cart);
  const close = () => useShop.getState().setCartOpen(false);
  const ref = useDialog<HTMLElement>(open, close);
  return (
    <AnimatePresence>
      {open && (
        <div className="fixed inset-0 z-[65]">
          <motion.div className="absolute inset-0 bg-black/60" onClick={close} initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }} aria-hidden />
          <motion.aside ref={ref} role="dialog" aria-modal="true" aria-label="Shopping cart" className="absolute right-0 top-0 flex h-dvh w-full max-w-md flex-col bg-slate"
            initial={{ x: "100%" }} animate={{ x: 0 }} exit={{ x: "100%" }} transition={{ type: "tween", duration: 0.4, ease: [0.2, 0.8, 0.2, 1] }}>
            <header className="flex items-center justify-between border-b border-mist/20 px-6 py-4">
              <h2 className="text-xl font-semibold">Your cart ({cartCount(cart)})</h2>
              <button type="button" data-autofocus className="icon-btn" onClick={close} aria-label="Close cart"><X size={20} /></button>
            </header>
            <div className="flex-1 overflow-y-auto px-6">
              {cart.length ? <CartLines /> : <div className="py-16 text-center"><p className="text-lg font-medium">Your cart is empty</p><p className="mt-2 text-mist">Add a product and it will show up here.</p><Link href="/shop" onClick={close} className="btn btn-primary mt-6">Browse the shop</Link></div>}
            </div>
            {cart.length > 0 && (
              <footer className="border-t border-mist/20 p-6">
                <p className="flex justify-between text-lg"><span>Subtotal</span><span className="price" data-testid="drawer-subtotal">{pkr(cartSubtotal(cart))}</span></p>
                <p className="mt-1 text-sm text-mist">Delivery is added at checkout.</p>
                <Link href="/checkout" onClick={close} className="btn btn-primary mt-4 w-full">Checkout</Link>
                <button type="button" onClick={close} className="btn btn-ghost mt-2 w-full">Continue shopping</button>
                <Link href="/cart" onClick={close} className="mt-4 block text-center text-sm text-mist underline underline-offset-4">View full cart</Link>
              </footer>
            )}
          </motion.aside>
        </div>
      )}
    </AnimatePresence>
  );
}
