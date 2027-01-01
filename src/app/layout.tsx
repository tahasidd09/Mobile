import type { Metadata, Viewport } from "next";
import "@fontsource-variable/inter";
import "@fontsource-variable/space-grotesk";
import "./globals.css";
import { site } from "@/lib/config";
import { Navbar } from "@/components/navigation/Navbar";
import { Footer } from "@/components/footer/Footer";
import { Providers } from "@/components/layout/Providers";

const title = `${site.name} | Mobile Accessories in Pakistan`;

export const metadata: Metadata = {
  metadataBase: new URL(site.url),
  title: { default: title, template: `%s | ${site.name}` },
  description: site.description,
  openGraph: { title, description: site.description, siteName: site.name, type: "website", locale: "en_PK", images: [{ url: "/images/collection.webp", width: 1400, height: 1100, alt: "Mobile accessories" }] },
  twitter: { card: "summary_large_image" },
};
export const viewport: Viewport = { themeColor: "#141619" };

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en" data-scroll-behavior="smooth">
      <body>
        <a href="#main" className="btn btn-primary sr-only focus:not-sr-only focus:!fixed focus:left-2 focus:top-2 focus:z-[110] focus:!px-6">Skip to content</a>
        <Providers>
          <p className="flex h-8 items-center justify-center bg-volt px-4 text-center text-[11px] font-medium sm:text-xs">{site.announcement}</p>
          <Navbar />
          <main id="main">{children}</main>
          <Footer />
        </Providers>
      </body>
    </html>
  );
}
