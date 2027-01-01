import { BadgeCheck, Headset, Truck, Wallet } from "lucide-react";
import { Reveal } from "@/components/animations/Reveal";
import { SplitHeading } from "@/components/animations/SplitHeading";
import { Counter } from "@/components/animations/Counter";
import { products } from "@/data/products";
import { categories } from "@/data/categories";

const blocks = [
  { icon: BadgeCheck, title: "Quality Products", text: "Clear names and descriptions, so what you order is what you expect. No imitation branding." },
  { icon: Wallet, title: "Affordable Prices", text: "Earbuds from Rs. 800 and cables from Rs. 399, shown up front in rupees." },
  { icon: Truck, title: "Nationwide Delivery", text: "We ship to cities and towns across Pakistan, with cash on delivery available." },
  { icon: Headset, title: "Customer Support", text: "Questions about fit or compatibility? Ask us before you order." },
];

export function WhyUs() {
  return (
    <section className="section" aria-labelledby="why">
      <div className="wrap">
        <div id="why"><SplitHeading text="Why choose us" /></div>
        <ul className="mt-12 grid border-t border-mist/20 sm:grid-cols-2 lg:grid-cols-4">
          {blocks.map(({ icon: Icon, title, text }, i) => (
            <li key={title} className="border-b border-mist/20 lg:border-b-0 lg:border-r lg:last:border-r-0">
              <Reveal delay={i * 0.08}>
                <div className="group py-8 sm:pr-8 lg:px-8 lg:first:pl-0">
                  <span className="grid h-12 w-12 place-items-center rounded-md bg-slate transition-all duration-300 group-hover:-translate-y-2 group-hover:bg-volt"><Icon size={24} strokeWidth={1.6} /></span>
                  <h3 className="mt-6 text-xl font-semibold">{title}</h3>
                  <p className="mt-2 leading-relaxed text-mist">{text}</p>
                </div>
              </Reveal>
            </li>
          ))}
        </ul>
        <dl className="mt-16 grid grid-cols-3 gap-4 font-display">
          {[[products.length, "products in the range"], [categories.length, "categories"], [4, "ways to pay"]].map(([n, label]) => (
            <div key={label} className="flex flex-col-reverse"><dt className="mt-2 font-sans text-sm text-mist">{label}</dt><dd className="text-5xl font-semibold lg:text-7xl"><Counter to={n as number} /></dd></div>
          ))}
        </dl>
      </div>
    </section>
  );
}
