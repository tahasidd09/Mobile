import type { Product } from "@/types";

/** Sample inventory. Edit names, prices (PKR) and images here; the whole site reads from this file. */
const p = (id: string, name: string, price: number, category: Product["category"], image: string, description: string, features: string[], previousPrice?: number, featured = false): Product =>
  ({ id, name, price, category, image: `/images/${image}.webp`, description, features, previousPrice, featured });

export const products: Product[] = [
  p("premium-wireless-earbuds", "Premium Wireless Earbuds", 1500, "earbuds", "earbuds-premium", "Stem-style wireless earbuds with a pocketable charging case. A generic design, not an Apple product.", ["Bluetooth pairing", "Charging case included", "Built-in microphone"], 1999, true),
  p("compact-bluetooth-earbuds", "Compact Bluetooth Earbuds", 1200, "earbuds", "earbuds-compact", "Short in-ear buds in a rounded graphite case.", ["Stem-free fit", "Charging case included", "Built-in microphone"], 1499, true),
  p("everyday-wireless-buds", "Everyday Wireless Buds", 999, "earbuds", "earbuds-everyday", "A simple grey pair for daily calls and music.", ["Bluetooth pairing", "Charging case included", "Silicone ear tips"], undefined, true),
  p("mini-bluetooth-earbuds", "Mini Bluetooth Earbuds", 800, "earbuds", "earbuds-mini", "Small electric-blue buds that disappear into a pocket.", ["Stem-free fit", "Charging case included", "Silicone ear tips"], 1100),
  p("matte-phone-case", "Premium Matte Phone Case", 699, "covers", "case-matte", "Soft-touch navy finish that resists fingerprints. Tell us your phone model at order confirmation.", ["Matte finish", "Raised camera edge", "Button covers"], undefined, true),
  p("transparent-case", "Transparent Protective Case", 499, "covers", "case-clear", "Clear cover that keeps your phone's colour visible.", ["Clear back", "Slim profile", "Raised screen lip"], 650, true),
  p("shockproof-cover", "Shockproof Phone Cover", 899, "covers", "case-shockproof", "Reinforced corners and a ribbed grip for everyday knocks.", ["Cushioned corners", "Ribbed grip", "Raised camera edge"], 1199, true),
  p("usbc-fast-cable", "USB-C Fast Charging Cable", 499, "cables", "cable-usbc", "USB-C to USB-C lead. Charging speed depends on your phone and adapter.", ["USB-C both ends", "1 metre", "Data transfer"], undefined, true),
  p("braided-cable", "Braided Charging Cable", 599, "cables", "cable-braided", "Woven outer layer that tangles less and handles bending.", ["Braided jacket", "1.2 metres", "Metal connector shells"], 799, true),
  p("universal-cable", "Universal Charging Cable", 399, "cables", "cable-universal", "One lead with multiple tips for mixed-device households.", ["3-in-1 tips", "1 metre", "Compact coil"]),
  p("gan-fast-charger", "20W Fast Charging Adapter", 1299, "accessories", "charger-gan", "Two-pin wall charger with USB-C and USB-A outputs.", ["20W USB-C output", "USB-A port", "Two-pin plug"], 1599, true),
  p("car-charger", "Dual Port Car Charger", 749, "accessories", "charger-car", "Charges two devices from the car socket.", ["Two USB ports", "Metal body", "Indicator ring"]),
  p("power-bank", "Slim 10,000mAh Power Bank", 2499, "accessories", "power-bank", "A slim backup battery for long days and load-shedding.", ["10,000mAh capacity", "USB-C in and out", "Charge level lights"], 2999),
  p("phone-stand", "Aluminium Phone Stand", 649, "accessories", "phone-stand", "Holds your phone upright for video calls and recipes.", ["Aluminium build", "Cable cut-out", "Fits most phones"]),
];

export const getProduct = (id: string) => products.find((x) => x.id === id);
export const countIn = (category: string) => products.filter((x) => x.category === category).length;
