"use client";
import dynamic from "next/dynamic";
import Image from "next/image";
import Link from "next/link";
import { Component, useEffect, useRef, useState, type ReactNode } from "react";
import { gsap, useGSAP } from "@/lib/gsap";
import { Magnetic } from "@/components/animations/Magnetic";
import { SplitHeading } from "@/components/animations/SplitHeading";

const Scene = dynamic(() => import("./Scene"), { ssr: false });

class Boundary extends Component<{ children: ReactNode; onError: () => void }, { failed: boolean }> {
  state = { failed: false };
  static getDerivedStateFromError() { return { failed: true }; }
  componentDidCatch() { this.props.onError(); }
  render() { return this.state.failed ? null : this.props.children; }
}

const hasWebGL = () => { try { const c = document.createElement("canvas"); return !!(c.getContext("webgl2") || c.getContext("webgl")); } catch { return false; } };

export function Hero() {
  const root = useRef<HTMLElement>(null);
  const [mode, setMode] = useState<{ lite: boolean; still: boolean } | null>(null);
  const [ready, setReady] = useState(false);
  const [active, setActive] = useState(true);

  useEffect(() => {
    if (hasWebGL()) setMode({ lite: matchMedia("(max-width: 767px)").matches, still: matchMedia("(prefers-reduced-motion: reduce)").matches });
    const io = new IntersectionObserver(([e]) => setActive(e.isIntersecting));
    io.observe(root.current!);
    return () => io.disconnect();
  }, []);

  useGSAP(() => {
    gsap.matchMedia().add("(prefers-reduced-motion: no-preference)", () => {
      gsap.from("[data-hero]", { opacity: 0, y: 24, duration: 0.9, stagger: 0.12, delay: 0.5, ease: "power3.out" });
      gsap.to("[data-hero-copy]", { yPercent: -16, opacity: 0.15, ease: "none", scrollTrigger: { trigger: root.current, start: "top top", end: "bottom top", scrub: true } });
    });
  }, { scope: root });

  return (
    <section ref={root} className="relative flex min-h-[calc(100svh-96px)] flex-col overflow-hidden lg:min-h-[max(640px,calc(100svh-96px))]" aria-label="Introduction">
      <div aria-hidden className="absolute inset-0 bg-[radial-gradient(60%_60%_at_70%_55%,#050a44_0%,transparent_100%)]" />
      <div className="relative h-[34svh] min-h-64 lg:absolute lg:inset-y-0 lg:right-0 lg:h-auto lg:w-[58%]">
        {/* still render: shown while 3D loads, and kept if WebGL is unavailable */}
        <Image src="/images/earbuds-premium.webp" alt="Wireless earbuds floating above their charging case" fill priority sizes="(max-width: 1024px) 100vw, 58vw" className={`object-contain transition-opacity duration-700 ${ready ? "opacity-0" : "opacity-100"}`} />
        {mode && <div className={`absolute inset-0 transition-opacity duration-1000 ${ready ? "opacity-100" : "opacity-0"}`}><Boundary onError={() => setReady(false)}><Scene {...mode} active={active} onReady={() => setReady(true)} /></Boundary></div>}
      </div>
      <div data-hero-copy className="wrap pointer-events-none relative flex flex-1 flex-col justify-center pb-24 pt-4 lg:py-24">
        <div className="max-w-xl">
          <p data-hero className="label">Premium Mobile Accessories</p>
          <SplitHeading as="h1" immediate text="Upgrade Your Everyday." className="mt-4 text-[clamp(3.25rem,8.5vw,7rem)] font-semibold leading-[0.95]" />
          <p data-hero className="mt-6 max-w-md text-lg leading-relaxed text-mist">Discover premium mobile accessories designed to complement your lifestyle.</p>
          <div data-hero className="pointer-events-auto mt-8 flex flex-wrap gap-4">
            <Magnetic><Link href="/shop" className="btn btn-primary">Explore Collection</Link></Magnetic>
            <Magnetic><a href="#featured" className="btn btn-ghost">Discover Products</a></Magnetic>
          </div>
        </div>
      </div>
      <a href="#categories" className="absolute bottom-4 left-1/2 flex -translate-x-1/2 flex-col items-center gap-2 text-xs text-mist" aria-label="Scroll to categories">
        Scroll
        <span className="relative block h-12 w-px overflow-hidden bg-mist/30"><span className="absolute inset-x-0 top-0 h-4 animate-[drop_1.8s_ease-in-out_infinite] bg-white" /></span>
      </a>
    </section>
  );
}
