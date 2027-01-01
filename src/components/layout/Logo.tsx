import Link from "next/link";
import { site } from "@/lib/config";

export function Logo() {
  return (
    <Link href="/" className="flex items-center gap-2 font-display text-xl font-bold tracking-tight" aria-label={`${site.name} home`}>
      <svg width="24" height="24" viewBox="0 0 24 24" aria-hidden><rect width="24" height="24" rx="4" fill="#0a21c0" /><path d="M13.5 3 6 13.5h5L10.5 21 18 10.5h-5z" fill="#fff" /></svg>
      {site.shortName}
    </Link>
  );
}
