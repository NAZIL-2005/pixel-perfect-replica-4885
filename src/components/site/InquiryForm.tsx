import { useState } from "react";
import { useServerFn } from "@tanstack/react-start";
import { useMutation } from "@tanstack/react-query";
import { Check } from "lucide-react";
import { groupCompanies } from "@/data/content";
import { inquirySchema, type InquiryInput } from "@/lib/inquiry";
import { submitInquiry } from "@/lib/inquiry.functions";

const empty: InquiryInput = { name: "", email: "", phone: "", company: "", message: "", trap: "" };

export function InquiryForm() {
  const [values, setValues] = useState<InquiryInput>(empty);
  const [errors, setErrors] = useState<Record<string, string>>({});
  const [sent, setSent] = useState(false);
  const submit = useServerFn(submitInquiry);
  const mutation = useMutation({ mutationFn: submit });

  async function onSubmit(event: React.FormEvent) {
    event.preventDefault();
    if (mutation.isPending) return;
    const parsed = inquirySchema.safeParse(values);
    if (!parsed.success) {
      const next: Record<string, string> = {};
      for (const issue of parsed.error.issues) next[String(issue.path[0])] = issue.message;
      setErrors(next);
      return;
    }
    setErrors({});
    try {
      const result = await mutation.mutateAsync({ data: parsed.data });
      if (result.ok) setSent(true);
      else setErrors({ submit: "Your inquiry could not be saved. Please try again or contact our leadership directly." });
    } catch {
      setErrors({ submit: "Your inquiry could not be submitted. Please try again or contact our leadership directly." });
    }
  }

  if (sent) return (
    <div role="status" className="border border-border bg-card p-8 text-center">
      <Check className="mx-auto h-8 w-8 text-primary" />
      <h3 className="mt-4 text-2xl">Thank you — your inquiry has been received.</h3>
      <p className="mt-3 text-sm text-muted-foreground">Your message has been saved for the NouNAZ team.</p>
      <button type="button" onClick={() => { setValues(empty); setSent(false); mutation.reset(); }} className="mt-6 text-sm text-primary underline">Send another inquiry</button>
    </div>
  );

  return (
    <form onSubmit={onSubmit} noValidate className="grid gap-6 sm:grid-cols-2">
      {([['name', 'Name', 'text', 100], ['email', 'Email', 'email', 255], ['phone', 'Phone (optional)', 'tel', 30]] as const).map(([key, label, type, maxLength]) => (
        <label key={key} className="block">
          <span className="eyebrow text-muted-foreground">{label}{key !== 'phone' && ' *'}</span>
          <input type={type} maxLength={maxLength} required={key !== 'phone'} aria-label={`${label}${key !== 'phone' ? ' *' : ''}`} aria-describedby={errors[key] ? `inquiry-${key}-error` : undefined} className="field" value={values[key]} aria-invalid={!!errors[key]} onChange={(e) => setValues({ ...values, [key]: e.target.value })} />
          {errors[key] && <span id={`inquiry-${key}-error`} className="mt-1 block text-xs text-destructive">{errors[key]}</span>}
        </label>
      ))}
      <label className="block">
        <span className="eyebrow text-muted-foreground">Company (optional)</span>
        <select className="field" value={values.company} onChange={(e) => setValues({ ...values, company: e.target.value })}>
          <option value="">General group inquiry</option>
          {groupCompanies.map((company) => <option key={company.key}>{company.name}</option>)}
        </select>
      </label>
      <label className="block sm:col-span-full">
        <span className="eyebrow text-muted-foreground">Message *</span>
        <textarea rows={5} required maxLength={2000} aria-label="Message *" aria-describedby={errors['message'] ? 'inquiry-message-error' : undefined} className="field resize-none" value={values.message} aria-invalid={!!errors['message']} onChange={(e) => setValues({ ...values, message: e.target.value })} />
        {errors['message'] && <span id="inquiry-message-error" className="mt-1 block text-xs text-destructive">{errors['message']}</span>}
      </label>
      <div hidden aria-hidden="true"><label>Leave this empty<input tabIndex={-1} autoComplete="off" value={values.trap} onChange={(e) => setValues({ ...values, trap: e.target.value })} /></label></div>
      <div className="sm:col-span-full">
        {errors['submit'] && <p role="alert" className="mb-4 text-sm text-destructive">{errors['submit']}</p>}
        <button type="submit" disabled={mutation.isPending} className="bg-primary px-7 py-3.5 text-sm font-semibold text-primary-foreground disabled:opacity-60">{mutation.isPending ? "Sending…" : "Send Inquiry"}</button>
        <p className="mt-4 text-xs text-muted-foreground">Your details are shared privately with NouNAZ to respond to your inquiry.</p>
      </div>
    </form>
  );
}
