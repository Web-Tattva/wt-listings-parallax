import { Heading } from "@/components/primitives/heading";

type SectionHeaderProps = {
  id: string;
  eyebrow?: string;
  title: string;
  subtitle?: string;
};

export function SectionHeader({ id, eyebrow, title, subtitle }: SectionHeaderProps) {
  return (
    <div className="max-w-2xl">
      {eyebrow ? (
        <p className="text-xs font-semibold tracking-[0.18em] text-highlight uppercase">
          {eyebrow}
        </p>
      ) : null}
      <Heading id={id} level={2} size="lg" className={eyebrow ? "mt-2" : undefined}>
        {title}
      </Heading>
      {subtitle ? (
        <p className="mt-2.5 text-base leading-relaxed text-muted-foreground">{subtitle}</p>
      ) : null}
    </div>
  );
}
