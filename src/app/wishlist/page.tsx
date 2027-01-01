import type { Metadata } from "next";
import { WishlistView } from "@/components/products/WishlistView";
export const metadata: Metadata = { title: "Wishlist", description: "Products you have saved for later.", robots: { index: false } };
export default function Page() { return <WishlistView />; }
