"use client";
import Image from "next/image";
import { Trash2 } from "lucide-react";
import { AnimatePresence, motion } from "framer-motion";
import { getProduct } from "@/data/products";
import { pkr } from "@/lib/format";
import { useShop } from "@/store/shop";
import { QuantityStepper } from "@/components/products/QuantityStepper";

export function CartLines() {
  const cart = useShop((s) => s.cart);
  const { setQty, remove } = useShop.getState();
  return (
    <ul>
      <AnimatePresence initial={false}>
        {cart.map((l) => {
          const p = getProduct(l.id)!;
          return (
            <motion.li key={l.id} layout initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0, x: 48 }} className="flex gap-4 border-b border-mist/20 py-4">
              <div className="stage relative h-24 w-24 shrink-0 overflow-hidden rounded-md"><Image src={p.image} alt={p.name} fill sizes="96px" className="object-contain" /></div>
              <div className="min-w-0 flex-1">
                <div className="flex justify-between gap-2">
                  <div><p className="font-medium leading-snug">{p.name}</p><p className="mt-1 text-sm text-mist">{pkr(p.price)} each</p></div>
                  <button type="button" className="icon-btn shrink-0" onClick={() => remove(l.id)} aria-label={`Remove ${p.name}`}><Trash2 size={18} /></button>
                </div>
                <div className="mt-2 flex items-center justify-between gap-2">
                  <QuantityStepper value={l.qty} onChange={(v) => setQty(l.id, v)} label={p.name} />
                  <span className="price" data-line-total>{pkr(p.price * l.qty)}</span>
                </div>
              </div>
            </motion.li>
          );
        })}
      </AnimatePresence>
    </ul>
  );
}
