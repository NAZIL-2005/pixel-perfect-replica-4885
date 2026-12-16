import { createFileRoute, Link } from "@tanstack/react-router";
import { ArrowRight } from "lucide-react";
import { SectionHead, seo } from "@/components/site/Layout";
import { CompanyGrid } from "@/components/site/CompanyGrid";
import { Leadership } from "@/components/site/Leadership";
import { Button } from "@/components/ui/button";
import { site } from "@/config/site";
import { whatsappLink } from "@/lib/whatsapp";
import { WhatsAppIcon } from "@/components/site/WhatsAppIcon";

const groupWhatsApp = whatsappLink(
  site.whatsappNumber,
  "Hello NouNAZ Team, I would like to enquire about NouNAZ Group of Companies.",
);

const noushadWhatsApp = whatsappLink(
  site.leadership.managingDirector.whatsappNumber,
  "Hello Noushad, I would like to enquire about NouNAZ Group of Companies.",
);

const nazilWhatsApp = whatsappLink(
  site.leadership.owner.whatsappNumber,
  "Hello Nazil, I would like to enquire about NouNAZ Group of Companies.",
);

export const Route = createFileRoute("/")({
  head: () => ({
    ...seo("NouNAZ Group of Companies | Companies & Leadership", "Explore the NouNAZ group company directory and meet Managing Director Noushad Uppdathil and CEO Muhammed Nazil K."),
    scripts: [{ type: "application/ld+json", children: JSON.stringify({ "@context": "https://schema.org", "@type": "Organization", name: "NouNAZ Group of Companies", description: "A group of businesses across interiors, trade, food, fitness and technology." }) }],
  }),
  component: Home,
});

function Home() {
  return (
    <>
      <section className="border-b border-border bg-secondary">
        <div className="mx-auto grid max-w-7xl gap-12 px-6 py-24 md:grid-cols-[2fr_1fr] md:items-end md:py-32">
          <div>
            <p className="eyebrow text-primary">India · UAE · Bahrain</p>
            <h1 className="mt-6 text-5xl leading-tight md:text-7xl">NouNAZ<br /><em className="font-normal">Group of Companies</em></h1>
            <p className="mt-8 max-w-2xl text-lg text-muted-foreground">Distinct businesses. One group. Discover our companies and the people behind NouNAZ.</p>
            <div className="mt-10 flex flex-wrap gap-4">
              <Button asChild size="lg"><Link to="/companies">Our Companies <ArrowRight /></Link></Button>
              <Button asChild size="lg" variant="outline"><Link to="/leadership">Meet Our Leadership</Link></Button>
              {groupWhatsApp && (
                <Button asChild size="lg" className="bg-whatsapp text-background hover:bg-whatsapp/90">
                  <a href={groupWhatsApp} target="_blank" rel="noopener noreferrer">
                    <WhatsAppIcon className="h-5 w-5" /> Chat on WhatsApp
                  </a>
                </Button>
              )}
            </div>
          </div>
          <div className="border-l border-primary/30 pl-8">
            <p className="font-serif text-3xl leading-snug">Interiors.<br />Trade & Food.<br />Fitness.<br />Technology.</p>
            <p className="mt-6 text-sm text-muted-foreground">Explore each company’s identity and specialisation in our group directory.</p>
          </div>
        </div>
      </section>
      <section className="mx-auto max-w-7xl px-6 py-20">
        <SectionHead eyebrow="Our Companies" title="One group. Many specialisations." intro="Meet the businesses that make up NouNAZ Group of Companies." />
        <CompanyGrid />
      </section>
      <div className="bg-secondary"><Leadership /></div>
      <section className="bg-primary-deep text-primary-foreground">
        <div className="mx-auto flex max-w-7xl flex-wrap items-center justify-between gap-8 px-6 py-20">
          <div><p className="eyebrow">Connect with NouNAZ</p><h2 className="mt-4 text-4xl">Start a conversation with our leadership.</h2></div>
          <div className="flex flex-wrap gap-4">
            {noushadWhatsApp && (
              <Button asChild size="lg" className="bg-whatsapp text-background hover:bg-whatsapp/90">
                <a href={noushadWhatsApp} target="_blank" rel="noopener noreferrer">
                  <WhatsAppIcon className="h-5 w-5" /> WhatsApp: {site.leadership.managingDirector.name}
                </a>
              </Button>
            )}
            {nazilWhatsApp && (
              <Button asChild size="lg" className="bg-whatsapp text-background hover:bg-whatsapp/90">
                <a href={nazilWhatsApp} target="_blank" rel="noopener noreferrer">
                  <WhatsAppIcon className="h-5 w-5" /> WhatsApp: {site.leadership.owner.name}
                </a>
              </Button>
            )}
            <Button asChild size="lg" variant="outline" className="border-primary-foreground/40 bg-transparent text-primary-foreground hover:bg-primary-foreground/10 hover:text-primary-foreground"><Link to="/contact">Contact Us <ArrowRight /></Link></Button>
          </div>
        </div>
      </section>
    </>
  );
}
