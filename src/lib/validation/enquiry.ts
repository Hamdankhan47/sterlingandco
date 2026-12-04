import { z } from "zod";

export const enquirySchema = z.object({
  fullName: z.string().trim().min(2).max(100),
  businessName: z.string().trim().min(2).max(150),
  businessEmail: z.string().trim().email().max(254),
  telephone: z
    .string()
    .trim()
    .max(30)
    .optional()
    .refine(
      (value) => !value || /^[+\d\s().-]{7,30}$/.test(value),
      "Enter a valid telephone number",
    ),
  businessType: z.string().trim().min(2).max(150),
  service: z.string().trim().min(2).max(150),
  requirements: z.string().trim().min(10).max(5000),
  preferredContactMethod: z.enum(["Email", "Telephone"]),
  website: z.string().max(100).optional(),
});

export type EnquiryInput = z.infer<typeof enquirySchema>;
