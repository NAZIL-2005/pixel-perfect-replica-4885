import { createServerFn } from "@tanstack/react-start";
import { inquirySchema } from "./inquiry";

export const submitInquiry = createServerFn({ method: "POST" })
  .inputValidator(inquirySchema)
  .handler(async ({ data }) => {
    const { saveAndNotifyInquiry } = await import("./inquiry.server");
    return saveAndNotifyInquiry(data);
  });