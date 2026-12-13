import { createFileRoute, Link } from "@tanstack/react-router";
import { PageHero, SectionHead, seo } from "@/components/site/Layout";
import { images } from "@/data/content";
import { Leadership } from "@/components/site/Leadership";

export const Route = createFileRoute("/about")({
  head: () => seo("About NouNAZ | A Group Across Trade, Technology & Travel", "Discover NouNAZ Group of Companies and its businesses in interiors, trading, fresh produce, fitness, technology and travel."),
  component: About,
});

const values = [
  ["Customer convenience", "Understanding what matters to each customer."],
  ["Clear communication", "Listening carefully and keeping conversations clear."],
  ["Personalised service", "Solutions shaped around each customer’s needs."],
  ["Multiple specialisations", "Distinct businesses across trade, technology, interiors, fitness and travel."],
  ["International reach", "A presence and business reach across India, UAE and Bahrain."],
  ["Customer first", "We listen first, then work together."],
];

function About() {
  return (
    <>
      <PageHero eyebrow="About Us" title={<>NouNAZ <em>Group of Companies</em></>} image={images.uae} />
      <section className="mx-auto grid max-w-7xl gap-12 px-6 py-24 md:grid-cols-2">
        <p className="font-serif text-3xl leading-snug">NouNAZ brings together businesses in interiors, trade, food, fitness, technology and travel.</p>
        <div className="space-y-5 text-muted-foreground">
          <p>Our companies specialise in interior services, fruits and vegetables, food and beverage imports and exports, general trading, fitness, camera and security solutions, AI, software and IT research.</p>
          <p>NouNAZ is also a travel company, arranging chauffeur-driven rentals, transfers, tours and travel services.</p>
          <p>With a presence and business reach across India, UAE, and Bahrain, NouNAZ is built around connecting people with places, experiences, and opportunities.</p>
        </div>
      </section>
      <Leadership />
      <section className="bg-secondary">
        <div className="mx-auto max-w-7xl px-6 py-24">
          <SectionHead eyebrow="What Guides Us" title="How we work" />
          <div className="mt-14 grid gap-px bg-border md:grid-cols-3">
            {values.map(([t, d]) => (
              <div key={t} className="bg-secondary p-8"><h3 className="text-2xl">{t}</h3><p className="mt-3 text-sm text-muted-foreground">{d}</p></div>
            ))}
          </div>
          <Link to="/companies" className="mt-14 inline-block bg-primary px-7 py-3.5 text-sm font-semibold text-primary-foreground hover:bg-primary-deep">Meet Our Companies</Link>
        </div>
      </section>
    </>
  );
}
