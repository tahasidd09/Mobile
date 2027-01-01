import { Hero } from "@/components/hero/Hero";
import { Categories } from "@/components/categories/Categories";
import { Featured } from "@/components/sections/Featured";
import { Showcase } from "@/components/sections/Showcase";
import { Collection } from "@/components/sections/Collection";
import { WhyUs } from "@/components/sections/WhyUs";
import { Experience } from "@/components/sections/Experience";
import { Reviews } from "@/components/sections/Reviews";
import { Newsletter } from "@/components/sections/Newsletter";

export default function Home() {
  return (
    <>
      <Hero />
      <Categories />
      <Featured />
      <Showcase />
      <Collection />
      <WhyUs />
      <Experience />
      <Reviews />
      <Newsletter />
    </>
  );
}
