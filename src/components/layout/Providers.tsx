"use client";
import { useEffect } from "react";
import { MotionConfig } from "framer-motion";
import { useShop } from "@/store/shop";
import { CartDrawer } from "@/components/cart/CartDrawer";
import { QuickView } from "@/components/products/QuickView";
import { SearchOverlay } from "@/components/navigation/SearchOverlay";
import { Toaster } from "@/components/ui/Toaster";
import { Cursor } from "@/components/animations/Cursor";

export function Providers({ children }: { children: React.ReactNode }) {
  useEffect(() => {
    Promise.resolve(useShop.persist.rehydrate()).then(() => useShop.setState({ hydrated: true }));
    // keep tabs in sync
    const sync = (e: StorageEvent) => { if (e.key === "volt-shop") useShop.persist.rehydrate(); };
    window.addEventListener("storage", sync);
    return () => window.removeEventListener("storage", sync);
  }, []);
  return (
    <MotionConfig reducedMotion="user">
      {children}
      <CartDrawer />
      <QuickView />
      <SearchOverlay />
      <Toaster />
      <Cursor />
    </MotionConfig>
  );
}
