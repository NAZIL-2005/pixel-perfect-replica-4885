import { createFileRoute } from "@tanstack/react-router";
import { seo } from "@/components/site/Layout";

export const Route = createFileRoute("/privacy")({
  head: () => seo("Privacy Policy | NouNAZ Group of Companies", "Privacy Policy for the NouNAZ Group of Companies website."),
  component: Page,
});

function Page() {
  return (
    <section className="mx-auto max-w-3xl px-6 py-24">
      <h1 className="text-5xl">Privacy Policy</h1>
      <p className="mt-6 text-muted-foreground">The full privacy policy is being prepared. This website presents NouNAZ’s companies and leadership. Email and WhatsApp links open external services, whose privacy policies apply when you use them.</p>
      <p className="mt-6 text-muted-foreground">This website has no inquiry form. Every contact link opens WhatsApp with a pre-filled message, so your conversation happens in WhatsApp and WhatsApp’s own privacy policy applies to it.</p>
    </section>
  );
}
