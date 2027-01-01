"use client";
import { useRef } from "react";
import { gsap, useGSAP, ScrollTrigger } from "@/lib/gsap";

/** Heading whose words rise into place when scrolled into view. */
export function SplitHeading({ text, as: Tag = "h2", className = "h-section", immediate = false }: { text: string; as?: "h1" | "h2"; className?: string; immediate?: boolean }) {
  const ref = useRef<HTMLHeadingElement>(null);
  useGSAP(() => {
    gsap.matchMedia().add("(prefers-reduced-motion: no-preference)", () => {
      gsap.from(ref.current!.querySelectorAll("[data-word]"), {
        yPercent: 110, duration: 0.9, ease: "power4.out", stagger: 0.08, delay: immediate ? 0.15 : 0,
        scrollTrigger: immediate ? undefined : { trigger: ref.current, start: "top 88%", once: true },
      });
    });
    ScrollTrigger.refresh();
  }, { scope: ref });
  return (
    <Tag ref={ref} className={className} aria-label={text}>
      {text.split(" ").map((w, i) => (
        <span key={i} aria-hidden className="inline-block overflow-hidden pb-[0.12em] -mb-[0.12em] align-top">
          <span data-word className="inline-block">{w}</span>&nbsp;
        </span>
      ))}
    </Tag>
  );
}
