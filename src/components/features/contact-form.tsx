"use client";

import { useState } from "react";
import { useForm } from "react-hook-form";

import { CheckboxField, SelectField, TextareaField, TextField } from "@/components/forms/fields";
import { Icon } from "@/components/primitives/icon";
import { SmartLink } from "@/components/primitives/smart-link";
import { Button } from "@/components/ui/button";
import type { ContactFormInput } from "@/lib/form-schemas";
import { submitForm } from "@/lib/forms";
import { lazyZodResolver } from "@/lib/lazy-resolver";
import type { UiStrings } from "@/lib/schema";

type ListingOption = { slug: string; title: string };

type ContactFormProps = {
  copy: UiStrings["form"];
  listings: ListingOption[];
  defaultListing?: string;
  privacyHref: string | null;
  endpoint: string;
};

export function ContactForm({
  copy,
  listings,
  defaultListing = "",
  privacyHref,
  endpoint,
}: ContactFormProps) {
  const [status, setStatus] = useState<"idle" | "sent" | "error">("idle");
  const [reference, setReference] = useState<string>("");

  const {
    register,
    control,
    handleSubmit,
    reset,
    formState: { isSubmitting },
  } = useForm<ContactFormInput>({
    resolver: lazyZodResolver("contact"),
    defaultValues: {
      name: "",
      phone: "",
      email: "",
      listing: defaultListing,
      message: "",
      consent: false,
      company: "",
    },
  });

  async function onSubmit(values: ContactFormInput) {
    setStatus("idle");
    const result = await submitForm("contact", values, endpoint);
    if (result.ok) {
      setReference(result.reference);
      setStatus("sent");
      reset({ ...values, name: "", phone: "", email: "", message: "", consent: false });
    } else {
      setStatus("error");
    }
  }

  if (status === "sent") {
    return (
      <div className="rounded-xl border border-border bg-card p-6 text-center shadow-sm">
        <div className="mx-auto flex h-12 w-12 items-center justify-center rounded-full bg-accent text-accent-foreground">
          <Icon name="circle-check" className="h-6 w-6" />
        </div>
        <h3 className="mt-4 font-heading text-xl font-bold text-foreground">{copy.successTitle}</h3>
        <p className="mt-2 text-sm text-muted-foreground">{copy.successBody}</p>
        {reference ? (
          <p className="mt-3 text-xs font-semibold text-primary">
            {copy.referenceLabel}: {reference}
          </p>
        ) : null}
        <Button type="button" variant="outline" className="mt-5" onClick={() => setStatus("idle")}>
          {copy.sendAnother}
        </Button>
      </div>
    );
  }

  return (
    <form
      onSubmit={handleSubmit(onSubmit)}
      noValidate
      className="space-y-4 rounded-xl border border-border bg-card p-5 shadow-sm sm:p-6"
    >
      {/* Honeypot */}
      <input
        type="text"
        tabIndex={-1}
        autoComplete="off"
        aria-hidden="true"
        className="hidden"
        {...register("company")}
      />

      <div className="grid gap-4 sm:grid-cols-2">
        <TextField
          control={control}
          name="name"
          label={copy.nameLabel}
          placeholder={copy.namePlaceholder}
          autoComplete="name"
          errorMessages={copy.errors}
        />
        <TextField
          control={control}
          name="phone"
          type="tel"
          inputMode="tel"
          label={copy.phoneLabel}
          placeholder={copy.phonePlaceholder}
          autoComplete="tel"
          errorMessages={copy.errors}
        />
      </div>

      <div className="grid gap-4 sm:grid-cols-2">
        <TextField
          control={control}
          name="email"
          type="email"
          inputMode="email"
          label={copy.emailLabel}
          placeholder={copy.emailPlaceholder}
          autoComplete="email"
          errorMessages={copy.errors}
        />
        <SelectField
          control={control}
          name="listing"
          label={copy.listingLabel}
          emptyLabel={copy.listingNone}
          options={listings.map((item) => ({ value: item.slug, label: item.title }))}
          errorMessages={copy.errors}
        />
      </div>

      <TextareaField
        control={control}
        name="message"
        label={copy.messageLabel}
        placeholder={copy.messagePlaceholder}
        rows={4}
        errorMessages={copy.errors}
      />

      <CheckboxField
        control={control}
        name="consent"
        errorMessages={copy.errors}
        label={
          <span>
            {copy.consentPrefix}{" "}
            {privacyHref ? (
              <SmartLink href={privacyHref} className="font-medium text-primary underline">
                {copy.consentLink}
              </SmartLink>
            ) : (
              copy.consentLink
            )}
          </span>
        }
      />

      {status === "error" ? (
        <p role="alert" className="text-xs font-medium text-destructive">
          {copy.errors.submitFailed}
        </p>
      ) : null}

      <Button type="submit" size="lg" disabled={isSubmitting} className="w-full sm:w-auto">
        {isSubmitting ? copy.submitting : copy.submit}
      </Button>
    </form>
  );
}
