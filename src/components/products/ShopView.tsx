"use client";
import { useRouter, useSearchParams } from "next/navigation";
import { AnimatePresence, motion } from "framer-motion";
import { Search } from "lucide-react";
import { useEffect, useState } from "react";
import { products } from "@/data/products";
import { categories } from "@/data/categories";
import { searchProducts } from "@/lib/search";
import { ProductCard } from "./ProductCard";

type Sort = "featured" | "low" | "high";

export function ShopView() {
  const params = useSearchParams();
  const router = useRouter();
  const category = categories.find((c) => c.id === params.get("category"))?.id ?? "all";
  const sort = (["low", "high"].includes(params.get("sort") ?? "") ? params.get("sort") : "featured") as Sort;
  const urlQuery = params.get("q") ?? "";
  const [q, setQ] = useState(urlQuery);
  useEffect(() => setQ(urlQuery), [urlQuery]);

  const set = (key: string, value: string) => {
    const next = new URLSearchParams(params.toString());
    if (value && value !== "all" && value !== "featured") next.set(key, value); else next.delete(key);
    router.replace(`/shop${next.size ? `?${next}` : ""}`, { scroll: false });
  };

  let list = searchProducts(q, category === "all" ? products : products.filter((p) => p.category === category));
  if (sort !== "featured") list = [...list].sort((a, b) => (sort === "low" ? a.price - b.price : b.price - a.price));
  const title = category === "all" ? "All products" : categories.find((c) => c.id === category)!.name;

  return (
    <div className="wrap section !pt-12">
      <h1 className="h-section">{title}</h1>
      <div className="mt-8 flex flex-col gap-4 lg:flex-row lg:items-center lg:justify-between">
        <div className="flex gap-2 overflow-x-auto p-1" role="group" aria-label="Filter by category">
          {[{ id: "all", name: "All" }, ...categories].map((c) => (
            <button key={c.id} type="button" aria-pressed={category === c.id} onClick={() => set("category", c.id)} className="btn btn-ghost min-h-10 shrink-0 !px-4 aria-pressed:!border-volt aria-pressed:!bg-volt">{c.name}</button>
          ))}
        </div>
        <div className="flex flex-col gap-2 sm:flex-row">
          <label className="relative"><span className="sr-only">Search products</span><Search size={18} className="absolute left-4 top-3.5 text-mist" />
            <input type="search" value={q} onChange={(e) => { setQ(e.target.value); set("q", e.target.value); }} placeholder="Search products" className="field !pl-12 lg:w-64" /></label>
          <label><span className="sr-only">Sort by</span>
            <select value={sort} onChange={(e) => set("sort", e.target.value)} className="field sm:w-56">
              <option value="featured">Sort: Featured</option><option value="low">Price: low to high</option><option value="high">Price: high to low</option>
            </select></label>
        </div>
      </div>
      <p className="mt-6 text-sm text-mist" role="status">{list.length} {list.length === 1 ? "product" : "products"}</p>
      {list.length ? (
        <motion.ul layout className="mt-4 grid grid-cols-2 gap-x-4 gap-y-12 md:grid-cols-3 lg:grid-cols-4 lg:gap-x-6">
          <AnimatePresence mode="popLayout">
            {list.map((p, i) => <motion.li layout key={p.id} initial={{ opacity: 0, y: 24 }} animate={{ opacity: 1, y: 0 }} exit={{ opacity: 0 }} transition={{ delay: Math.min(i, 7) * 0.04 }}><ProductCard product={p} priority={i < 2} /></motion.li>)}
          </AnimatePresence>
        </motion.ul>
      ) : (
        <div className="mt-4 rounded-md bg-slate p-12 text-center">
          <p className="text-lg font-medium">No products match “{q}”</p>
          <p className="mt-2 text-mist">Try a shorter word, or clear the filters.</p>
          <button type="button" className="btn btn-primary mt-6" onClick={() => { setQ(""); router.replace("/shop", { scroll: false }); }}>Clear filters</button>
        </div>
      )}
    </div>
  );
}
