import { createFileRoute, Link } from "@tanstack/react-router";
import { ArrowRight } from "lucide-react";
import { SectionHead, seo } from "@/components/site/Layout";
import { InquiryForm } from "@/components/site/InquiryForm";
import { images, services, destinations } from "@/data/content";

export const Route = createFileRoute("/")({
  head: () => ({
    ...seo("NouNAZ | Chauffeur Car Rentals, Tours & Travel — India, UAE, Bahrain", "Car rental with driver, airport transfers, holiday packages and travel planning across India, UAE and Bahrain. Send an inquiry to NouNAZ."),
    scripts: [{ type: "application/ld+json", children: JSON.stringify({ "@context": "https://schema.org", "@type": "TravelAgency", name: "NouNAZ Group of Companies", areaServed: ["India", "United Arab Emirates", "Bahrain"], description: "Chauffeur-driven car rentals, airport transfers, tours and travel services." }) }],
  }),
  component: Home,
});

function Home() {
  return (
    <>
      <section className="relative flex min-h-[92vh] items-end overflow-hidden">
        <img src={images.heroRoad} alt="Black luxury sedan on a mountain road at sunset" width={1920} height={1088} className="animate-slowzoom absolute inset-0 h-full w-full object-cover" />
        <div className="bg-overlay absolute inset-0" />
        <div className="relative mx-auto w-full max-w-7xl px-6 pb-40 pt-32 text-primary-foreground md:pb-48">
          <p className="eyebrow animate-rise">India · UAE · Bahrain</p>
          <h1 className="animate-rise mt-6 text-6xl leading-[0.95] md:text-8xl">Every Journey.<br /><em className="font-normal">Thoughtfully Arranged.</em></h1>
          <p className="animate-rise mt-8 max-w-xl text-lg opacity-90">From everyday transportation to extraordinary travel experiences, NouNAZ brings together mobility, travel planning, and hospitality to make every journey seamless.</p>
          <div className="animate-rise mt-10 flex flex-wrap gap-4">
            <a href="#services" className="bg-primary px-7 py-3.5 text-sm font-semibold transition hover:bg-primary-deep">Explore Our Services</a>
            <a href="#inquiry" className="border border-primary-foreground/70 px-7 py-3.5 text-sm font-semibold transition hover:bg-primary-foreground hover:text-foreground">Plan Your Journey</a>
          </div>
        </div>
      </section>

      <section id="inquiry" className="relative z-10 mx-auto -mt-28 max-w-6xl px-6">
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
          <h2 className="text-5xl leading-tight">More Than<br /><em>Getting You There.</em></h2>
          <div className="space-y-5 opacity-90">
            <p>NouNAZ Group of Companies brings transportation, travel planning, tourism, and hospitality-related services together under one roof.</p>
            <p>From arranging a vehicle for a single journey to organising an entire travel experience, we focus on making travel simpler, more convenient, and better coordinated.</p>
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
