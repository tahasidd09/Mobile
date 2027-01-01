import type { Metadata } from "next";
import { Suspense } from "react";
import { ShopView } from "@/components/products/ShopView";
import Loading from "../loading";

export const metadata: Metadata = { title: "Shop", description: "Browse wireless earbuds, phone covers, charging cables and chargers with PKR prices. Filter by category and sort by price." };

export default function ShopPage() {
  return <Suspense fallback={<Loading />}><ShopView /></Suspense>;
}
