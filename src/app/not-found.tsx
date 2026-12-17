import { Heading } from "@/components/primitives/heading";
import { Section } from "@/components/primitives/section";
import { SmartLink } from "@/components/primitives/smart-link";
import { Button } from "@/components/ui/button";
import { getSite } from "@/lib/data";

export default async function NotFound() {
  const site = await getSite();
  const { notFound: copy } = site.ui;

  return (
    <Section className="py-20 text-center">
      <p className="text-xs font-semibold tracking-[0.2em] text-highlight uppercase">
        {copy.eyebrow}
      </p>
      <Heading level={1} size="xl" className="mt-3">
        {copy.title}
      </Heading>
      <p className="mx-auto mt-3 max-w-md text-base text-muted-foreground">{copy.body}</p>
      <div className="mt-7 flex flex-wrap justify-center gap-3">
        <Button asChild>
          <SmartLink href="/">{copy.homeCta}</SmartLink>
        </Button>
        <Button asChild variant="outline">
          <SmartLink href="/listings">{copy.listingsCta}</SmartLink>
        </Button>
      </div>
    </Section>
  );
}
