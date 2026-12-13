import { createFileRoute } from "@tanstack/react-router";
import { SectionHead, seo } from "@/components/site/Layout";
import { InquiryForm } from "@/components/site/InquiryForm";
import { site } from "@/config/site";
import { serviceOptions } from "@/data/content";
import { Leadership } from "@/components/site/Leadership";

export const Route = createFileRoute("/contact")({
  head: () => seo("Contact NouNAZ | Leadership & Travel Inquiries", "Contact NouNAZ’s Managing Director Noushad Uppdathil and Owner Muhammed Nazil K, or send a travel inquiry."),
  component: Contact,
});

function Contact() {
  return (
    <section className="mx-auto max-w-7xl px-6 py-24">
      <SectionHead eyebrow="Contact & Inquiry" title={<>Let's arrange <em>your journey.</em></>} intro="Share a few details and our team will get back to you about availability and pricing." />
      <div className="mt-16 grid gap-16 lg:grid-cols-12">
        <div className="lg:col-span-8">
          <InquiryForm submitLabel="Send Inquiry" fields={[
            { name: "name", label: "Name", required: true },
            { name: "phone", label: "Phone", type: "tel", required: true },
            { name: "whatsapp", label: "WhatsApp", type: "tel" },
            { name: "email", label: "Email", type: "email" },
            { name: "country", label: "Country / Location" },
            { name: "service", label: "Service", type: "select", required: true, options: serviceOptions },
            { name: "date", label: "Travel Date", type: "date" },
            { name: "pax", label: "Travelers", type: "number" },
            { name: "message", label: "Message", type: "textarea" },
          ]} />
        </div>
        <aside className="space-y-8 lg:col-span-4">
          <Leadership compact />
          {site.offices.map((o) => (
            <div key={o.region} className="border-t border-border pt-6">
              <h3 className="text-3xl">{o.region}</h3>
              <div className="mt-3 space-y-1 text-sm text-muted-foreground">
                {o.address && <p>{o.address}</p>}
                {o.phone && <a className="block" href={`tel:${o.phone}`}>{o.phone}</a>}
                {o.email && <a className="block" href={`mailto:${o.email}`}>{o.email}</a>}
                {!o.address && !o.phone && !o.email && <p>Contact details coming soon — please use the inquiry form.</p>}
              </div>
            </div>
          ))}
        </aside>
      </div>
    </section>
  );
}
