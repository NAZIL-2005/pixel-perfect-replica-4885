import { createFileRoute, Link } from "@tanstack/react-router";
import { Plane, Hotel, Car, Map, ShieldCheck, Compass } from "lucide-react";
import { PageHero, SectionHead, seo } from "@/components/site/Layout";
import { images } from "@/data/content";

export const Route = createFileRoute("/travel-services")({
  head: () => seo("Travel Services — Flights, Hotels & Transfers | NouNAZ", "Flight booking assistance, hotel and resort reservations, ground transportation, tour planning and travel coordination across India, UAE and Bahrain."),
  component: TravelServices,
});

const items = [
  { icon: Plane, t: "Flight Booking", d: "Domestic and international flight booking assistance." },
  { icon: Hotel, t: "Accommodation", d: "Hotel, resort, and accommodation reservations." },
  { icon: Car, t: "Ground Transportation", d: "Airport transfers, private cars, intercity transportation, and local travel." },
  { icon: Map, t: "Tour Planning", d: "Itinerary creation, sightseeing, group tours, and holiday planning." },
  { icon: ShieldCheck, t: "Travel Assistance", d: "Visa assistance and travel insurance facilitation, subject to eligibility and relevant third-party providers." },
  { icon: Compass, t: "Travel Coordination", d: "Support coordinating the different elements of your trip into one plan." },
];

function TravelServices() {
  return (
    <>
      <PageHero eyebrow="Travel Services" title={<>Every detail, <em>coordinated.</em></>} intro="Booking assistance for the pieces that make up a trip." image={images.airport} />
      <section className="mx-auto max-w-7xl px-6 py-24">
        <SectionHead eyebrow="How We Help" title="Travel booking assistance" />
        <div className="mt-14 grid gap-px bg-border md:grid-cols-3">
          {items.map(({ icon: Icon, t, d }) => (
            <div key={t} className="bg-background p-10">
              <Icon className="h-7 w-7 text-primary" strokeWidth={1.25} />
              <h3 className="mt-6 text-3xl">{t}</h3>
              <p className="mt-3 text-sm text-muted-foreground">{d}</p>
            </div>
          ))}
        </div>
        <p className="mt-10 max-w-3xl border-l-2 border-accent pl-5 text-sm text-muted-foreground">
          Visa, insurance, forex, ticketing and other third-party services are subject to provider availability, applicable rules and confirmation. NouNAZ assists and facilitates; final approval rests with the relevant provider or authority.
        </p>
        <Link to="/contact" className="mt-10 inline-block bg-primary px-7 py-3.5 text-sm font-semibold text-primary-foreground hover:bg-primary-deep">Plan Your Travel</Link>
      </section>
    </>
  );
}
