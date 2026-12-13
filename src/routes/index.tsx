import { createFileRoute, Link } from "@tanstack/react-router";
import { ArrowRight } from "lucide-react";
import { SectionHead, seo } from "@/components/site/Layout";
import { InquiryForm } from "@/components/site/InquiryForm";
import { images, services, destinations } from "@/data/content";
import { CompanyGrid } from "@/components/site/CompanyGrid";
import { Button } from "@/components/ui/button";

export const Route = createFileRoute("/")({
  head: () => ({
    ...seo("NouNAZ Group of Companies | Trade, Technology, Interiors & Travel", "Explore NouNAZ’s companies in interiors, fresh produce, food and beverages, general trading, fitness, security, AI and travel."),
    scripts: [{ type: "application/ld+json", children: JSON.stringify({ "@context": "https://schema.org", "@type": "Organization", name: "NouNAZ Group of Companies", description: "A group of businesses in trade, interiors, technology, fitness and travel." }) }],
  }),
  component: Home,
});

function Home() {
  return (
    <>
      <section className="relative flex min-h-[72vh] items-end overflow-hidden">
        <img src={images.heroRoad} alt="Black luxury sedan on a mountain road at sunset" width={1920} height={1088} className="animate-slowzoom absolute inset-0 h-full w-full object-cover" />
        <div className="bg-overlay absolute inset-0" />
        <div className="relative mx-auto w-full max-w-7xl px-6 pb-16 pt-20 text-primary-foreground">
          <p className="eyebrow animate-rise">India · UAE · Bahrain</p>
          <h1 className="animate-rise mt-6 text-5xl leading-tight md:text-7xl">NouNAZ<br /><em className="font-normal">Group of Companies</em></h1>
          <p className="animate-rise mt-8 max-w-2xl text-lg opacity-90">Interiors, trade, food, fitness, technology and travel — distinct businesses brought together by NouNAZ.</p>
          <div className="animate-rise mt-10 flex flex-wrap gap-4">
            <Button asChild size="lg"><Link to="/companies">Our Companies <ArrowRight /></Link></Button>
            <Button asChild size="lg" variant="outline" className="border-primary-foreground/70 bg-transparent text-primary-foreground hover:bg-primary-foreground hover:text-foreground"><a href="#services">Explore Travel Services</a></Button>
          </div>
        </div>
      </section>

      <section className="mx-auto max-w-7xl px-6 py-20">
        <SectionHead eyebrow="Our Companies" title="One group. Many specialisations." intro="Meet the businesses that make up NouNAZ Group of Companies." />
        <CompanyGrid />
      </section>

      <section id="inquiry" className="relative z-10 mx-auto max-w-6xl px-6">
        <div className="border border-border bg-card p-8 shadow-elegant md:p-12">
          <div className="mb-8 flex flex-wrap items-end justify-between gap-4">
            <h2 className="text-3xl md:text-4xl">Quick Travel Inquiry</h2>
            <p className="text-sm text-muted-foreground">Tell us what you need — we'll arrange the rest.</p>
          </div>
          <InquiryForm columns={3} submitLabel="Send Inquiry" fields={[
            { name: "service", label: "Service", type: "select", required: true, options: ["Car Rental", "Airport Transfer", "Tour Package", "Hotel Booking", "Custom Travel"] },
            { name: "pickup", label: "Pickup", required: true },
            { name: "destination", label: "Destination" },
            { name: "date", label: "Travel Date", type: "date" },
            { name: "pax", label: "Passengers", type: "number" },
            { name: "phone", label: "Phone", type: "tel", required: true },
          ]} />
        </div>
      </section>

      <section id="services" className="mx-auto max-w-7xl px-6 py-28">
        <SectionHead eyebrow="What We Arrange" title={<>A car. A transfer. A holiday.<br /><em>A complete travel plan.</em></>} />
        <div className="mt-20 space-y-24">
          {services.map((s, i) => (
            <article key={s.key} className={`grid items-center gap-10 md:grid-cols-12 ${i % 2 ? "md:[&>*:first-child]:order-2" : ""}`}>
              <div className="overflow-hidden md:col-span-7">
                <img src={s.image} alt={s.title} loading="lazy" width={1280} height={960} className="aspect-[4/3] w-full object-cover transition duration-700 hover:scale-105" />
              </div>
              <div className="md:col-span-5">
                <p className="eyebrow text-accent">0{i + 1}</p>
                <h3 className="mt-3 text-4xl">{s.title}</h3>
                <p className="mt-4 text-muted-foreground">{s.summary}</p>
                <ul className="mt-6 grid grid-cols-2 gap-x-4 gap-y-2 text-sm">
                  {s.items.map((it) => <li key={it} className="border-l-2 border-accent pl-3">{it}</li>)}
                </ul>
                <Link to={s.to} className="mt-8 inline-flex items-center gap-2 text-sm font-semibold text-primary">{s.cta} <ArrowRight className="h-4 w-4" /></Link>
              </div>
            </article>
          ))}
        </div>
      </section>

      <section className="bg-primary-deep text-primary-foreground">
        <div className="mx-auto grid max-w-7xl gap-12 px-6 py-24 md:grid-cols-2">
          <h2 className="text-5xl leading-tight">Distinct Businesses.<br /><em>One Group.</em></h2>
          <div className="space-y-5 opacity-90">
            <p>NouNAZ brings together companies across interiors, fresh produce, food and beverages, general trading, fitness, security, information technology and travel.</p>
            <p>Travel remains part of the group, with chauffeur-driven rentals, transfers, tours and coordinated travel planning.</p>
            <Link to="/about" className="inline-flex items-center gap-2 pt-2 font-semibold text-accent">Our story <ArrowRight className="h-4 w-4" /></Link>
          </div>
        </div>
      </section>

      <section className="mx-auto max-w-7xl px-6 py-28">
        <div className="flex flex-wrap items-end justify-between gap-6">
          <SectionHead eyebrow="Destinations" title="Where would you like to go?" />
          <Link to="/destinations" className="inline-flex items-center gap-2 text-sm font-semibold text-primary">All destinations <ArrowRight className="h-4 w-4" /></Link>
        </div>
        <div className="mt-14 grid gap-6 md:grid-cols-4">
          {destinations.map((d) => (
            <Link key={d.name} to="/destinations" className="group relative block overflow-hidden">
              <img src={d.image} alt={d.name} loading="lazy" width={1280} height={960} className="aspect-[3/4] w-full object-cover transition duration-700 group-hover:scale-105" />
              <div className="bg-overlay absolute inset-0" />
              <div className="absolute bottom-0 p-6 text-primary-foreground">
                <p className="eyebrow opacity-80">{d.region}</p>
                <p className="mt-1 font-serif text-3xl">{d.name}</p>
              </div>
            </Link>
          ))}
        </div>
      </section>
    </>
  );
}
