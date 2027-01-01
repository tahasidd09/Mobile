import type { Metadata } from "next";
import { Clock, Mail, MapPin, Phone } from "lucide-react";
import { ContactForm } from "@/components/sections/ContactForm";
import { site } from "@/lib/config";

export const metadata: Metadata = { title: "Contact", description: `Get in touch with ${site.name} about compatibility, delivery or an order.` };

export default function Contact() {
  const rows = [[Mail, site.contact.email], [Phone, site.contact.phone], [MapPin, site.contact.address], [Clock, site.contact.hours]] as const;
  return (
    <div className="wrap section grid gap-12 lg:grid-cols-2">
      <div>
        <h1 className="h-section">Talk to us</h1>
        <p className="mt-4 max-w-md text-lg text-mist">Ask whether a cover fits your phone or which charger you need.</p>
        <ul className="mt-8 grid gap-4">{rows.map(([Icon, text]) => <li key={text} className="flex items-center gap-4"><span className="grid h-12 w-12 shrink-0 place-items-center rounded-md bg-slate"><Icon size={20} /></span>{text}</li>)}</ul>
        <p className="mt-4 text-sm text-mist">These contact details are placeholders.</p>
      </div>
      <ContactForm />
    </div>
  );
}
