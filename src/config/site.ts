/**
 * Single place to edit NouNAZ contact details.
 * Leave a value as "" until the real detail is available — the site hides
 * or softens anything that is empty instead of showing a fake number.
 */
export const site = {
  name: "NouNAZ Group of Companies",
  tagline: "Travel. Mobility. Experiences.",
  /** International format, digits only, e.g. "971501234567". Empty = WhatsApp disabled. */
  whatsappNumber: "918086445660",
  email: "",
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
