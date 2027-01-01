"use client";
import Image from "next/image";
import { useRef } from "react";
import { Plus } from "lucide-react";
import { gsap, useGSAP } from "@/lib/gsap";
import { products } from "@/data/products";
import { pkr } from "@/lib/format";
import { useShop } from "@/store/shop";

const items = products.filter((p) => p.category === "cables" || p.category === "accessories");

/** Pinned sideways scroll on desktop; native swipe on touch and with reduced motion. */
export function Showcase() {
  const root = useRef<HTMLElement>(null);
  const track = useRef<HTMLUListElement>(null);
  useGSAP(() => {
    gsap.matchMedia().add("(min-width: 1024px) and (min-height: 640px) and (prefers-reduced-motion: no-preference)", () => {
      const el = track.current!;
      const viewport = el.parentElement!;
      viewport.style.overflow = "hidden";
      const distance = () => Math.max(0, el.scrollWidth - viewport.clientWidth);
      const tween = gsap.to(el, { x: () => -distance(), ease: "none", scrollTrigger: { trigger: root.current, start: "top 64px", end: () => `+=${distance()}`, pin: true, scrub: 0.6, invalidateOnRefresh: true, anticipatePin: 1 } });
      // keyboard users: bring a focused card into view by scrolling the pinned section
      const focus = (e: FocusEvent) => {
        const card = (e.target as HTMLElement).closest("li");
        const st = tween.scrollTrigger!;
        if (card && distance()) window.scrollTo({ top: st.start + Math.min(1, Math.max(0, card.offsetLeft - 64) / distance()) * (st.end - st.start) });
      };
      el.addEventListener("focusin", focus);
      return () => { el.removeEventListener("focusin", focus); viewport.style.overflow = ""; };
    });
  }, { scope: root });

  return (
    <section ref={root} className="overflow-hidden bg-navy py-16 lg:flex lg:h-[calc(100vh-64px)] lg:min-h-[576px] lg:flex-col lg:justify-center lg:py-8" aria-labelledby="showcase-title">
      <div className="wrap flex flex-wrap items-end justify-between gap-4">
        <h2 id="showcase-title" className="h-section">Power, all day.</h2>
        <p className="max-w-sm text-mist">Cables, chargers and the extras that keep your phone going.</p>
      </div>
      <div className="mt-8 snap-x snap-mandatory overflow-x-auto pb-4">
        <ul ref={track} className="flex w-max gap-4 px-4 md:px-8 lg:gap-6 xl:px-[max(32px,calc((100vw-1312px)/2+32px))]">
          {items.map((p) => (
            <li key={p.id} className="w-64 shrink-0 snap-center lg:w-96">
              <button type="button" onClick={() => useShop.getState().setQuickView(p.id)} className="group relative block aspect-square w-full cursor-pointer overflow-hidden rounded-md bg-ink/50 lg:aspect-auto lg:h-[min(384px,46vh)]" aria-label={`Quick view ${p.name}`}>
                <Image src={p.image} alt={`${p.name}, product render`} fill sizes="384px" className="object-contain p-4 transition-transform duration-700 group-hover:scale-110" />
              </button>
              <div className="mt-4 flex items-start justify-between gap-4">
                <div><h3 className="font-medium !tracking-normal lg:text-lg">{p.name}</h3><p className="price mt-1">{pkr(p.price)}</p></div>
                <button type="button" className="icon-btn shrink-0 bg-volt hover:!bg-white hover:text-navy" onClick={() => useShop.getState().add(p.id)} aria-label={`Add ${p.name} to cart`}><Plus size={20} /></button>
              </div>
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}
