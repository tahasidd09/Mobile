import Link from "next/link";
import Image from "next/image";

export const metadata = { title: "Page not found" };

export default function NotFound() {
  return (
    <div className="wrap section grid items-center gap-8 md:grid-cols-2">
      <div>
        <h1 className="text-6xl font-semibold lg:text-8xl">Unplugged.</h1>
        <p className="mt-4 text-lg text-mist">Error 404: this page doesn’t exist or has moved.</p>
        <div className="mt-8 flex flex-wrap gap-4"><Link href="/" className="btn btn-primary">Go home</Link><Link href="/shop" className="btn btn-ghost">Browse the shop</Link></div>
      </div>
      <div className="relative aspect-square"><Image src="/images/cable-braided.webp" alt="A loose braided cable" fill sizes="(max-width: 768px) 100vw, 600px" className="object-contain" /></div>
    </div>
  );
}
