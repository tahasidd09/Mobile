import { products } from "@/data/products";
import { categoryName } from "@/data/categories";

export function searchProducts(query: string, list = products) {
  const words = query.toLowerCase().split(/\s+/).filter(Boolean);
  return list.filter((p) => {
    const hay = `${p.name} ${categoryName(p.category)} ${p.description} ${p.features.join(" ")}`.toLowerCase();
    return words.every((w) => hay.includes(w));
  });
}
