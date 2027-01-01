"use client";
import Image from "next/image";
import { Eye, Heart, Plus } from "lucide-react";
import { motion } from "framer-motion";
import type { Product } from "@/types";
import { categoryName } from "@/data/categories";
import { pkr } from "@/lib/format";
import { useShop } from "@/store/shop";

export function WishButton({ id, name, className = "" }: { id: string; name: string; className?: string }) {
  const saved = useShop((s) => s.wishlist.includes(id));
  const toggle = useShop((s) => s.toggleWish);
  return (
    <button type="button" className={`icon-btn ${className}`} onClick={() => toggle(id)} aria-pressed={saved} aria-label={`${saved ? "Remove" : "Save"} ${name} ${saved ? "from" : "to"} wishlist`}>
      <motion.span key={String(saved)} initial={{ scale: saved ? 0.4 : 1 }} animate={{ scale: 1 }} transition={{ type: "spring", stiffness: 500, damping: 12 }}>
        <Heart size={20} className={saved ? "fill-white" : ""} />
      </motion.span>
    </button>
  );
}

export function ProductCard({ product: p, priority = false }: { product: Product; priority?: boolean }) {
  const add = useShop((s) => s.add);
  const view = useShop((s) => s.setQuickView);
  return (
    <article className="group flex h-full flex-col" data-product={p.id}>
      <div className="stage relative aspect-square overflow-hidden rounded-md">
        <button type="button" onClick={() => view(p.id)} className="absolute inset-0 cursor-pointer" aria-label={`Quick view ${p.name}`}>
          <Image src={p.image} alt={`${p.name}, product render`} fill priority={priority} sizes="(max-width: 640px) 50vw, (max-width: 1024px) 33vw, 320px"
            className="object-contain p-2 transition-transform duration-700 ease-out group-hover:scale-[1.12] group-hover:-rotate-2" />
        </button>
        <WishButton id={p.id} name={p.name} className="absolute right-2 top-2 bg-ink/60" />
        {p.previousPrice && <span className="absolute left-2 top-2 rounded-sm bg-volt px-2 py-1 text-xs font-semibold">−{Math.round((1 - p.price / p.previousPrice) * 100)}%</span>}
        <button type="button" onClick={() => view(p.id)} className="btn absolute inset-x-2 bottom-2 hidden min-h-10 bg-ink/80 opacity-0 backdrop-blur group-hover:opacity-100 focus-visible:opacity-100 md:flex">
          <Eye size={16} /> Quick view
        </button>
      </div>
      <div className="flex flex-1 flex-col pt-16px mt-4">
        <p className="label !text-[11px]">{categoryName(p.category)}</p>
        <h3 className="mt-2 text-base font-medium leading-snug !tracking-normal sm:text-lg">{p.name}</h3>
        <p className="mt-2 flex flex-wrap items-baseline gap-x-2">
          <span className="price text-lg">{pkr(p.price)}</span>
          {p.previousPrice && <del className="text-sm text-mist"><span className="sr-only">Previous price </span>{pkr(p.previousPrice)}</del>}
        </p>
        <div className="mt-auto flex gap-2 pt-4">
          <button type="button" className="btn btn-ghost min-h-10 flex-1 !px-2 hover:!bg-volt hover:!border-volt" onClick={() => add(p.id)}>
            <Plus size={16} /> Add to cart
          </button>
          <button type="button" className="icon-btn border border-mist/40 md:hidden" onClick={() => view(p.id)} aria-label={`Quick view ${p.name}`}><Eye size={18} /></button>
        </div>
      </div>
    </article>
  );
}
