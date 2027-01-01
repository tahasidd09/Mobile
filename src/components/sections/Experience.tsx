"use client";
import Image from "next/image";
import Link from "next/link";
import { useRef } from "react";
import { Moon, Sun } from "lucide-react";
import { gsap, useGSAP } from "@/lib/gsap";

/**
 * Night to morning. Two complete copies of the layout are stacked; scrolling opens a
 * circular "sunrise" in the daylight copy, so text stays readable at every point.
 */
function Layout({ day }: { day: boolean }) {
  const muted = day ? "text-slate" : "text-mist";
  const Icon = day ? Sun : Moon;
  return (
    <div className={`flex h-full items-center py-16 ${day ? "bg-day text-ink" : "bg-ink text-white"}`}>
      <div className="wrap grid items-center gap-8 lg:grid-cols-12">
        <div className="lg:col-span-5">
          <Icon aria-hidden size={32} strokeWidth={1.4} className={day ? "text-volt" : "text-mist"} />
          <h2 className="mt-6 text-[clamp(2.5rem,5.5vw,4.75rem)] font-semibold leading-[1.02]">Technology Meets Everyday Style.</h2>
          <p className={`mt-6 max-w-md text-lg leading-relaxed ${muted}`}>{day ? "Morning: unplug, clip in your buds and head out. Your things should look good in daylight too." : "Night: everything on charge, ready on the desk. Quiet pieces in navy, graphite and white."}</p>
          <Link href="/about" tabIndex={day ? 0 : -1} className={`btn mt-8 ${day ? "btn-primary hover:!bg-navy hover:!text-white" : "btn-ghost"}`}>Our approach</Link>
        </div>
        <div className="relative mx-auto aspect-[14/11] w-full max-w-lg lg:col-span-7 lg:max-w-none">
          <div data-drift className="absolute inset-0"><Image src="/images/experience.webp" alt={day ? "Earbuds, clear phone case and braided cable" : ""} fill sizes="(max-width: 1024px) 100vw, 740px" className="object-contain" /></div>
        </div>
      </div>
    </div>
  );
}

export function Experience() {
  const root = useRef<HTMLElement>(null);
  useGSAP(() => {
    gsap.matchMedia().add("(min-height: 640px) and (prefers-reduced-motion: no-preference)", () => {
      const tl = gsap.timeline({ scrollTrigger: { trigger: root.current, start: "top 64px", end: "+=120%", pin: "[data-pin]", scrub: 0.5, anticipatePin: 1 } });
      tl.fromTo("[data-day]", { clipPath: "circle(0% at 50% 100%)" }, { clipPath: "circle(150% at 50% 100%)", ease: "none", duration: 1 }, 0.15)
        .fromTo("[data-drift]", { y: 32, scale: 0.94 }, { y: -16, scale: 1.03, ease: "none", duration: 1.15 }, 0)
        .to({}, { duration: 0.2 });
    });
  }, { scope: root });
  return (
    <section ref={root} className="relative">
      {/* without motion (or on very short screens) only the daylight version is shown */}
      <div data-pin className="grid min-h-[calc(100svh-64px)] overflow-hidden">
        <div aria-hidden className="col-start-1 row-start-1" inert><Layout day={false} /></div>
        <div data-day className="z-10 col-start-1 row-start-1"><Layout day /></div>
      </div>
    </section>
  );
}
