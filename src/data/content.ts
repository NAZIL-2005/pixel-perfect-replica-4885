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
import gymPhoto1 from "@/assets/ladies-fit-world-photo-1.jpg.asset.json";
import gymPhoto2 from "@/assets/ladies-fit-world-photo-2.jpg.asset.json";
import gymPhoto3 from "@/assets/ladies-fit-world-photo-3.jpg.asset.json";
import gymPhoto4 from "@/assets/ladies-fit-world-photo-4.jpg.asset.json";
import gymPhoto5 from "@/assets/ladies-fit-world-photo-5.jpg.asset.json";
import gymPhoto6 from "@/assets/ladies-fit-world-photo-6.jpg.asset.json";
import gymPhoto7 from "@/assets/ladies-fit-world-photo-7.jpg.asset.json";

export type GroupCompany = {
  key: string; name: string; sector: string; description: string; region?: string; logo?: string;
  photos?: { src: string; alt: string }[];
  photoSourceUrl?: string;
};

export const groupCompanies: GroupCompany[] = [
  { key: "mn-interiors", name: "MN Interiors", sector: "Interiors", region: "UAE", description: "Interior specialisation in the UAE.", logo: mnInteriorsLogo.url },
  { key: "lebanon-valley", name: "Lebanon Valley", sector: "Fresh Produce Wholesale", region: "Bahrain", description: "Wholesale fruits and vegetables in Bahrain.", logo: lebanonLogo.url },
  { key: "qasar-al-jinan", name: "Qasar Al Jinan", sector: "Fresh Produce Trade", description: "Import and export of fruits and vegetables.", logo: qasarLogo.url },
  { key: "we12", name: "WE12 International Group", sector: "Food & Beverages", region: "Bahrain", description: "Import and export of food and beverages.", logo: we12Logo.url },
  { key: "naithen", name: "Naithern Trading", sector: "General Trading", region: "Bahrain", description: "General trading in Bahrain.", logo: naithernLogo.url },
  { key: "fitness", name: "Ladies Fit World", sector: "Fitness", region: "Kannur, India", description: "The group’s fitness brand in Kannur. Her Strength Her Fitness.", logo: ladiesFitWorldLogo.url,
    photos: [
      { src: gymPhoto1.url, alt: "Treadmills and exercise bikes at Ladies Fit World" },
      { src: gymPhoto2.url, alt: "Ladies Fit World entrance and reception collage" },
      { src: gymPhoto3.url, alt: "Ladies Fit World studio and stretching space" },
      { src: gymPhoto4.url, alt: "Ladies Fit World changing facilities" },
      { src: gymPhoto5.url, alt: "Strength training equipment at Ladies Fit World" },
      { src: gymPhoto6.url, alt: "Ladies Fit World gym floor and cardio equipment" },
      { src: gymPhoto7.url, alt: "Ladies Fit World exterior at night" },
    ],
    photoSourceUrl: "https://www.google.com/searchviewer/10?client=ms-android-samsung-rvo1&hs=KQWW&sca_esv=8bf86c1bf5887e12&hl=en-GB&cs=1&output=search&svid=CCYSESoPCg0vZy8xMXduY2Ixdmg2GAo&sa=X&ved=2ahUKEwjwhbjVh9aYAxXQov0HHeCbCrEQ1t4PegQIFhAE",
  },
  { key: "new-fitness-first", name: "New Fitness First", sector: "Fitness", region: "Kannur, India", description: "Fitness for ladies and gents in Kannur.", logo: newFitnessLogo.url },
  { key: "nano-technology", name: "Nano Technology", sector: "Security & IT", region: "UAE", description: "UAE-based camera, security solutions and IT business.", logo: nanoTechnologyLogo.url },
  { key: "nounaz-travel", name: "NouNAZ Travel", sector: "Travel & Mobility", region: "India · UAE · Bahrain", description: "The group’s travel business.", logo: nounazLogo.url },
  { key: "myst", name: "MYST International", sector: "AI, Software & IT Research", region: "International", description: "Artificial intelligence, software and IT research internationally.", logo: mystLogo.url },
];

export const images = { uae };

