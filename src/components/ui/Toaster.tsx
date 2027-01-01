"use client";
import { AnimatePresence, motion } from "framer-motion";
import { Check } from "lucide-react";
import { useShop } from "@/store/shop";

export function Toaster() {
  const toasts = useShop((s) => s.toasts);
  return (
    <div className="pointer-events-none fixed inset-x-4 bottom-4 z-[90] flex flex-col items-center gap-2 sm:left-auto sm:items-end" role="status" aria-live="polite">
      <AnimatePresence>
        {toasts.map((t) => (
          <motion.div key={t.id} layout initial={{ opacity: 0, y: 24 }} animate={{ opacity: 1, y: 0 }} exit={{ opacity: 0, x: 32 }} className="flex items-center gap-3 rounded-md bg-white px-4 py-3 text-sm font-medium text-ink shadow-xl">
            <span className="grid h-6 w-6 place-items-center rounded-full bg-volt text-white"><Check size={14} /></span>{t.text}
          </motion.div>
        ))}
      </AnimatePresence>
    </div>
  );
}
