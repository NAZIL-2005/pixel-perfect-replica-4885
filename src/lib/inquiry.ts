import { z } from "zod";

export const inquirySchema = z.object({
  name: z.string().trim().min(1, "Enter your name").max(100),
  email: z.string().trim().email("Enter a valid email").max(255),
  phone: z.string().trim().max(30).refine((v) => !v || /^[+\d][\d\s()-]{6,29}$/.test(v), "Enter a valid phone number"),
  company: z.string().trim().max(150),
  message: z.string().trim().min(1, "Enter your message").max(2000),
  trap: z.string().max(200).default(""),
});

export type InquiryInput = z.infer<typeof inquirySchema>;

/** Save before notifying so a notification failure never loses the inquiry. */
export async function processInquiry(
  data: InquiryInput,
  id: string,
  save: (row: InquiryInput & { id: string }) => Promise<boolean>,
  notify: (data: InquiryInput, id: string) => Promise<unknown>,
) {
  if (!await save({ ...data, id })) return { ok: false as const };
  if (!data.trap) await notify(data, id);
  return { ok: true as const };
}