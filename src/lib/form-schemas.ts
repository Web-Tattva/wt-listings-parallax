/**
 * zod schemas for form input.
 *
 * Client components (forms) import from here (via lazy-resolver), not from ./schema.ts:
 * importing schema.ts would bundle every content schema into the browser on page load.
 */
import { z } from "zod";

import type { UiStrings } from "./schema";

export type FormErrorCode = keyof UiStrings["form"]["errors"];
const err = (code: FormErrorCode) => ({ error: code });

export const contactFormSchema = z.object({
  name: z.string().trim().min(1, err("required")).min(2, err("tooShort")).max(80, err("tooLong")),
  phone: z
    .string()
    .trim()
    .min(1, err("required"))
    .regex(/^\+?[\d\s\-()]{7,20}$/, err("invalidPhone")),
  email: z.union([z.literal(""), z.email(err("invalidEmail")).max(120, err("tooLong"))]),
  listing: z.string().trim().max(120, err("tooLong")),
  message: z.string().trim().min(1, err("required")).min(10, err("tooShort")).max(2000, err("tooLong")),
  consent: z.boolean().refine((v) => v, err("consent")),
  /** Honeypot: real users never fill this hidden field. */
  company: z.string().max(0).optional(),
});

export type ContactFormInput = z.input<typeof contactFormSchema>;
export type ContactFormValues = z.output<typeof contactFormSchema>;

export type FormKind = "contact";
export type SubmitFormResult =
  | { ok: true; reference: string }
  | { ok: false; error: "invalid" | "network" };
