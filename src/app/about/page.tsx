import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { Reveal } from "@/components/animations/Reveal";
import { SplitHeading } from "@/components/animations/SplitHeading";
import { site } from "@/lib/config";

export const metadata: Metadata = { title: "About", description: `What ${site.name} sells and how we describe it: honest names, clear PKR prices and everyday accessories.` };

const principles = [
  ["Honest names", "Our earbuds are generic wireless earbuds. We don’t sell them as Apple AirPods or any other brand."],
  ["Prices in the open", "Every product shows its rupee price, and delivery is listed before you confirm."],
  ["Everyday first", "We pick things you use daily: something to listen with, protect with and charge with."],
];

export default function About() {
  return (
    <>
      <section className="section bg-navy">
        <div className="wrap grid items-center gap-8 lg:grid-cols-2">
          <div><SplitHeading as="h1" immediate text="Made for the phone you carry everywhere." className="text-[clamp(2.5rem,5.5vw,4.5rem)] font-semibold leading-[1.02]" />
            <p className="mt-6 max-w-lg text-lg text-mist">{site.name} is a Pakistan-focused shop for mobile accessories. We keep the range small and the information clear.</p></div>
          <div className="relative aspect-[14/11]"><Image src="/images/experience.webp" alt="Earbuds, phone case and cable" fill priority sizes="(max-width: 1024px) 100vw, 640px" className="object-contain" /></div>
        </div>
      </section>
      <section className="section">
        <div className="wrap">
          {principles.map(([title, text]) => <Reveal key={title}><div className="grid gap-4 border-t border-mist/20 py-8 md:grid-cols-2"><h2 className="text-3xl font-semibold">{title}</h2><p className="text-lg leading-relaxed text-mist">{text}</p></div></Reveal>)}
          <Link href="/shop" className="btn btn-primary mt-8">Shop the range</Link>
        </div>
      </section>
    </>
  );
}
