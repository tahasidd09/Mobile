import { SplitHeading } from "@/components/animations/SplitHeading";
import { NewsletterForm } from "./NewsletterForm";

export function Newsletter() {
  return (
    <section id="newsletter" className="section scroll-mt-16 bg-navy">
      <div className="wrap grid items-center gap-8 lg:grid-cols-2">
        <div><SplitHeading text="Stay Ahead of the Trend." /><p className="mt-4 text-lg text-mist">Get updates about new arrivals and exclusive offers.</p></div>
        <NewsletterForm />
      </div>
    </section>
  );
}
