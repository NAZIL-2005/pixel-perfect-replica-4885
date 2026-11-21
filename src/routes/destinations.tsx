import { createFileRoute, Link } from "@tanstack/react-router";
import { PageHero, seo } from "@/components/site/Layout";
import { destinations, images } from "@/data/content";

export const Route = createFileRoute("/destinations")({
  head: () => seo("Destinations — India, UAE, Bahrain & International | NouNAZ", "Explore destinations in India, UAE, Bahrain and abroad. Every trip is customisable and arranged on inquiry."),
  component: Destinations,
});

const regions = ["India", "UAE", "Bahrain", "International"] as const;

function Destinations() {
  return (
    <>
      <PageHero eyebrow="Destinations" title={<>Places worth <em>the journey.</em></>} intro="Ideas to start from. Every trip is arranged on inquiry and tailored to you." image={images.uae} />
      {regions.map((r, ri) => (
        <section key={r} className={ri % 2 ? "bg-secondary" : ""}>
          <div className="mx-auto max-w-7xl px-6 py-20">
            <p className="eyebrow text-primary">{r}</p>
            {destinations.filter((d) => d.region === r).map((d) => (
              <article key={d.name} className="mt-8 grid gap-10 md:grid-cols-2">
                <img src={d.image} alt={d.name} loading="lazy" width={1280} height={960} className="aspect-[4/3] w-full object-cover" />
                <div className="self-center">
                  <h2 className="text-5xl">{d.name}</h2>
                  <p className="mt-4 text-muted-foreground">{d.description}</p>
                  <dl className="mt-8 grid grid-cols-3 gap-6 text-sm">
                    <div><dt className="eyebrow text-muted-foreground">Ideal stay</dt><dd className="mt-2">{d.duration}</dd></div>
                    <div><dt className="eyebrow text-muted-foreground">Attractions</dt><dd className="mt-2 space-y-1">{d.attractions.map((a) => <span key={a} className="block">{a}</span>)}</dd></div>
                    <div><dt className="eyebrow text-muted-foreground">Activities</dt><dd className="mt-2 space-y-1">{d.activities.map((a) => <span key={a} className="block">{a}</span>)}</dd></div>
                  </dl>
                  <Link to="/contact" className="mt-8 inline-block bg-primary px-6 py-3 text-sm font-semibold text-primary-foreground hover:bg-primary-deep">Enquire about {d.name}</Link>
                </div>
              </article>
            ))}
          </div>
        </section>
      ))}
    </>
  );
}
