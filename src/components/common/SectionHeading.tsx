interface SectionHeadingProps {
  eyebrow: string;
  title: string;
  description: string;
  align?: "left" | "center";
  accent?: "default" | "terracotta" | "sage";
}

export function SectionHeading({ eyebrow, title, description, align = "left", accent = "default" }: SectionHeadingProps) {
  const eyebrowColor =
    accent === "terracotta"
      ? "text-terracotta-600"
      : accent === "sage"
      ? "text-forest-500"
      : "text-terracotta-600";

  return (
    <div className={`max-w-3xl space-y-4 ${align === "center" ? "mx-auto text-center" : ""}`}>
      <p className={`text-xs font-semibold uppercase tracking-[0.3em] ${eyebrowColor}`}>{eyebrow}</p>
      <h2 className="font-editorial text-4xl font-semibold tracking-tight text-charcoal-800 sm:text-5xl">{title}</h2>
      <p className={`text-base leading-8 text-muted ${align === "center" ? "mx-auto max-w-2xl" : ""}`}>{description}</p>
    </div>
  );
}
