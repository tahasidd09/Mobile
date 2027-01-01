import type { Metadata } from "next";
import { CartView } from "@/components/cart/CartView";
export const metadata: Metadata = { title: "Cart", description: "Review your items, change quantities and continue to checkout." };
export default function Page() { return <CartView />; }
