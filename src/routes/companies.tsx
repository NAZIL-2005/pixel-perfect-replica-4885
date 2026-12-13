import { createFileRoute } from "@tanstack/react-router";
import { PageHero, SectionHead, seo } from "@/components/site/Layout";
import { CompanyGrid } from "@/components/site/CompanyGrid";
import { images } from "@/data/content";

export const Route = createFileRoute("/companies")({
  head: () => seo("Our Companies | NouNAZ Group", "Meet MN Interiors, Lebanon Valley, Qasar Al Jinan, WE12 International Group, Naithen Trading, Nano Technology, MYST International and NouNAZ’s travel and fitness businesses."),
  component: Companies,
});

function Companies() {
  return (
    <>
      <PageHero eyebrow="NouNAZ Group" title={<>Our <em>Companies</em></>} intro="Interiors. Trade. Food. Fitness. Technology. Travel." image={images.uae} />
      <section className="mx-auto max-w-7xl px-6 py-20">
        <SectionHead eyebrow="The Group" title="Distinct businesses. Shared identity." intro="Explore the companies and specialisations within NouNAZ." />
        <CompanyGrid />
      </section>
    </>
  );
}