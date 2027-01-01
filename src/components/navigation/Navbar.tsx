"use client";
import Link from "next/link";
import { usePathname, useSearchParams } from "next/navigation";
import { Suspense, useEffect, useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import { Heart, Menu, Search, ShoppingBag, X } from "lucide-react";
import { cartCount, useShop } from "@/store/shop";
import { navLinks } from "@/lib/nav";
import { useDialog } from "@/hooks/useDialog";
import { Logo } from "@/components/layout/Logo";

function Links({ mobile = false, onPick }: { mobile?: boolean; onPick?: () => void }) {
  const path = usePathname();
  const category = useSearchParams().get("category");
  const current = category && path === "/shop" ? `/shop?category=${category}` : path;
  return (
    <>
      {navLinks.map((l, i) =>
        mobile ? (
          <motion.li key={l.href} initial={{ opacity: 0, x: -24 }} animate={{ opacity: 1, x: 0 }} transition={{ delay: 0.05 * i + 0.1 }}>
            <Link href={l.href} onClick={onPick} aria-current={current === l.href ? "page" : undefined} className="block border-b border-mist/20 py-4 font-display text-3xl font-medium aria-[current=page]:text-mist">{l.label}</Link>
          </motion.li>
        ) : (
          <li key={l.href}><Link href={l.href} aria-current={current === l.href ? "page" : undefined} className="underline-link text-sm text-mist transition-colors hover:text-white aria-[current=page]:text-white">{l.label}</Link></li>
        ),
      )}
    </>
  );
}

export function Navbar() {
  const count = useShop((s) => cartCount(s.cart));
  const wishes = useShop((s) => s.wishlist.length);
  const [menu, setMenu] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const menuRef = useDialog<HTMLDivElement>(menu, () => setMenu(false));
  const path = usePathname();
  useEffect(() => setMenu(false), [path]);
  useEffect(() => {
    const on = () => setScrolled(window.scrollY > 16);
    on();
    window.addEventListener("scroll", on, { passive: true });
    return () => window.removeEventListener("scroll", on);
  }, []);
  return (
    <header className={`sticky top-0 z-50 border-b transition-colors duration-300 ${scrolled ? "border-mist/15 bg-ink/90 backdrop-blur-md" : "border-transparent bg-ink"}`}>
      <nav className="wrap flex h-16 items-center justify-between gap-4" aria-label="Main">
        <Logo />
        <ul className="hidden items-center gap-6 lg:flex xl:gap-8"><Suspense><Links /></Suspense></ul>
        <div className="flex items-center gap-1">
          <button type="button" className="icon-btn" onClick={() => useShop.getState().setSearchOpen(true)} aria-label="Search products"><Search size={20} /></button>
          <Link href="/wishlist" className="icon-btn relative" aria-label={`Wishlist, ${wishes} items`}><Heart size={20} />{wishes > 0 && <Badge n={wishes} />}</Link>
          <button type="button" className="icon-btn relative" onClick={() => useShop.getState().setCartOpen(true)} aria-label={`Shopping bag, ${count} items`}><ShoppingBag size={20} />{count > 0 && <Badge n={count} />}</button>
          <button type="button" className="icon-btn lg:hidden" onClick={() => setMenu(true)} aria-label="Open menu" aria-expanded={menu}><Menu size={22} /></button>
        </div>
      </nav>
      <AnimatePresence>
        {menu && (
          <motion.div ref={menuRef} role="dialog" aria-modal="true" aria-label="Menu" className="fixed inset-0 z-[60] h-dvh overflow-y-auto bg-navy lg:hidden"
            initial={{ clipPath: "inset(0 0 100% 0)" }} animate={{ clipPath: "inset(0 0 0% 0)" }} exit={{ clipPath: "inset(0 0 100% 0)" }} transition={{ duration: 0.45, ease: [0.7, 0, 0.2, 1] }}>
            <div className="wrap flex h-16 items-center justify-between"><Logo /><button type="button" data-autofocus className="icon-btn" onClick={() => setMenu(false)} aria-label="Close menu"><X size={22} /></button></div>
            <ul className="wrap pb-16 pt-4"><Suspense><Links mobile onPick={() => setMenu(false)} /></Suspense></ul>
          </motion.div>
        )}
      </AnimatePresence>
    </header>
  );
}

function Badge({ n }: { n: number }) {
  return <motion.span key={n} initial={{ scale: 1.6 }} animate={{ scale: 1 }} data-badge className="absolute -right-0.5 -top-0.5 grid h-5 min-w-5 place-items-center rounded-full bg-volt px-1 text-[11px] font-semibold">{n}</motion.span>;
}
