import type { Order } from "@/types";

/**
 * Backend integration point. This demo does NOT send the order anywhere or take payment.
 * To go live, replace the body with a POST to your API (and start the payment gateway
 * redirect for online methods). Always recalculate prices on the server.
 */
export async function submitOrder(draft: Omit<Order, "reference" | "createdAt">): Promise<Order> {
  await new Promise((r) => setTimeout(r, 900));
  return { ...draft, reference: `DEMO-${Date.now().toString(36).toUpperCase()}`, createdAt: new Date().toISOString() };
}
