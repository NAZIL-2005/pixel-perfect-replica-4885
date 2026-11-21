import { createFileRoute } from "@tanstack/react-router";
import { Car } from "lucide-react";
import { PageHero, SectionHead, seo } from "@/components/site/Layout";
import { InquiryForm } from "@/components/site/InquiryForm";
import { images, vehicleCategories } from "@/data/content";

export const Route = createFileRoute("/car-rentals")({
  head: () => seo("Car Rental with Driver & Chauffeur Services | NouNAZ", "Chauffeur-driven sedans, SUVs, family vehicles and group vans for airport pickups, city travel, hourly and intercity journeys in India, UAE and Bahrain."),
  component: CarRentals,
});

const options = ["Airport pickup", "City travel", "Hourly rental", "Full-day rental", "Intercity journeys", "Business transportation", "Family transportation"];

function CarRentals() {
  return (
    <>
      <PageHero eyebrow="Car Rentals & Chauffeur Services" title={<>The Right Ride for <em>Every Journey.</em></>} intro="Chauffeur-driven vehicles for individuals, families, businesses and groups." image={images.chauffeur} />
      <section className="mx-auto max-w-7xl px-6 py-24">
        <SectionHead eyebrow="Vehicle Categories" title="Choose the category that suits you" intro="Availability varies by city and date. Send a request and we'll confirm the options for your journey." />
        <div className="mt-14 grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
          {vehicleCategories.map((v) => (
            <div key={v.name} className="group border border-border bg-card p-8 transition hover:border-primary">
              <Car className="h-7 w-7 text-primary" strokeWidth={1.25} />
              <h3 className="mt-6 text-3xl">{v.name}</h3>
              <p className="mt-2 text-sm text-muted-foreground">{v.note}</p>
              <a href="#request" className="mt-6 inline-block text-sm font-semibold text-primary underline-offset-4 group-hover:underline">Request Availability</a>
            </div>
          ))}
        </div>
      </section>
      <section className="bg-secondary">
        <div className="mx-auto grid max-w-7xl gap-12 px-6 py-24 md:grid-cols-2">
          <img src={images.airport} alt="Traveler walking toward a waiting car at an airport" loading="lazy" width={1280} height={960} className="aspect-[4/3] w-full object-cover" />
          <div>
            <SectionHead eyebrow="Rental Options" title="However you need to move" />
            <ul className="mt-8 divide-y divide-border border-y border-border">
              {options.map((o) => <li key={o} className="py-4 font-serif text-xl">{o}</li>)}
            </ul>
          </div>
        </div>
      </section>
      <section id="request" className="mx-auto max-w-4xl px-6 py-24">
        <SectionHead eyebrow="Request a Vehicle" title="Tell us about your journey" />
        <div className="mt-12">
          <InquiryForm submitLabel="Request a Vehicle" defaults={{ service: "Car Rental" }} fields={[
            { name: "service", label: "Service", type: "select", options: ["Car Rental", "Airport Transfer"] },
            { name: "vehicle", label: "Vehicle Category", type: "select", options: vehicleCategories.map((v) => v.name) },
            { name: "option", label: "Rental Option", type: "select", options },
            { name: "pickup", label: "Pickup", required: true },
            { name: "destination", label: "Destination" },
            { name: "date", label: "Travel Date", type: "date" },
            { name: "pax", label: "Passengers", type: "number" },
            { name: "name", label: "Name", required: true },
            { name: "phone", label: "Phone", type: "tel", required: true },
          ]} />
        </div>
      </section>
    </>
  );
}
