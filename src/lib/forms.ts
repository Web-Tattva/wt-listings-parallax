/**
 * Form submission. Client-safe: never import data.ts or content JSON here.
 */
import type { ContactFormInput, FormKind, SubmitFormResult } from "./form-schemas";

function mockReference(): string {
  const code = Math.random().toString(36).slice(2, 7).toUpperCase();
  return `TRV-${code}`;
}

export async function submitForm(
  kind: FormKind,
  input: ContactFormInput,
  endpoint: string,
): Promise<SubmitFormResult> {
  const { contactFormSchema } = await import("./form-schemas");
  const parsed = contactFormSchema.safeParse(input);
  if (!parsed.success) return { ok: false, error: "invalid" };

  const { company, ...values } = parsed.data;
  if (company) return { ok: true, reference: mockReference() };

  if (!endpoint) {
    if (process.env.NODE_ENV !== "production") {
      console.info(`[submitForm stub] ${kind}`, values);
    }
    await new Promise((resolve) => setTimeout(resolve, 450));
    return { ok: true, reference: mockReference() };
  }

  try {
    const res = await fetch(endpoint, {
      method: "POST",
      headers: { "Content-Type": "application/json", Accept: "application/json" },
      body: JSON.stringify({ form: kind, ...values }),
    });
    if (!res.ok) return { ok: false, error: "network" };
    return { ok: true, reference: mockReference() };
  } catch {
    return { ok: false, error: "network" };
  }
}
