"use client";
import Image from "next/image";
import Link from "next/link";
import { useRouter } from "next/navigation";
import { useEffect, useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import { Search, X } from "lucide-react";
import { useShop } from "@/store/shop";
import { useDialog } from "@/hooks/useDialog";
import { searchProducts } from "@/lib/search";
import { pkr } from "@/lib/format";

export function SearchOverlay() {
  const open = useShop((s) => s.searchOpen);
  const close = () => useShop.getState().setSearchOpen(false);
  const ref = useDialog<HTMLDivElement>(open, close);
  const router = useRouter();
  const [q, setQ] = useState("");
  useEffect(() => { if (!open) setQ(""); }, [open]);
  const results = q.trim() ? searchProducts(q) : [];
  return (
    <AnimatePresence>
      {open && (
        <motion.div className="fixed inset-0 z-[68]" initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }}>
          <div className="absolute inset-0 bg-black/70" onClick={close} aria-hidden />
          <motion.div ref={ref} role="dialog" aria-modal="true" aria-label="Search products" className="relative max-h-[85dvh] overflow-y-auto bg-slate py-6" initial={{ y: -32 }} animate={{ y: 0 }} exit={{ y: -32 }}>
            <div className="wrap !max-w-3xl">
              <form role="search" className="flex gap-2" onSubmit={(e) => { e.preventDefault(); close(); router.push(`/shop?q=${encodeURIComponent(q.trim())}`); }}>
                <label className="relative flex-1"><span className="sr-only">Search products</span><Search size={20} className="absolute left-4 top-3.5 text-mist" /><input data-autofocus type="search" value={q} onChange={(e) => setQ(e.target.value)} placeholder="Try “earbuds” or “braided”" className="field !pl-12" /></label>
                <button type="button" className="icon-btn !h-12 !w-12" onClick={close} aria-label="Close search"><X size={20} /></button>
              </form>
              <div aria-live="polite">
                {q.trim() && !results.length && <p className="py-6 text-mist">Nothing matches “{q}”. Try “case”, “cable” or “charger”.</p>}
                <ul className="mt-4">
                  {results.slice(0, 6).map((p) => (
                    <li key={p.id}>
                      <button type="button" className="flex w-full cursor-pointer items-center gap-4 rounded-md p-2 text-left hover:bg-ink/60" onClick={() => { close(); useShop.getState().setQuickView(p.id); }}>
                        <Image src={p.image} alt="" width={64} height={64} className="stage rounded-md" /><span className="flex-1">{p.name}</span><span className="price">{pkr(p.price)}</span>
                      </button>
                    </li>
                  ))}
                </ul>
                {results.length > 0 && <Link href={`/shop?q=${encodeURIComponent(q.trim())}`} onClick={close} className="btn btn-ghost mt-4 w-full">See all {results.length} results</Link>}
              </div>
            </div>
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
