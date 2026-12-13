import { createFileRoute } from "@tanstack/react-router";
import { SectionHead, seo } from "@/components/site/Layout";
import { Leadership } from "@/components/site/Leadership";
import { InquiryForm } from "@/components/site/InquiryForm";

export const Route = createFileRoute("/contact")({
  head: () => seo("Contact NouNAZ | Company Inquiries & Leadership", "Send a private company inquiry to NouNAZ or contact the group’s leadership directly."),
  component: Contact,
});

function Contact() {
  return (
    <section className="mx-auto max-w-7xl px-6 py-24">
      <SectionHead eyebrow="Contact NouNAZ" title={<>Connect with <em>our group.</em></>} intro="Send a company inquiry or reach our leadership directly for business discussions." />
      <div className="mt-12 max-w-3xl border border-border bg-card p-6 md:p-10">
        <h2 className="mb-8 text-3xl">Send a company inquiry</h2>
        <InquiryForm />
      </div>
      <div className="mt-16"><Leadership compact /></div>
    </section>
  );
}
