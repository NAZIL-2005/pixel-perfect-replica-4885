import { createFileRoute } from "@tanstack/react-router";
import { PageHero, SectionHead, seo } from "@/components/site/Layout";
import { InquiryForm } from "@/components/site/InquiryForm";
import { images } from "@/data/content";

export const Route = createFileRoute("/tours")({
  head: () => seo("Tour Packages & Holidays | Customised Tours by NouNAZ", "Domestic and international tours, family holidays, honeymoons, group and adventure travel — customised itineraries on inquiry."),
  component: Tours,
});

const themes = [
  { t: "Domestic Tours", d: "Discover India's coasts, hills and heritage cities.", img: images.india },
  { t: "International Tours", d: "Curated journeys across the Gulf and beyond.", img: images.intl },
  { t: "Family Holidays", d: "Easy-paced trips with room for everyone.", img: images.resort },
  { t: "Honeymoon Packages", d: "Quiet, beautiful places for two.", img: images.intl },
  { t: "Group Tours", d: "Coordinated travel for friends, communities and teams.", img: images.uae },
  { t: "Weekend Getaways", d: "Short escapes, fully arranged.", img: images.bahrain },
];

function Tours() {
  return (
    <>
      <PageHero eyebrow="Travel & Tour Packages" title={<>Journeys, <em>shaped around you.</em></>} intro="Every package is inquiry-based and customisable — tell us where, when and how you like to travel." image={images.resort} />
      <section className="mx-auto max-w-7xl px-6 py-24">
        <SectionHead eyebrow="Ways to Travel" title="Find your kind of trip" />
        <div className="mt-14 grid gap-x-6 gap-y-14 md:grid-cols-3">
          {themes.map((x) => (
            <article key={x.t}>
              <div className="overflow-hidden"><img src={x.img} alt={x.t} loading="lazy" width={1280} height={960} className="aspect-[4/3] w-full object-cover transition duration-700 hover:scale-105" /></div>
              <h3 className="mt-5 text-3xl">{x.t}</h3>
              <p className="mt-2 text-sm text-muted-foreground">{x.d}</p>
            </article>
          ))}
        </div>
      </section>
      <section className="bg-secondary">
        <div className="mx-auto max-w-4xl px-6 py-24">
          <SectionHead eyebrow="Create My Trip" title="Request a tailored itinerary" intro="Share your budget, destination, duration and interests — we'll respond with suggestions." />
          <div className="mt-12">
            <InquiryForm submitLabel="Create My Trip" defaults={{ service: "Tour Package" }} fields={[
              { name: "service", label: "Service", type: "select", options: ["Tour Package", "Custom Travel"] },
              { name: "destination", label: "Destination", required: true },
              { name: "date", label: "Travel Date", type: "date" },
              { name: "duration", label: "Duration" },
              { name: "pax", label: "Travelers", type: "number" },
              { name: "budget", label: "Budget" },
              { name: "name", label: "Name", required: true },
              { name: "phone", label: "Phone", type: "tel", required: true },
              { name: "message", label: "Interests & Notes", type: "textarea" },
            ]} />
          </div>
        </div>
      </section>
    </>
  );
}
