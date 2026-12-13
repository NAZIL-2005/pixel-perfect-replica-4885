import { createFileRoute } from "@tanstack/react-router";
import { seo } from "@/components/site/Layout";

export const Route = createFileRoute("/terms")({
  head: () => seo("Terms of Use | NouNAZ Group of Companies", "Terms of Use for the NouNAZ Group of Companies website."),
  component: Page,
});

function Page() {
  return (
    <section className="mx-auto max-w-3xl px-6 py-24">
      <h1 className="text-5xl">Terms of Use</h1>
      <p className="mt-6 text-muted-foreground">The full terms of use are being prepared. This website provides information about NouNAZ’s group companies and leadership. Please contact the leadership directly for business discussions.</p>
    </section>
  );
}
