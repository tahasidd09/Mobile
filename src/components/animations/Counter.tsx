"use client";
import { animate, useInView, useReducedMotion } from "framer-motion";
import { useEffect, useRef } from "react";

export function Counter({ to }: { to: number }) {
  const ref = useRef<HTMLSpanElement>(null);
  const seen = useInView(ref, { once: true });
  const reduced = useReducedMotion();
  useEffect(() => {
    if (!seen || reduced || !ref.current) return;
    const a = animate(0, to, { duration: 1.4, ease: "easeOut", onUpdate: (v) => { if (ref.current) ref.current.textContent = String(Math.round(v)); } });
    return () => a.stop();
  }, [seen, to, reduced]);
  return <span ref={ref}>{to}</span>;
}
