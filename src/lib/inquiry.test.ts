import { describe, expect, it, vi } from "vitest";
import { inquirySchema, processInquiry } from "./inquiry";

const inquiry = { name: "Test visitor", email: "visitor@example.com", phone: "", company: "", message: "Company information request", trap: "" };

describe("company inquiries", () => {
  it("requires a name, valid email and message with bounded lengths", () => {
    expect(inquirySchema.safeParse(inquiry).success).toBe(true);
    for (const invalid of [{ name: " " }, { email: "wrong" }, { message: " " }, { message: "x".repeat(2001) }, { phone: "invalid" }]) {
      expect(inquirySchema.safeParse({ ...inquiry, ...invalid }).success).toBe(false);
    }
  });
  it("saves each inquiry before emailing the owner", async () => {
    const order: string[] = [];
    const notify = vi.fn(async () => { order.push("notify"); });
    expect(await processInquiry(inquiry, "submission-id", async () => { order.push("save"); return true; }, notify)).toEqual({ ok: true });
    expect(order).toEqual(["save", "notify"]);
    expect(notify).toHaveBeenCalledWith(inquiry, "submission-id");
  });
  it("never emails an inquiry that failed to save", async () => {
    const notify = vi.fn();
    expect(await processInquiry(inquiry, "id", async () => false, notify)).toEqual({ ok: false });
    expect(notify).not.toHaveBeenCalled();
  });
  it("stores a honeypot submission without emailing the owner", async () => {
    const notify = vi.fn();
    expect(await processInquiry({ ...inquiry, trap: "bot" }, "id", async () => true, notify)).toEqual({ ok: true });
    expect(notify).not.toHaveBeenCalled();
  });
});