import { Star } from "lucide-react";
import { Reveal } from "@/components/animations/Reveal";

const reviews = [
  { name: "Ayesha K.", city: "Lahore", product: "Premium Matte Phone Case", rating: 5, text: "The navy looks exactly like the picture and it doesn't collect fingerprints." },
  { name: "Hamza R.", city: "Karachi", product: "Braided Charging Cable", rating: 5, text: "Survives being stuffed in my bag every day. The extra length helps." },
  { name: "Sana M.", city: "Islamabad", product: "Everyday Wireless Buds", rating: 4, text: "Good for calls and lectures. Pairing took a few seconds." },
  { name: "Bilal A.", city: "Faisalabad", product: "Slim Power Bank", rating: 4, text: "Got me through an evening without electricity. A bit heavy, but worth it." },
];

export function Reviews() {
  return (
    <section className="section bg-day text-ink" aria-labelledby="reviews-title">
      <div className="wrap">
        <h2 id="reviews-title" className="h-section">What buyers might say</h2>
        <p className="mt-4 max-w-xl text-slate"><strong>Demo content.</strong> These are sample testimonials written to show the layout, not reviews from real customers. Replace them with verified reviews before launch.</p>
        <ul className="mt-12 grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
          {reviews.map((r, i) => (
            <li key={r.name}><Reveal delay={i * 0.08} className="h-full">
              <figure className="flex h-full flex-col rounded-md bg-white p-6">
                <div className="flex items-center justify-between">
                  <span className="flex gap-0.5" role="img" aria-label={`${r.rating} out of 5 stars`}>{[1, 2, 3, 4, 5].map((s) => <Star key={s} size={16} className={s <= r.rating ? "fill-volt text-volt" : "text-mist"} />)}</span>
                  <span className="rounded-sm border border-slate/30 px-2 py-1 text-[11px] font-semibold">Sample</span>
                </div>
                <blockquote className="mt-4 flex-1 text-lg leading-relaxed">{r.text}</blockquote>
                <figcaption className="mt-6 text-sm text-slate"><strong className="text-ink">{r.name}</strong>, {r.city}<br />{r.product}</figcaption>
              </figure>
            </Reveal></li>
          ))}
        </ul>
      </div>
    </section>
  );
}
