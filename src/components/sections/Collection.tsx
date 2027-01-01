"use client";
import Image from "next/image";
import Link from "next/link";
import { useRef } from "react";
import { gsap, useGSAP } from "@/lib/gsap";
import { Magnetic } from "@/components/animations/Magnetic";
import { SplitHeading } from "@/components/animations/SplitHeading";

export function Collection() {
  const root = useRef<HTMLElement>(null);
  useGSAP(() => {
    gsap.matchMedia().add("(prefers-reduced-motion: no-preference)", () => {
      const scrub = { trigger: root.current, start: "top bottom", end: "bottom top", scrub: true };
      gsap.fromTo("[data-parallax]", { yPercent: 8, scale: 0.94 }, { yPercent: -8, scale: 1.04, ease: "none", scrollTrigger: scrub });
      gsap.fromTo("[data-marquee]", { xPercent: 0 }, { xPercent: -25, ease: "none", scrollTrigger: scrub });
      gsap.fromTo(root.current, { backgroundColor: "#141619" }, { backgroundColor: "#050A44", ease: "none", scrollTrigger: { trigger: root.current, start: "top 80%", end: "center center", scrub: true } });
    });
  }, { scope: root });
  return (
    <section ref={root} className="relative overflow-hidden bg-navy py-24 lg:py-32">
      <p data-marquee aria-hidden className="pointer-events-none absolute top-8 whitespace-nowrap font-display text-[20vw] font-bold leading-none text-white/[0.04]">Charge. Protect. Listen. Charge. Protect.</p>
      <div className="wrap relative grid items-center gap-8 lg:grid-cols-[5fr_7fr]">
        <div>
          <SplitHeading text="Small Upgrades. Big Difference." className="text-[clamp(2.75rem,6vw,5rem)] font-semibold leading-none" />
          <p className="mt-6 max-w-md text-lg text-mist">A cover that fits, a cable that lasts the commute, a battery for when the power goes.</p>
          <div className="mt-8"><Magnetic><Link href="/shop" className="btn btn-primary">Shop Collection</Link></Magnetic></div>
        </div>
        <div data-parallax className="relative aspect-[14/11]"><Image src="/images/collection.webp" alt="Phone case, power bank, charger and wireless earbuds arranged together" fill sizes="(max-width: 1024px) 100vw, 740px" className="object-contain" /></div>
      </div>
    </section>
  );
}
