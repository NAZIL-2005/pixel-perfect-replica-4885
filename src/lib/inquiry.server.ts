import { notifyOwner } from "@lovable.dev/email-js";
import { processInquiry, type InquiryInput } from "./inquiry";

export async function saveAndNotifyInquiry(data: InquiryInput) {
  const { supabaseAdmin } = await import("@/integrations/supabase/client.server");
  const id = crypto.randomUUID();
  return processInquiry(data, id, async (row) => {
    const { error } = await supabaseAdmin.from("contact_submissions").insert(row);
    if (error) console.error("Inquiry could not be saved:", error.code);
    return !error;
  }, async (input, submissionId) => {
    await notifyOwner({
      subject: "New NouNAZ website inquiry",
      text: `Name: ${input.name}\nEmail: ${input.email}\nPhone: ${input.phone || "Not provided"}\nCompany: ${input.company || "General group inquiry"}\n\n${input.message}`,
      replyTo: input.email,
    }, {
      apiKey: process.env["LOVABLE_API_KEY"],
      idempotencyKey: `nounaz-inquiry-${submissionId}`,
    });
  });
}