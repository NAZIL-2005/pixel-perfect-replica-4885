import heroRoad from "@/assets/hero-road.jpg";
import chauffeur from "@/assets/chauffeur.jpg";
import airport from "@/assets/airport.jpg";
import resort from "@/assets/resort.jpg";
import india from "@/assets/dest-india.jpg";
import uae from "@/assets/dest-uae.jpg";
import bahrain from "@/assets/dest-bahrain.jpg";
import intl from "@/assets/dest-intl.jpg";
import lebanonLogo from "@/assets/lebanon-valley-logo.jpg.asset.json";
import qasarLogo from "@/assets/qasar-al-jinan-logo.jpg.asset.json";
import mystLogo from "@/assets/myst-international-logo.jpg.asset.json";
import nounazLogo from "@/assets/nounaz-logo.png.asset.json";
import mnInteriorsLogo from "@/assets/mn-interiors-logo.png.asset.json";
import nanoTechnologyLogo from "@/assets/nano-technology-logo.png.asset.json";

export type GroupCompany = {
  key: string; name: string; sector: string; description: string; region?: string; logo?: string;
};

export const groupCompanies: GroupCompany[] = [
  { key: "mn-interiors", name: "MN Interiors", sector: "Interiors", region: "UAE", description: "Interior specialisation in the UAE.", logo: mnInteriorsLogo.url },
  { key: "lebanon-valley", name: "Lebanon Valley", sector: "Fresh Produce Wholesale", region: "Bahrain", description: "Wholesale fruits and vegetables in Bahrain.", logo: lebanonLogo.url },
  { key: "qasar-al-jinan", name: "Qasar Al Jinan", sector: "Fresh Produce Trade", description: "Import and export of fruits and vegetables.", logo: qasarLogo.url },
  { key: "we12", name: "WE12 International Group", sector: "Food & Beverages", description: "Import and export of food and beverages." },
  { key: "naithen", name: "Naithen Trading", sector: "General Trading", region: "Bahrain", description: "General trading in Bahrain." },
  { key: "fitness", name: "Fitness", sector: "Fitness", description: "The group’s fitness business." },
  { key: "nano-technology", name: "Nano Technology", sector: "Security & IT", region: "UAE", description: "UAE-based camera, security solutions and IT business.", logo: nanoTechnologyLogo.url },
  { key: "nounaz-travel", name: "NouNAZ Travel", sector: "Travel & Mobility", region: "India · UAE · Bahrain", description: "Chauffeur-driven car rentals, transfers, tours and travel planning.", logo: nounazLogo.url },
  { key: "myst", name: "MYST International", sector: "AI, Software & IT Research", region: "International", description: "Artificial intelligence, software and IT research internationally.", logo: mystLogo.url },
];

export const images = { heroRoad, chauffeur, airport, resort, india, uae, bahrain, intl };

export type Service = {
  key: string; title: string; summary: string; items: string[]; cta: string; to: string; image: string;
};

export const services: Service[] = [
  { key: "chauffeur", title: "Chauffeur-Driven Car Rentals", summary: "Transportation for individuals, families, corporate clients, tourists and groups.", items: ["Private car with driver", "Daily & hourly rentals", "Long-distance & outstation", "Corporate transportation", "Point-to-point journeys", "Group transportation"], cta: "Request a Vehicle", to: "/car-rentals", image: chauffeur },
  { key: "transfers", title: "Airport & Station Transfers", summary: "Punctual, pre-arranged transfers to and from airports, stations, terminals, hotels, residences and offices.", items: ["Airports", "Railway stations", "Bus terminals", "Hotels & residences", "Business locations"], cta: "Arrange a Transfer", to: "/contact", image: airport },
  { key: "tours", title: "Tours & Travel Packages", summary: "Customised and organised travel experiences, at home and abroad.", items: ["Domestic & international tours", "Family holidays", "Honeymoon packages", "Group & adventure travel", "Sightseeing & weekend getaways", "Customised itineraries"], cta: "Explore Tour Packages", to: "/tours", image: intl },
  { key: "booking", title: "Travel Booking & Reservations", summary: "Help arranging tickets and stays, so every part of the trip fits together.", items: ["Flight tickets", "Train & bus tickets", "Hotel accommodation", "Resorts & holiday stays"], cta: "Plan Your Travel", to: "/travel-services", image: resort },
  { key: "custom", title: "Customised Travel Experiences", summary: "Itineraries shaped around your budget, destination, duration, group size, interests and purpose.", items: ["Budget", "Destination", "Duration", "Group size", "Interests", "Travel purpose"], cta: "Create My Trip", to: "/contact", image: india },
  { key: "corporate", title: "Corporate & Group Travel", summary: "Transportation and travel coordination for businesses, institutions and events.", items: ["Corporate events & conferences", "Employee transportation", "Delegations", "Groups and events"], cta: "Discuss Corporate Travel", to: "/contact", image: uae },
];

export type Destination = {
  name: string; region: "India" | "UAE" | "Bahrain" | "International"; image: string;
  description: string; duration: string; attractions: string[]; activities: string[];
};

/** Edit this list to add or update destinations. */
export const destinations: Destination[] = [
  { name: "Kerala", region: "India", image: india, description: "Backwaters, tea-covered hills and a slow, green coastline.", duration: "5–7 days", attractions: ["Alleppey backwaters", "Munnar", "Fort Kochi"], activities: ["Houseboat stay", "Tea estate visit", "Ayurvedic retreat"] },
  { name: "Dubai", region: "UAE", image: uae, description: "A skyline city with desert horizons just beyond it.", duration: "4–6 days", attractions: ["Burj Khalifa", "Dubai Marina", "Old Dubai souks"], activities: ["Desert safari", "Dhow cruise", "City tour"] },
  { name: "Manama", region: "Bahrain", image: bahrain, description: "A compact island capital of heritage, waterfronts and pearling history.", duration: "2–4 days", attractions: ["Bahrain Fort", "Bab Al Bahrain", "Bahrain National Museum"], activities: ["Pearling trail", "Souq walk", "Island day trip"] },
  { name: "Greek Islands", region: "International", image: intl, description: "Whitewashed villages above a deep blue Aegean.", duration: "6–9 days", attractions: ["Santorini", "Mykonos", "Athens"], activities: ["Island hopping", "Sunset cruise", "Coastal dining"] },
];

export const vehicleCategories = [
  { name: "Economy", note: "Efficient everyday city travel" },
  { name: "Sedan", note: "Comfortable for business and transfers" },
  { name: "Premium Sedan", note: "Refined travel for executives" },
  { name: "SUV", note: "Space and comfort for longer routes" },
  { name: "Family Vehicles", note: "Room for families and luggage" },
  { name: "Group Vans", note: "Coordinated group movement" },
];

export const serviceOptions = ["Car rental", "Airport transfer", "Tour package", "Flight booking", "Hotel booking", "Corporate travel", "Customised travel", "Other"];
