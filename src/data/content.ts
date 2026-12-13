import uae from "@/assets/dest-uae.jpg";
import lebanonLogo from "@/assets/lebanon-valley-logo.jpg.asset.json";
import qasarLogo from "@/assets/qasar-al-jinan-logo.jpg.asset.json";
import mystLogo from "@/assets/myst-international-logo.jpg.asset.json";
import nounazLogo from "@/assets/nounaz-logo.png.asset.json";
import mnInteriorsLogo from "@/assets/mn-interiors-logo.png.asset.json";
import nanoTechnologyLogo from "@/assets/nano-technology-logo.png.asset.json";
import ladiesFitWorldLogo from "@/assets/ladies-fit-world-logo.png.asset.json";
import we12Logo from "@/assets/we12-international-logo.png.asset.json";
import naithernLogo from "@/assets/naithern-trading-logo.jpg.asset.json";
import newFitnessLogo from "@/assets/new-fitness-first-logo.jpg.asset.json";

export type GroupCompany = {
  key: string; name: string; sector: string; description: string; region?: string; logo?: string;
};

export const groupCompanies: GroupCompany[] = [
  { key: "mn-interiors", name: "MN Interiors", sector: "Interiors", region: "UAE", description: "Interior specialisation in the UAE.", logo: mnInteriorsLogo.url },
  { key: "lebanon-valley", name: "Lebanon Valley", sector: "Fresh Produce Wholesale", region: "Bahrain", description: "Wholesale fruits and vegetables in Bahrain.", logo: lebanonLogo.url },
  { key: "qasar-al-jinan", name: "Qasar Al Jinan", sector: "Fresh Produce Trade", description: "Import and export of fruits and vegetables.", logo: qasarLogo.url },
  { key: "we12", name: "WE12 International Group", sector: "Food & Beverages", region: "Bahrain", description: "Import and export of food and beverages.", logo: we12Logo.url },
  { key: "naithen", name: "Naithern Trading", sector: "General Trading", region: "Bahrain", description: "General trading in Bahrain.", logo: naithernLogo.url },
  { key: "fitness", name: "Ladies Fit World", sector: "Fitness", region: "Kannur, India", description: "The group’s fitness brand in Kannur. Her Strength Her Fitness.", logo: ladiesFitWorldLogo.url },
  { key: "new-fitness-first", name: "New Fitness First", sector: "Fitness", region: "Kannur, India", description: "Fitness for ladies and gents in Kannur.", logo: newFitnessLogo.url },
  { key: "nano-technology", name: "Nano Technology", sector: "Security & IT", region: "UAE", description: "UAE-based camera, security solutions and IT business.", logo: nanoTechnologyLogo.url },
  { key: "nounaz-travel", name: "NouNAZ Travel", sector: "Travel & Mobility", region: "India · UAE · Bahrain", description: "The group’s travel business.", logo: nounazLogo.url },
  { key: "myst", name: "MYST International", sector: "AI, Software & IT Research", region: "International", description: "Artificial intelligence, software and IT research internationally.", logo: mystLogo.url },
];

export const images = { uae };

