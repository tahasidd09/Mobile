import Image from "next/image";
import Link from "next/link";
import { ArrowRight } from "lucide-react";
import { categories } from "@/data/categories";
import { Reveal } from "@/components/animations/Reveal";
import { SplitHeading } from "@/components/animations/SplitHeading";

const spans = ["lg:col-span-7", "lg:col-span-5", "lg:col-span-5", "lg:col-span-7"];

export function Categories() {
  return (
    <section id="categories" className="section scroll-mt-16">
      <div className="wrap">
        <SplitHeading text="Shop by category" />
        <ul className="mt-12 grid gap-4 sm:grid-cols-2 lg:grid-cols-12">
          {categories.map((c, i) => (
            <li key={c.id} className={spans[i]}>
              <Reveal delay={(i % 2) * 0.1} className="h-full">
                <Link href={`/shop?category=${c.id}`} className="stage group relative flex h-full min-h-96 flex-col justify-end overflow-hidden rounded-md p-6 lg:min-h-[448px] lg:p-8">
                  <Image src={c.image} alt={`${c.name} product render`} fill sizes="(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 750px" className="object-contain pb-32 pt-4 transition-transform duration-700 ease-out group-hover:-translate-y-2 group-hover:scale-110" />
                  <div className="relative">
                    <h3 className="text-2xl font-semibold lg:text-3xl">{c.name}</h3>
                    <p className="mt-2 text-mist">{c.description}</p>
                    <span className="mt-4 inline-flex items-center gap-2 text-sm font-semibold">Explore <ArrowRight size={16} className="transition-transform group-hover:translate-x-2" /></span>
                  </div>
                </Link>
              </Reveal>
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}
