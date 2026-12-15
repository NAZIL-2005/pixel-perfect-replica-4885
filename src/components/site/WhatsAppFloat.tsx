import { site } from "@/config/site";
import { whatsappLink } from "@/lib/whatsapp";
import { WhatsAppIcon } from "@/components/site/WhatsAppIcon";

/** Floating WhatsApp button, shown on every page while a group number is configured. */
export function WhatsAppFloat() {
  const href = whatsappLink(
    site.whatsappNumber,
    "Hello NouNAZ Team, I would like to enquire about NouNAZ Group of Companies.",
  );
  if (!href) return null;

  return (
    <a
      href={href}
      target="_blank"
      rel="noopener noreferrer"
      aria-label="Chat with NouNAZ on WhatsApp"
      className="fixed bottom-6 right-6 z-50 flex h-14 w-14 items-center justify-center rounded-full bg-whatsapp text-background shadow-elegant transition hover:scale-105"
    >
      <WhatsAppIcon className="h-7 w-7" />
    </a>
  );
}
