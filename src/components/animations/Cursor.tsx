"use client";
import { useEffect, useRef } from "react";

/** Desktop-only ring that follows the pointer and grows over interactive elements. */
export function Cursor() {
  const ref = useRef<HTMLDivElement>(null);
  useEffect(() => {
    if (!matchMedia("(pointer: fine) and (min-width: 1024px) and (prefers-reduced-motion: no-preference)").matches) return;
    const el = ref.current!;
    let x = 0, y = 0, cx = 0, cy = 0, raf = 0;
    const tick = () => {
      cx += (x - cx) * 0.22; cy += (y - cy) * 0.22;
      el.style.transform = `translate3d(${cx}px, ${cy}px, 0)`;
      raf = Math.abs(x - cx) + Math.abs(y - cy) > 0.2 ? requestAnimationFrame(tick) : 0;
    };
    const move = (e: PointerEvent) => {
      x = e.clientX; y = e.clientY; el.style.opacity = "1";
      el.dataset.active = String(!!(e.target as Element).closest?.("a,button,input,select,textarea,label"));
      if (!raf) raf = requestAnimationFrame(tick);
    };
    const leave = () => (el.style.opacity = "0");
    window.addEventListener("pointermove", move);
    document.documentElement.addEventListener("pointerleave", leave);
    return () => { cancelAnimationFrame(raf); window.removeEventListener("pointermove", move); document.documentElement.removeEventListener("pointerleave", leave); };
  }, []);
  return <div ref={ref} className="cursor-ring hidden lg:block" aria-hidden />;
}
