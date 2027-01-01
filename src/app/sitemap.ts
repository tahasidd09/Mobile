import type { MetadataRoute } from "next";
import { site } from "@/lib/config";
export default function sitemap(): MetadataRoute.Sitemap {
  return ["", "/shop", "/about", "/contact"].map((p) => ({ url: `${site.url}${p}` }));
}
