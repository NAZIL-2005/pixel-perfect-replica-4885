import { describe, expect, it } from "vitest";
import { buildWhatsAppMessage, whatsappLink } from "./whatsapp";
import { site } from "@/config/site";

describe("whatsapp inquiry", () => {
  it("includes entered details and skips empty ones", () => {
    const msg = buildWhatsAppMessage({ Service: "Airport Transfer", Pickup: "DXB", Destination: "" });
    expect(msg).toContain("Service: Airport Transfer");
    expect(msg).toContain("Pickup: DXB");
    expect(msg).not.toContain("Destination:");
    expect(msg.startsWith("Hello NouNAZ Team,")).toBe(true);
  });
  it("never produces a link without a configured number", () => {
    expect(whatsappLink("", "hi")).toBeNull();
    expect(whatsappLink("+971 50 123", "hi")).toBe("https://wa.me/97150123?text=hi");
  });
  it("opens every supplied company number as a WhatsApp chat", () => {
    const qasar = site.companyPhones["qasar-al-jinan"]?.[0] ?? "";
    expect(whatsappLink(qasar)).toBe("https://wa.me/97333210978");
    for (const phones of Object.values(site.companyPhones)) {
      for (const phone of phones) {
        expect(whatsappLink(phone)).toMatch(/^https:\/\/wa\.me\/\d+$/);
      }
    }
  });
});
