export type InquiryDetails = Record<string, string | undefined>;

/** Builds the formatted WhatsApp message from the labelled details a visitor entered. */
export function buildWhatsAppMessage(details: InquiryDetails): string {
  const lines = Object.entries(details)
    .filter(([, v]) => v && v.trim() !== "")
    .map(([k, v]) => `${k}: ${v!.trim()}`);
  return [
    "Hello NouNAZ Team,",
    "",
    "I would like to enquire about your travel services.",
    "",
    ...lines,
    "",
    "Please contact me regarding availability and pricing.",
  ].join("\n");
}

/** Returns a wa.me link, or null when no WhatsApp number is configured. */
export function whatsappLink(number: string, message?: string): string | null {
  const digits = number.replace(/\D/g, "");
  if (!digits) return null;
  return `https://wa.me/${digits}${message ? `?text=${encodeURIComponent(message)}` : ""}`;
}
