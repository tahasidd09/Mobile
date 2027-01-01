"use client";
import { useState } from "react";
import { isEmail } from "@/lib/format";
import { site } from "@/lib/config";

/** No backend yet: opens the visitor's email app with the message filled in. */
export function ContactForm() {
  const [v, setV] = useState({ name: "", email: "", message: "" });
  const [err, setErr] = useState<Partial<typeof v>>({});
  const [opened, setOpened] = useState(false);
  const submit = (e: React.FormEvent) => {
    e.preventDefault();
    const found: Partial<typeof v> = {};
    if (v.name.trim().length < 2) found.name = "Enter your name.";
    if (!isEmail(v.email)) found.email = "Enter a complete email address.";
    if (v.message.trim().length < 10) found.message = "Write at least 10 characters.";
    setErr(found);
    if (Object.keys(found).length) return;
    window.location.href = `mailto:${site.contact.email}?subject=${encodeURIComponent(`Enquiry from ${v.name}`)}&body=${encodeURIComponent(`${v.message}\n\nReply to: ${v.email}`)}`;
    setOpened(true);
  };
  const bind = (k: keyof typeof v) => ({ id: `c-${k}`, className: "field", value: v[k], "aria-invalid": !!err[k], onChange: (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) => { setV({ ...v, [k]: e.target.value }); setErr({ ...err, [k]: undefined }); setOpened(false); } });
  return (
    <form onSubmit={submit} noValidate className="grid gap-4 rounded-md bg-slate p-6 lg:p-8">
      {(["name", "email", "message"] as const).map((k) => (
        <div key={k}>
          <label htmlFor={`c-${k}`} className="mb-2 block text-sm font-medium capitalize">{k}</label>
          {k === "message" ? <textarea {...bind(k)} rows={5} /> : <input {...bind(k)} type={k === "email" ? "email" : "text"} autoComplete={k} />}
          {err[k] && <p className="field-error" role="alert">{err[k]}</p>}
        </div>
      ))}
      <button className="btn btn-primary">Open email to send</button>
      {opened && <p role="status" className="text-sm">Your email app should open with the message ready. Press send there to deliver it.</p>}
    </form>
  );
}
