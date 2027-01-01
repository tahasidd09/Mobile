export type CategoryId = "earbuds" | "covers" | "cables" | "accessories";
export type Product = { id: string; name: string; price: number; previousPrice?: number; category: CategoryId; image: string; description: string; features: string[]; featured?: boolean };
export type Category = { id: CategoryId; name: string; description: string; image: string };
export type CartLine = { id: string; qty: number };
export type PaymentMethod = "cod" | "bank" | "easypaisa" | "jazzcash";
export type Order = { reference: string; createdAt: string; customer: { name: string; phone: string; email: string; city: string; address: string }; payment: PaymentMethod; lines: { id: string; name: string; qty: number; price: number }[]; subtotal: number; delivery: number; total: number };
