import type { Metadata } from "next";
import { CheckoutView } from "@/components/checkout/CheckoutView";
export const metadata: Metadata = { title: "Checkout", description: "Enter delivery details and choose Cash on Delivery, Bank Transfer, Easypaisa or JazzCash.", robots: { index: false } };
export default function Page() { return <CheckoutView />; }
