"use client";
import Image from "next/image";
import { AnimatePresence, motion } from "framer-motion";
import { Check, X } from "lucide-react";
import { useEffect, useState } from "react";
import { getProduct } from "@/data/products";
import { categoryName } from "@/data/categories";
import { pkr } from "@/lib/format";
import { useShop } from "@/store/shop";
import { useDialog } from "@/hooks/useDialog";
import { WishButton } from "./ProductCard";
import { QuantityStepper } from "./QuantityStepper";

export function QuickView() {
  const id = useShop((s) => s.quickView);
  const close = () => useShop.getState().setQuickView(null);
  const p = id ? getProduct(id) : undefined;
  const ref = useDialog<HTMLDivElement>(!!p, close);
  const [qty, setQty] = useState(1);
  useEffect(() => setQty(1), [id]);
  return (
    <AnimatePresence>
      {p && (
        <motion.div className="fixed inset-0 z-[70] grid items-end sm:place-items-center sm:p-6" initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }}>
          <div className="absolute inset-0 bg-black/70 backdrop-blur-sm" onClick={close} aria-hidden />
          <motion.div ref={ref} role="dialog" aria-modal="true" aria-label={p.name} className="relative grid max-h-[92dvh] w-full max-w-4xl overflow-y-auto rounded-md bg-slate md:grid-cols-2"
            initial={{ y: 48, scale: 0.98 }} animate={{ y: 0, scale: 1 }} exit={{ y: 32 }} transition={{ duration: 0.35, ease: [0.2, 0.8, 0.2, 1] }}>
            <div className="stage relative aspect-[4/3] md:aspect-auto md:min-h-[480px]"><Image src={p.image} alt={`${p.name}, product render`} fill sizes="(max-width: 768px) 100vw, 448px" className="object-contain p-4" /></div>
            <div className="flex flex-col gap-4 p-6 md:p-8">
              <p className="label pr-12">{categoryName(p.category)}</p>
              <h2 className="text-3xl font-semibold">{p.name}</h2>
              <p className="flex items-baseline gap-3"><span className="price text-2xl">{pkr(p.price)}</span>{p.previousPrice && <del className="text-mist">{pkr(p.previousPrice)}</del>}</p>
              <p className="leading-relaxed text-mist">{p.description}</p>
              <ul className="grid gap-2 text-sm">{p.features.map((f) => <li key={f} className="flex gap-2"><Check size={18} className="text-mist" />{f}</li>)}</ul>
              <div className="mt-auto flex flex-wrap items-center gap-3 pt-2">
                <QuantityStepper value={qty} onChange={setQty} label={p.name} />
                <button type="button" className="btn btn-primary flex-1" onClick={() => { useShop.getState().add(p.id, qty); close(); useShop.getState().setCartOpen(true); }}>Add to cart</button>
                <WishButton id={p.id} name={p.name} className="border border-mist/40 !h-12 !w-12" />
              </div>
            </div>
            <button type="button" data-autofocus className="icon-btn absolute right-3 top-3 bg-ink/70" onClick={close} aria-label="Close quick view"><X size={20} /></button>
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
