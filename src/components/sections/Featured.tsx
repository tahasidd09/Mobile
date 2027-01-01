import Link from "next/link";
import { products } from "@/data/products";
import { ProductCard } from "@/components/products/ProductCard";
import { Reveal } from "@/components/animations/Reveal";
import { SplitHeading } from "@/components/animations/SplitHeading";

const featured = products.filter((p) => p.featured).slice(0, 8);

export function Featured() {
  return (
    <section id="featured" className="section scroll-mt-16 bg-slate/40">
      <div className="wrap">
        <div className="flex flex-wrap items-end justify-between gap-4">
          <SplitHeading text="Featured products" />
          <Link href="/shop" className="btn btn-ghost">View all {products.length} products</Link>
        </div>
        <ul className="mt-12 grid grid-cols-2 gap-x-4 gap-y-12 md:grid-cols-3 lg:grid-cols-4 lg:gap-x-6">
          {featured.map((p, i) => <li key={p.id}><Reveal delay={(i % 4) * 0.08} className="h-full"><ProductCard product={p} /></Reveal></li>)}
        </ul>
      </div>
    </section>
  );
}
