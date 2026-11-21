import { createFileRoute, Link } from "@tanstack/react-router";
import { PageHero, SectionHead, seo } from "@/components/site/Layout";
import { images } from "@/data/content";

export const Route = createFileRoute("/about")({
  head: () => seo("About NouNAZ Group of Companies | Travel & Mobility", "NouNAZ brings transportation, travel planning, tourism and hospitality services together across India, UAE and Bahrain."),
  component: About,
});

const values = [
  ["Customer convenience", "Every arrangement is built around what makes your journey easier."],
  ["Reliable arrangements", "Clear communication and pre-arranged travel, so nothing is left to chance."],
  ["Personalised service", "Plans shaped around your purpose, people and preferences."],
  ["Multiple solutions", "A car, a transfer, a stay or a full itinerary — under one roof."],
  ["International reach", "A presence and business reach across India, UAE and Bahrain."],
  ["Customer first", "We listen first, then arrange — every time."],
];

function About() {
  return (
    <>
      <PageHero eyebrow="About Us" title={<>More Than <em>Getting You There.</em></>} image={images.chauffeur} />
      <section className="mx-auto grid max-w-7xl gap-12 px-6 py-24 md:grid-cols-2">
        <p className="font-serif text-3xl leading-snug">NouNAZ Group of Companies brings transportation, travel planning, tourism, and hospitality-related services together under one roof.</p>
        <div className="space-y-5 text-muted-foreground">
          <p>From arranging a vehicle for a single journey to organising an entire travel experience, we focus on making travel simpler, more convenient, and better coordinated.</p>
          <p>With a presence and business reach across India, UAE, and Bahrain, NouNAZ is built around connecting people with places, experiences, and opportunities.</p>
        </div>
      </section>
      <section className="bg-secondary">
        <div className="mx-auto max-w-7xl px-6 py-24">
          <SectionHead eyebrow="What Guides Us" title="How we work" />
          <div className="mt-14 grid gap-px bg-border md:grid-cols-3">
            {values.map(([t, d]) => (
              <div key={t} className="bg-secondary p-8"><h3 className="text-2xl">{t}</h3><p className="mt-3 text-sm text-muted-foreground">{d}</p></div>
            ))}
          </div>
          <Link to="/contact" className="mt-14 inline-block bg-primary px-7 py-3.5 text-sm font-semibold text-primary-foreground hover:bg-primary-deep">Talk to Our Team</Link>
        </div>
      </section>
    </>
  );
}
