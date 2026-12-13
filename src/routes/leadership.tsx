import { createFileRoute } from "@tanstack/react-router";
import { Leadership } from "@/components/site/Leadership";
import { seo } from "@/components/site/Layout";

export const Route = createFileRoute("/leadership")({
  head: () => seo("Leadership | NouNAZ Group of Companies", "Meet Noushad Uppdathil, Managing Director, and Muhammed Nazil K, Owner of NouNAZ Group of Companies."),
  component: LeadershipPage,
});

function LeadershipPage() {
  return <Leadership />;
}
