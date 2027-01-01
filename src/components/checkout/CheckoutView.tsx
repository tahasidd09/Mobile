"use client";
import Image from "next/image";
import Link from "next/link";
import { useState } from "react";
import { motion } from "framer-motion";
import { Banknote, Check, Landmark, Smartphone } from "lucide-react";
import { cartSubtotal, useShop } from "@/store/shop";
import { getProduct } from "@/data/products";
import { isEmail, isPkPhone, pkr } from "@/lib/format";
import { submitOrder } from "@/lib/orders";
import { site } from "@/lib/config";
import type { Order, PaymentMethod } from "@/types";

const methods: { id: PaymentMethod; name: string; note: string; icon: typeof Banknote }[] = [
  { id: "cod", name: "Cash on Delivery", note: "Pay the rider when your parcel arrives.", icon: Banknote },
  { id: "bank", name: "Bank Transfer", note: "Account details would be shared after the order is confirmed.", icon: Landmark },
  { id: "easypaisa", name: "Easypaisa", note: "Payment instructions would be sent after confirmation.", icon: Smartphone },
  { id: "jazzcash", name: "JazzCash", note: "Payment instructions would be sent after confirmation.", icon: Smartphone },
];

const fields = [
  { name: "name", label: "Full name", type: "text", auto: "name", check: (v: string) => (v.trim().length >= 3 ? "" : "Enter your full name.") },
  { name: "phone", label: "Phone number", type: "tel", auto: "tel", hint: "03XX XXXXXXX", check: (v: string) => (isPkPhone(v) ? "" : "Enter a Pakistani mobile number, like 0300 1234567.") },
  { name: "email", label: "Email", type: "email", auto: "email", check: (v: string) => (isEmail(v) ? "" : "Enter a complete email, like name@example.com.") },
  { name: "city", label: "City", type: "text", auto: "address-level2", check: (v: string) => (v.trim().length >= 2 ? "" : "Enter your city.") },
  { name: "address", label: "Complete delivery address", type: "textarea", auto: "street-address", hint: "House, street, area and a nearby landmark", check: (v: string) => (v.trim().length >= 10 ? "" : "Add house, street and area so the rider can find you.") },
] as const;

type Values = Record<(typeof fields)[number]["name"], string>;

export function CheckoutView() {
  const cart = useShop((s) => s.cart);
  const hydrated = useShop((s) => s.hydrated);
  const [values, setValues] = useState<Values>({ name: "", phone: "", email: "", city: "", address: "" });
  const [errors, setErrors] = useState<Partial<Values>>({});
  const [payment, setPayment] = useState<PaymentMethod>("cod");
  const [busy, setBusy] = useState(false);
  const [failed, setFailed] = useState(false);
  const [order, setOrder] = useState<Order | null>(null);
  const subtotal = cartSubtotal(cart);
  const total = subtotal + site.deliveryFee;

  const submit = async (e: React.FormEvent) => {
    e.preventDefault();
    const found: Partial<Values> = {};
    fields.forEach((f) => { const m = f.check(values[f.name]); if (m) found[f.name] = m; });
    setErrors(found);
    const first = Object.keys(found)[0];
    if (first) return document.getElementById(`f-${first}`)?.focus();
    setBusy(true); setFailed(false);
    try {
      const done = await submitOrder({ customer: values, payment, subtotal, delivery: site.deliveryFee, total, lines: cart.map((l) => ({ ...l, name: getProduct(l.id)!.name, price: getProduct(l.id)!.price })) });
      setOrder(done);
      useShop.getState().clear();
      window.scrollTo({ top: 0 });
    } catch { setFailed(true); } finally { setBusy(false); }
  };

  if (order)
    return (
      <div className="wrap section !max-w-3xl">
        <motion.span initial={{ scale: 0 }} animate={{ scale: 1 }} transition={{ type: "spring", damping: 12 }} className="grid h-16 w-16 place-items-center rounded-full bg-volt"><Check size={32} /></motion.span>
        <h1 className="h-section mt-6">Demo order confirmed</h1>
        <p className="mt-4 rounded-md border border-mist/40 p-4"><strong>Nothing was sent or charged.</strong> This storefront has no backend yet, so no order exists and no parcel will be shipped.</p>
        <dl className="mt-8 grid gap-4 rounded-md bg-slate p-6 sm:grid-cols-2">
          <div><dt className="label">Reference</dt><dd className="mt-1">{order.reference}</dd></div>
          <div><dt className="label">Payment</dt><dd className="mt-1">{methods.find((m) => m.id === order.payment)!.name}</dd></div>
          <div><dt className="label">Deliver to</dt><dd className="mt-1">{order.customer.name}<br />{order.customer.address}, {order.customer.city}</dd></div>
          <div><dt className="label">Contact</dt><dd className="mt-1 break-all">{order.customer.phone}<br />{order.customer.email}</dd></div>
        </dl>
        <ul className="mt-6">{order.lines.map((l) => <li key={l.id} className="flex justify-between gap-4 border-b border-mist/20 py-3"><span>{l.qty} × {l.name}</span><span className="price">{pkr(l.price * l.qty)}</span></li>)}</ul>
        <p className="mt-4 flex justify-between text-xl"><span>Total incl. delivery</span><span className="price">{pkr(order.total)}</span></p>
        <Link href="/shop" className="btn btn-primary mt-8">Continue shopping</Link>
      </div>
    );

  if (!hydrated) return <p className="wrap section flex items-center gap-3 text-mist"><span className="spinner" /> Loading checkout</p>;
  if (!cart.length) return <div className="wrap section text-center"><h1 className="h-section">Nothing to check out</h1><p className="mt-4 text-mist">Add a product to your cart first.</p><Link href="/shop" className="btn btn-primary mt-8">Browse the shop</Link></div>;

  return (
    <div className="wrap section !pt-12">
      <h1 className="h-section">Checkout</h1>
      <p className="mt-4 text-mist">Demo checkout: no payment is taken and no order is sent.</p>
      <form onSubmit={submit} noValidate className="mt-8 grid gap-8 lg:grid-cols-[3fr_2fr]">
        <div className="grid gap-12">
          <fieldset className="grid gap-4 sm:grid-cols-2">
            <legend className="mb-4 font-display text-2xl font-semibold">Delivery details</legend>
            {fields.map((f) => {
              const props = { id: `f-${f.name}`, name: f.name, autoComplete: f.auto, value: values[f.name], className: "field", placeholder: "hint" in f ? f.hint : undefined, "aria-invalid": !!errors[f.name], "aria-describedby": errors[f.name] ? `e-${f.name}` : undefined,
                onChange: (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) => { setValues({ ...values, [f.name]: e.target.value }); if (errors[f.name]) setErrors({ ...errors, [f.name]: f.check(e.target.value) }); },
                onBlur: () => { if (values[f.name]) setErrors((x) => ({ ...x, [f.name]: f.check(values[f.name]) })); } };
              return (
                <div key={f.name} className={f.type === "textarea" ? "sm:col-span-2" : ""}>
                  <label htmlFor={props.id} className="mb-2 block text-sm font-medium">{f.label}</label>
                  {f.type === "textarea" ? <textarea {...props} rows={3} /> : <input {...props} type={f.type} />}
                  {errors[f.name] && <p id={`e-${f.name}`} className="field-error">{errors[f.name]}</p>}
                </div>
              );
            })}
          </fieldset>
          <fieldset className="grid gap-2">
            <legend className="mb-4 font-display text-2xl font-semibold">Payment method</legend>
            {methods.map(({ id, name, note, icon: Icon }) => (
              <label key={id} className="flex cursor-pointer items-center gap-4 rounded-md border border-mist/30 p-4 transition-colors has-checked:border-volt has-checked:bg-navy">
                <input type="radio" name="payment" value={id} checked={payment === id} onChange={() => setPayment(id)} className="h-4 w-4 accent-volt" />
                <Icon size={24} strokeWidth={1.6} className="shrink-0 text-mist" />
                <span><span className="block font-semibold">{name}</span><span className="block text-sm text-mist">{note}</span></span>
              </label>
            ))}
          </fieldset>
        </div>
        <aside className="h-fit rounded-md bg-slate p-6 lg:sticky lg:top-24" aria-label="Order summary">
          <h2 className="text-xl font-semibold">Order summary</h2>
          <ul className="mt-4">
            {cart.map((l) => { const p = getProduct(l.id)!; return (
              <li key={l.id} className="flex items-center gap-4 border-b border-mist/20 py-3">
                <Image src={p.image} alt="" width={56} height={56} className="stage rounded-md" />
                <span className="flex-1 text-sm">{p.name}<span className="block text-mist">Qty {l.qty}</span></span>
                <span className="price text-sm">{pkr(p.price * l.qty)}</span>
              </li>); })}
          </ul>
          <dl className="mt-4 grid gap-2">
            <div className="flex justify-between"><dt className="text-mist">Subtotal</dt><dd className="price">{pkr(subtotal)}</dd></div>
            <div className="flex justify-between"><dt className="text-mist">Delivery (sample rate)</dt><dd className="price">{pkr(site.deliveryFee)}</dd></div>
            <div className="flex justify-between border-t border-mist/30 pt-4 text-xl"><dt>Total</dt><dd className="price" data-testid="total">{pkr(total)}</dd></div>
          </dl>
          <button className="btn btn-primary mt-6 w-full" disabled={busy}>{busy ? <><span className="spinner" /> Placing demo order</> : "Place demo order"}</button>
          {Object.values(errors).some(Boolean) && <p className="field-error" role="alert">Check the highlighted fields above.</p>}
          {failed && <p className="field-error" role="alert">The order didn’t go through. Please try again.</p>}
        </aside>
      </form>
    </div>
  );
}
