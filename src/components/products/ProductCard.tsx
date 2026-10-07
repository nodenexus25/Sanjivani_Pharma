import { ArrowUpRight, FlaskConical, Award } from "lucide-react";
import { Link } from "react-router-dom";
import { cn } from "@/lib/utils";
import type { ProductContent } from "@/content/siteContent";

interface ProductCardProps {
  product: ProductContent;
  layout?: "default" | "hero" | "compact";
}

export function ProductCard({ product, layout = "default" }: ProductCardProps) {
  const isFlagship = product.tier === "flagship";
  const isRD = product.tier === "rd";

  const eyebrowLabel = isFlagship ? "Flagship Product" : isRD ? "R&D Pipeline" : "Portfolio";

  return (
    <article
      className={cn(
        "group flex flex-col overflow-hidden border bg-surface transition-all duration-[450ms] ease-[cubic-bezier(0.22,1,0.36,1)] hover:-translate-y-0.5",
        isFlagship
          ? "border-terracotta-400/25 rounded-[1.5rem] shadow-[0_24px_50px_-36px_rgba(192,122,79,0.22)] hover:shadow-[0_32px_60px_-36px_rgba(192,122,79,0.30)]"
          : isRD
          ? "border-sage-500/25 rounded-[1.5rem] shadow-[0_24px_50px_-36px_rgba(109,138,102,0.18)] hover:shadow-[0_32px_60px_-36px_rgba(109,138,102,0.25)]"
          : "border-line rounded-[1.5rem] shadow-[0_20px_45px_-36px_rgba(8,39,59,0.16)]",
        layout === "hero" && "sm:flex-row sm:gap-0 sm:rounded-[1.75rem]",
      )}
    >
      <div
        className={cn(
          "relative flex items-center justify-center border-b bg-gradient-to-br transition-all duration-400",
          isFlagship
            ? "from-cream-50 via-cream-100 to-cream-200 border-terracotta-400/15"
            : isRD
            ? "from-cream-50 via-[#eef2ec] to-[#e0e7dc] border-sage-500/15"
            : "from-[#f7fbfd] via-[#f2f7fa] to-[#edf4f8] border-brand-100",
          layout === "hero"
            ? "sm:w-[42%] sm:shrink-0 sm:border-b-0 sm:border-r p-5"
            : layout === "default"
            ? "aspect-[5/4] p-4 sm:p-5"
            : "aspect-[4/3] p-2.5 sm:p-3",
        )}
      >
        {isFlagship ? (
          <div
            className={cn(
              "absolute inline-flex items-center gap-1.5 rounded-full bg-terracotta-500/10 px-2 py-0.5 backdrop-blur-sm",
              layout === "compact" ? "left-2 top-2" : "left-3 top-3 sm:left-4 sm:top-4",
            )}
          >
            <Award className={cn("text-terracotta-500", layout === "compact" ? "h-2.5 w-2.5" : "h-3 w-3")} />
            <span
              className={cn(
                "font-semibold uppercase tracking-[0.18em] text-terracotta-600",
                layout === "compact" ? "text-[8px] sm:text-[9px]" : "text-[9px] sm:text-[10px]",
              )}
            >
              Flagship
            </span>
          </div>
        ) : isRD ? (
          <div
            className={cn(
              "absolute inline-flex items-center gap-1.5 rounded-full bg-forest-500/10 px-2 py-0.5 backdrop-blur-sm",
              layout === "compact" ? "left-2 top-2" : "left-3 top-3 sm:left-4 sm:top-4",
            )}
          >
            <FlaskConical className={cn("text-forest-500", layout === "compact" ? "h-2.5 w-2.5" : "h-3 w-3")} />
            <span
              className={cn(
                "font-semibold uppercase tracking-[0.18em] text-forest-500",
                layout === "compact" ? "text-[8px] sm:text-[9px]" : "text-[9px] sm:text-[10px]",
              )}
            >
              In R&amp;D
            </span>
          </div>
        ) : null}
        <img
          src={product.image}
          alt={product.name}
          className={cn(
            "h-full w-full object-contain transition-transform duration-[500ms] ease-[cubic-bezier(0.22,1,0.36,1)] group-hover:scale-[1.04]",
            layout === "hero" && "sm:max-h-[260px]",
          )}
        />
      </div>

      <div
        className={cn(
          "flex flex-1 flex-col",
          layout === "compact" ? "gap-2 p-3 sm:p-3.5" : "gap-4 p-5 sm:p-6",
        )}
      >
        <div className={cn("flex flex-col", layout === "compact" ? "gap-1" : "gap-2")}>
          <p
            className={cn(
              "font-semibold uppercase tracking-[0.24em]",
              layout === "compact" ? "text-[9px] sm:text-[10px]" : "text-[10px] sm:text-xs",
              isFlagship ? "text-terracotta-600" : isRD ? "text-forest-500" : "text-brand-700",
            )}
          >
            {eyebrowLabel}
          </p>
          <h3
            className={cn(
              "font-editorial font-semibold leading-tight tracking-tight text-charcoal-800",
              layout === "compact" ? "text-base sm:text-lg" : "text-2xl sm:text-[1.65rem]",
            )}
          >
            {product.name}
          </h3>
          <p
            className={cn(
              "leading-relaxed text-muted line-clamp-3",
              layout === "compact" ? "text-[11px] sm:text-xs" : "text-sm",
            )}
          >
            {product.shortDescription}
          </p>
        </div>

        {layout !== "compact" ? (
          <ul className="space-y-1.5 text-sm text-muted">
            {product.keyHighlights.slice(0, 3).map((highlight) => (
              <li key={highlight} className="flex gap-2">
                <span
                  className={cn(
                    "mt-2 h-1.5 w-1.5 flex-shrink-0 rounded-full",
                    isFlagship ? "bg-terracotta-500" : isRD ? "bg-sage-500" : "bg-brand-600",
                  )}
                />
                <span className="leading-6 line-clamp-2">{highlight}</span>
              </li>
            ))}
          </ul>
        ) : null}

        <div className={cn("mt-auto", layout === "compact" ? "pt-0.5" : "pt-2")}>
          <Link
            to={`/products/${product.slug}`}
            className={cn(
              "inline-flex items-center gap-1.5 font-semibold transition-colors duration-300",
              layout === "compact" ? "text-[11px] sm:text-xs" : "text-sm",
              isFlagship
                ? "text-terracotta-600 hover:text-terracotta-500"
                : isRD
                ? "text-forest-500 hover:text-forest-600"
                : "text-brand-800 hover:text-brand-950",
            )}
          >
            View details
            <ArrowUpRight className={layout === "compact" ? "h-3 w-3" : "h-4 w-4"} />
          </Link>
        </div>
      </div>
    </article>
  );
}
