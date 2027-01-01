"use client";
import { useState } from "react";
import { Check } from "lucide-react";
import { isEmail } from "@/lib/format";
import { useShop } from "@/store/shop";

/** Demo subscribe: validates and stores locally. Connect your email provider in `submit`. */
export function NewsletterForm() {
  const [email, setEmail] = useState("");
  const [error, setError] = useState("");
  const [state, setState] = useState<"idle" | "loading" | "done">("idle");
  const submit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!isEmail(email)) return setError(email.trim() ? "Enter a complete email, like name@example.com." : "Enter your email address.");
    setError(""); setState("loading");
    await new Promise((r) => setTimeout(r, 700));
    try { localStorage.setItem("volt-newsletter", email.trim()); } catch {}
    setState("done");
    useShop.getState().toast("Subscribed (demo)");
  };
  if (state === "done")
    return <p role="status" className="flex items-center gap-3 rounded-md border border-mist/30 p-4"><Check className="shrink-0" /> <span><strong>{email}</strong> is saved in this browser. This is a demo, so no email will be sent.</span></p>;
  return (
    <form onSubmit={submit} noValidate>
      <div className="flex flex-col gap-2 sm:flex-row">
        <label className="flex-1"><span className="sr-only">Email address</span>
          <input type="email" autoComplete="email" className="field" placeholder="Your email address" value={email} aria-invalid={!!error} aria-describedby={error ? "nl-error" : undefined} onChange={(e) => { setEmail(e.target.value); setError(""); }} />
        </label>
        <button className="btn btn-primary" disabled={state === "loading"}>{state === "loading" ? <><span className="spinner" /> Subscribing</> : "Subscribe"}</button>
      </div>
      {error && <p id="nl-error" className="field-error" role="alert">{error}</p>}
    </form>
  );
}
