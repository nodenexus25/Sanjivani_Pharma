import type { LucideIcon } from "lucide-react";

interface TrustPillarCardProps {
  icon: LucideIcon;
  title: string;
  description: string;
  variant?: "default" | "warm" | "sage";
}

export function TrustPillarCard({ icon: Icon, title, description, variant = "warm" }: TrustPillarCardProps) {
  const iconBg =
    variant === "warm"
      ? "bg-terracotta-400/10 text-terracotta-600"
      : variant === "sage"
      ? "bg-sage-400/15 text-forest-500"
      : "bg-brand-50 text-brand-800";

  return (
    <article className="rounded-[1.75rem] border border-cream-200 bg-surface p-7 transition-all duration-[450ms] ease-[cubic-bezier(0.22,1,0.36,1)] hover:-translate-y-1 hover:shadow-[0_28px_60px_-40px_rgba(192,122,79,0.18)]">
      <div className={`flex h-14 w-14 items-center justify-center rounded-2xl ${iconBg}`}>
        <Icon className="h-6 w-6" />
      </div>
      <h3 className="mt-6 font-editorial text-2xl font-semibold tracking-tight text-charcoal-800">{title}</h3>
      <p className="mt-3 text-sm leading-8 text-muted">{description}</p>
    </article>
  );
}
