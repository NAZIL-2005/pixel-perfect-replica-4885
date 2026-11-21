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
      <p className="mt-6 text-muted-foreground">This page is being prepared. Information you share through our inquiry forms is used only to respond to your travel request.</p>
    </section>
  );
}
