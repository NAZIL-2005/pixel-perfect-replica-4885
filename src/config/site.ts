/**
 * Single place to edit NouNAZ contact details.
 * Leave a value as "" until the real detail is available — the site hides
 * or softens anything that is empty instead of showing a fake number.
 */
export const site = {
  name: "NouNAZ Group of Companies",
  tagline: "Distinct businesses. One group.",
  /** International format, digits only, e.g. "971501234567". Empty = WhatsApp disabled. */
  whatsappNumber: "918086445660",
  email: "",
  leadership: {
    managingDirector: {
      name: "Noushad Uppdathil",
      role: "Managing Director",
      email: "noushaduppadathil@gmail.com",
      phone: "7736139313",
      whatsappNumber: "97333210978",
      whatsappDisplay: "+973 33210978",
    },
    owner: {
      name: "Muhammed Nazil K",
      role: "CEO",
      email: "muhammednazilmyst@gmail.com",
      website: "https://www.mohammednazil.in/",
      whatsappNumber: "9197472781717",
      whatsappDisplay: "+91 97472781717",
      bio: "AI and technology speaker, educator and AI consultant. Co-Founder at MYST International, working on intelligent workflow automation and enterprise AI agents.",
    },
    boardDirector: {
      name: "Nazila Noushad",
      role: "Board of Directors",
    },
    boardDirectorNasneen: {
      name: "Fathimathul Nasneen",
      role: "Board of Directors",
    },
    boardDirectorNihad: {
      name: "Muhammed Nihad",
      role: "Board of Directors",
    },
  },
  companyPhones: {
    "qasar-al-jinan": ["+973 33210978"],
    we12: ["+973 33186555"],
    naithen: ["+973 33950796"],
    fitness: ["+91 9567355473"],
    "new-fitness-first": ["+91 9567355473"],
    "nano-technology": ["+971 551484706", "+971 554433035"],
    "nounaz-travel": ["+91 8086445660"],
    "mn-interiors": ["+971 55 595 9662"],
  } as Record<string, string[]>,
  offices: [
    { region: "India", address: "", phone: "", email: "" },
    { region: "UAE", address: "", phone: "", email: "" },
    { region: "Bahrain", address: "", phone: "", email: "" },
  ],
  social: {
    instagram: "",
    facebook: "",
    linkedin: "",
  },
};
