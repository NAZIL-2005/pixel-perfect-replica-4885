import { useState } from "react";
import { z } from "zod";
import { MessageCircle, Check } from "lucide-react";
import { site } from "@/config/site";
import { buildWhatsAppMessage, whatsappLink } from "@/lib/whatsapp";

export type Field = {
  name: string; label: string; type?: "text" | "tel" | "email" | "date" | "number" | "select" | "textarea";
  options?: string[]; required?: boolean; span?: 1 | 2;
};

const phoneRe = /^[+\d][\d\s-]{6,19}$/;

export function InquiryForm({ fields, submitLabel = "Send Inquiry", defaults = {}, columns = 2 }: {
  fields: Field[]; submitLabel?: string; defaults?: Record<string, string>; columns?: 2 | 3;
}) {
  const [values, setValues] = useState<Record<string, string>>(defaults);
  const [errors, setErrors] = useState<Record<string, string>>({});
  const [sent, setSent] = useState(false);

  function validate() {
    const e: Record<string, string> = {};
    for (const f of fields) {
      const v = (values[f.name] ?? "").trim();
      if (f.required && !v) e[f.name] = "Required";
      else if (v && f.type === "tel" && !phoneRe.test(v)) e[f.name] = "Enter a valid number";
      else if (v && f.type === "email" && !z.string().email().safeParse(v).success) e[f.name] = "Enter a valid email";
      else if (v.length > 1000) e[f.name] = "Too long";
    }
    setErrors(e);
    return Object.keys(e).length === 0;
  }

  function submit(ev: React.FormEvent) {
    ev.preventDefault();
    if (!validate()) return;
    const details: Record<string, string> = {};
    for (const f of fields) details[f.label] = values[f.name] ?? "";
    const link = whatsappLink(site.whatsappNumber, buildWhatsAppMessage(details));
    if (link) window.open(link, "_blank", "noopener");
    setSent(true);
  }

  if (sent) {
    return (
      <div className="animate-rise border border-border bg-card p-8 text-center">
        <Check className="mx-auto h-8 w-8 text-primary" />
        <h3 className="mt-4 text-2xl">Thank you — your inquiry is ready.</h3>
        <p className="mx-auto mt-2 max-w-md text-sm text-muted-foreground">
          {site.whatsappNumber
            ? "We've opened WhatsApp with your details. Send the message and our team will reply about availability and pricing."
            : "Our team will reach out about availability and pricing. This is an inquiry, not a confirmed booking."}
        </p>
        <button type="button" onClick={() => setSent(false)} className="mt-6 text-sm text-primary underline underline-offset-4">
          Send another inquiry
        </button>
      </div>
    );
  }

  return (
    <form onSubmit={submit} noValidate className={`grid gap-x-8 gap-y-6 sm:grid-cols-2 ${columns === 3 ? "lg:grid-cols-3" : ""}`}>
      {fields.map((f) => (
        <label key={f.name} className={`block ${f.span === 2 || f.type === "textarea" ? "sm:col-span-full" : ""}`}>
          <span className="eyebrow text-muted-foreground">{f.label}{f.required ? " *" : ""}</span>
          {f.type === "select" ? (
            <select className="field" value={values[f.name] ?? ""} onChange={(e) => setValues({ ...values, [f.name]: e.target.value })}>
              <option value="">Select…</option>
              {f.options?.map((o) => <option key={o}>{o}</option>)}
            </select>
          ) : f.type === "textarea" ? (
            <textarea rows={4} maxLength={1000} className="field resize-none" value={values[f.name] ?? ""} onChange={(e) => setValues({ ...values, [f.name]: e.target.value })} />
          ) : (
            <input type={f.type ?? "text"} min={f.type === "number" ? 1 : undefined} maxLength={200} className="field" value={values[f.name] ?? ""} onChange={(e) => setValues({ ...values, [f.name]: e.target.value })} />
          )}
          {errors[f.name] && <span className="mt-1 block text-xs text-destructive">{errors[f.name]}</span>}
        </label>
      ))}
      <div className="sm:col-span-full flex flex-wrap items-center gap-4 pt-2">
        <button type="submit" className="inline-flex items-center gap-2 bg-primary px-7 py-3.5 text-sm font-semibold tracking-wide text-primary-foreground transition hover:bg-primary-deep">
          {site.whatsappNumber && <MessageCircle className="h-4 w-4" />} {submitLabel}
        </button>
        <span className="text-xs text-muted-foreground">Inquiry only — availability and pricing are confirmed by our team.</span>
      </div>
    </form>
  );
}
