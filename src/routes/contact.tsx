import { createFileRoute } from "@tanstack/react-router";
import { SectionHead, seo } from "@/components/site/Layout";
import { Leadership } from "@/components/site/Leadership";
import { Button } from "@/components/ui/button";
import { site } from "@/config/site";
import { whatsappLink } from "@/lib/whatsapp";
import { WhatsAppIcon } from "@/components/site/WhatsAppIcon";

const groupWhatsApp = whatsappLink(
  site.whatsappNumber,
  "Hello NouNAZ Team, I would like to enquire about NouNAZ Group of Companies.",
);

export const Route = createFileRoute("/contact")({
  head: () => seo("Contact NouNAZ | Chat with the Group on WhatsApp", "Reach NouNAZ Group of Companies directly on WhatsApp, or contact the group’s leadership."),
  component: Contact,
});

function Contact() {
  return (
    <section className="mx-auto max-w-7xl px-6 py-24">
      <SectionHead eyebrow="Contact NouNAZ" title={<>Connect with <em>our group.</em></>} intro="Every inquiry goes straight to WhatsApp — chat with the group or reach our leadership directly." />
      <div className="mt-12 flex flex-wrap gap-4">
        {groupWhatsApp && (
          <Button asChild size="lg" className="bg-whatsapp text-background hover:bg-whatsapp/90">
            <a href={groupWhatsApp} target="_blank" rel="noopener noreferrer">
              <WhatsAppIcon className="h-5 w-5" /> Chat with NouNAZ on WhatsApp
            </a>
          </Button>
        )}
      </div>
      <div className="mt-16"><Leadership compact /></div>
    </section>
  );
}
