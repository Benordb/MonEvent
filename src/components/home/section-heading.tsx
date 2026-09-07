type SectionHeadingProps = {
  eyebrow: string;
  title: string;
  description?: string;
  align?: "left" | "center";
  index?: string;
};

export function SectionHeading({
  eyebrow,
  title,
  description,
  align = "left",
  index,
}: SectionHeadingProps) {
  const alignment =
    align === "center"
      ? "mx-auto max-w-3xl text-center"
      : "max-w-2xl text-left";

  return (
    <div className={alignment}>
      <div
        className={[
          "flex items-center gap-3 text-xs font-medium uppercase tracking-[0.32em] text-muted",
          align === "center" ? "justify-center" : "",
        ].join(" ")}
      >
        {index ? (
          <span className="editorial-index text-accent">{index}</span>
        ) : null}
        <span className="h-px w-8 bg-line" aria-hidden="true" />
        <p>{eyebrow}</p>
      </div>
      <h2 className="mt-5 text-balance font-display text-4xl leading-[0.98] tracking-tight text-foreground sm:text-5xl lg:text-6xl">
        {title}
      </h2>
      {description ? (
        <p className="mt-5 text-base leading-8 text-muted sm:text-lg">
          {description}
        </p>
      ) : null}
    </div>
  );
}
