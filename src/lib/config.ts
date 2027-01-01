/** Change the brand here. Name, contact details, delivery fee and links update across the site. */
export const site = {
  name: "VOLT ACCESSORIES",
  shortName: "VOLT",
  url: process.env.NEXT_PUBLIC_SITE_URL ?? "http://localhost:3000",
  description: "Wireless earbuds, phone covers, charging cables and mobile accessories with prices in PKR and delivery across Pakistan.",
  announcement: "Premium Accessories | Nationwide Delivery Across Pakistan",
  /** Sample flat delivery fee in PKR. Replace with your real rate. */
  deliveryFee: 200,
  contact: { email: "hello@example.com", phone: "+92 300 0000000", address: "Your shop address, City, Pakistan", hours: "Mon to Sat, 10am to 7pm" },
  social: { instagram: "https://www.instagram.com/", facebook: "https://www.facebook.com/", tiktok: "https://www.tiktok.com/" },
} as const;
