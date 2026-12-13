import { createFileRoute } from "@tanstack/react-router";
import { SectionHead, seo } from "@/components/site/Layout";
import { Leadership } from "@/components/site/Leadership";

export const Route = createFileRoute("/contact")({
  head: () => seo("Contact NouNAZ | Group Leadership", "Contact NouNAZ’s Managing Director Noushad Uppdathil and Owner Muhammed Nazil K directly by email, phone or Bahrain WhatsApp."),
  component: Contact,
});

function Contact() {
  return (
    <section className="mx-auto max-w-7xl px-6 py-24">
      <SectionHead eyebrow="Contact NouNAZ" title={<>Connect with <em>our group.</em></>} intro="For company information and business discussions, reach our leadership directly using the details below." />
      <div className="mt-16"><Leadership compact /></div>
    </section>
  );
}
