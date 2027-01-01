import type { Category } from "@/types";
export const categories: Category[] = [
  { id: "earbuds", name: "Wireless Earbuds", description: "Cable-free sound for calls, commutes and study.", image: "/images/earbuds-premium.webp" },
  { id: "covers", name: "Mobile Covers", description: "Matte, clear and shockproof protection.", image: "/images/case-matte.webp" },
  { id: "cables", name: "Charging Cables", description: "USB-C, braided and multi-tip leads.", image: "/images/cable-braided.webp" },
  { id: "accessories", name: "Accessories", description: "Fast chargers, power banks and stands.", image: "/images/charger-gan.webp" },
];
export const categoryName = (id: string) => categories.find((c) => c.id === id)?.name ?? id;
