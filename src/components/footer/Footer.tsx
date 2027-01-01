import Link from "next/link";
import { Mail, MapPin, Phone } from "lucide-react";
import { site } from "@/lib/config";
import { categories } from "@/data/categories";
import { navLinks } from "@/lib/nav";
import { Logo } from "@/components/layout/Logo";

const icons = {
  instagram: <><rect x="3" y="3" width="18" height="18" rx="5" /><circle cx="12" cy="12" r="4" /><circle cx="17.2" cy="6.8" r=".6" fill="currentColor" /></>,
  facebook: <path d="M14 21v-8h3l.5-3.5H14V7.6c0-1 .4-1.8 1.9-1.8H18V2.8c-.5-.1-1.5-.2-2.6-.2-2.7 0-4.4 1.6-4.4 4.5v2.4H8V13h3v8" />,
  tiktok: <path d="M14 3v11.5a3.8 3.8 0 1 1-3.2-3.8M14 3c.4 3 2.4 4.8 5 5" />,
};

export function Footer() {
  return (
    <footer className="border-t border-mist/15 bg-ink">
      <div className="wrap grid gap-12 py-16 sm:grid-cols-2 lg:grid-cols-[2fr_1fr_1fr_1.5fr]">
        <div>
          <Logo />
          <p className="mt-4 max-w-xs text-sm leading-relaxed text-mist">Earbuds, covers, cables and chargers for everyday phone life, priced in rupees.</p>
          <ul className="mt-6 flex gap-2">
            {(Object.keys(icons) as (keyof typeof icons)[]).map((k) => (
              <li key={k}><a href={site.social[k]} target="_blank" rel="noreferrer" className="icon-btn border border-mist/25" aria-label={`${k} (opens in a new tab)`}><svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" aria-hidden>{icons[k]}</svg></a></li>
            ))}
          </ul>
        </div>
        <nav aria-label="Footer"><h2 className="label">Navigate</h2><ul className="mt-4 grid gap-3 text-sm">
          {navLinks.filter((l) => !l.href.includes("?")).map((l) => <li key={l.href}><Link className="underline-link" href={l.href}>{l.label}</Link></li>)}
          <li><Link className="underline-link" href="/wishlist">Wishlist</Link></li>
          <li><Link className="underline-link" href="/#newsletter">Newsletter</Link></li>
        </ul></nav>
        <div><h2 className="label">Categories</h2><ul className="mt-4 grid gap-3 text-sm">{categories.map((c) => <li key={c.id}><Link className="underline-link" href={`/shop?category=${c.id}`}>{c.name}</Link></li>)}</ul></div>
        <div><h2 className="label">Contact (placeholders)</h2><ul className="mt-4 grid gap-3 text-sm">
          <li className="flex gap-3"><Mail size={18} className="text-mist" /><a href={`mailto:${site.contact.email}`}>{site.contact.email}</a></li>
          <li className="flex gap-3"><Phone size={18} className="text-mist" />{site.contact.phone}</li>
          <li className="flex gap-3"><MapPin size={18} className="shrink-0 text-mist" />{site.contact.address}</li>
        </ul></div>
      </div>
      <div className="wrap flex flex-wrap justify-between gap-2 border-t border-mist/15 py-6 text-xs text-mist">
        <p>© {new Date().getFullYear()} {site.name}. All rights reserved.</p>
        <p>Demo storefront. No real payments or orders.</p>
      </div>
    </footer>
  );
}
