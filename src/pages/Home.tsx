import { useEffect, useState } from "react";
import {
  ArrowUpRight,
  Building2,
  Droplets,
  Factory,
  HandHeart,
  ShieldCheck,
  Store,
  Truck,
  Warehouse,
} from "lucide-react";
import { Link } from "react-router-dom";
import { SectionHeading } from "@/components/common/SectionHeading";
import { StructuredData } from "@/components/common/StructuredData";
import { ProductCard } from "@/components/products/ProductCard";
import { TrustPillarCard } from "@/components/home/TrustPillarCard";
import {
  products,
  salesChannels,
  siteMeta,
  timeline,
  trustPillars,
  trustSignals,
} from "@/content/siteContent";
import { usePageMeta } from "@/hooks/usePageMeta";
import { cn } from "@/lib/utils";

const pillarIcons = [ShieldCheck, Droplets, HandHeart, Building2];
const pillarVariants: Array<"warm" | "sage"> = ["warm", "warm", "sage", "sage"];

const channelIcons: Record<string, typeof Store> = {
  retail: Store,
  wholesale: Warehouse,
  institutional: Truck,
};

const HOME_HERO_SLIDES = [
  "/images/home1.png",
];

export default function Home() {
  usePageMeta({
    title: "Sanjivani Pharma",
    description:
      "Explore Sanjivani Pharma's institutional product portfolio, plant credibility, and quality-led pharma presentation.",
  });

  const flagshipProduct = products.find((p) => p.tier === "flagship");
  const rdProducts = products.filter((p) => p.tier === "rd");
  const homeTimeline = timeline.filter((item) => item.year === "2021").map((item) => ({
    ...item,
    description:
      "Pharma Division R&D Plant was inaugurated by Hon'ble Shri. Shekharji Gaikwad So, Commissioner of Sugar on 7th July 2021.",
  }));

  const [activeSlide, setActiveSlide] = useState(0);
  useEffect(() => {
    const id = window.setInterval(() => {
      setActiveSlide((prev) => (prev + 1) % HOME_HERO_SLIDES.length);
    }, 4000);
    return () => window.clearInterval(id);
  }, []);

  return (
    <>
      <StructuredData
        data={{
          "@context": "https://schema.org",
          "@type": "Organization",
          name: siteMeta.name,
          slogan: siteMeta.tagline,
          description: siteMeta.parent,
          logo: siteMeta.logoImage,
          address: {
            "@type": "PostalAddress",
            addressLocality: "Kopargaon",
            addressRegion: "Maharashtra",
            addressCountry: "IN",
          },
        }}
      />

      {/* ============== HERO — Full Screen · 3-Image Static Slideshow · 4s Gap · No Text · No Overlay Styling ============== */}
      <section className="relative h-screen w-full overflow-hidden">
        {HOME_HERO_SLIDES.map((src, idx) => (
          <img
            key={src}
            src={src}
            alt={`Sanjivani Pharma — flagship banner ${idx + 1}`}
            className={
              "absolute inset-0 h-full w-full object-cover transition-opacity duration-[1000ms] ease-[cubic-bezier(0.22,1,0.36,1)]" +
              (activeSlide === idx ? " opacity-100" : " opacity-0")
            }
          />
        ))}
      </section>

      {/* ============== TRUST SIGNALS STRIP ============== */}
      <section className="border-y border-cream-200 bg-cream-50/80">
        <div className="mx-auto grid max-w-7xl grid-cols-2 gap-px bg-line/60 px-0 sm:grid-cols-4 sm:px-4 lg:px-8">
          {trustSignals.map((signal) => (
            <div key={signal.label} className="bg-cream-50 px-4 py-7 sm:px-6 lg:px-8">
              <p className="text-[10px] font-semibold uppercase tracking-[0.26em] text-terracotta-600 sm:text-xs">
                {signal.label}
              </p>
              <p className="mt-3 font-editorial text-lg font-semibold leading-snug text-charcoal-800 sm:text-xl lg:text-2xl">
                {signal.value}
              </p>
            </div>
          ))}
        </div>
      </section>

      {/* ============== FLAGSHIP PRODUCT — Balanced Card Grid ============== */}
      <section className="px-4 py-20 sm:px-6 lg:px-8 lg:py-28">
        <div className="mx-auto max-w-7xl">
          <div className="flex flex-col gap-6 lg:flex-row lg:items-end lg:justify-between">
            <SectionHeading
              eyebrow="Flagship Portfolio"
              title="Our flagship sanitizer range, presented with procurement clarity."
              description="The Sanjivani Hand Sanitizer range ships in verified pack sizes engineered for daily hygiene, institutional hygiene, and bulk procurement workflows."
              accent="terracotta"
            />
            <Link
              to="/products"
              className="group inline-flex h-12 w-fit items-center justify-center gap-2 rounded-full bg-terracotta-500 px-6 text-sm font-semibold text-white transition-all duration-[400ms] ease-[cubic-bezier(0.22,1,0.36,1)] hover:bg-terracotta-600 hover:shadow-[0_18px_40px_-16px_rgba(192,122,79,0.45)]"
            >
              Explore Full Range
              <span className="transition-transform duration-300 group-hover:translate-x-0.5">→</span>
            </Link>
          </div>

          {/* Flagship Portfolio — 3 equal cards · identical aspect-[5/4] image boxes for perfect image-size parity */}
          <div className="mt-14 grid gap-8 md:grid-cols-2 xl:grid-cols-3">
            {flagshipProduct ? (
              <article
                className="group flex flex-col overflow-hidden rounded-[1.5rem] border border-terracotta-400/25 bg-surface shadow-[0_24px_50px_-36px_rgba(192,122,79,0.22)] transition-all duration-[450ms] ease-[cubic-bezier(0.22,1,0.36,1)] hover:-translate-y-0.5 hover:shadow-[0_32px_60px_-36px_rgba(192,122,79,0.30)]"
              >
                <div className="relative flex aspect-[5/4] items-center justify-center border-b border-terracotta-400/15 bg-gradient-to-br from-cream-50 via-cream-100 to-cream-200 p-4 sm:p-5">
                  <div className="absolute left-4 top-4 inline-flex items-center gap-1.5 rounded-full bg-terracotta-500/10 px-2.5 py-1 backdrop-blur-sm">
                    <span className="text-[9px] font-semibold uppercase tracking-[0.18em] text-terracotta-600 sm:text-[10px]">
                      Flagship Product
                    </span>
                  </div>
                  <img
                    src="/images/products/sanitizer/All-products,.avif"
                    alt="Sanjivani Hand Sanitizer product range"
                    className="h-full w-full object-contain transition-transform duration-[500ms] ease-[cubic-bezier(0.22,1,0.36,1)] group-hover:scale-[1.04]"
                  />
                </div>
                <div className="flex flex-1 flex-col gap-4 p-5 sm:p-6">
                  <p className="text-[10px] font-semibold uppercase tracking-[0.24em] text-terracotta-600 sm:text-xs">
                    Ethanol-Based Hygiene Range
                  </p>
                  <h3 className="font-editorial text-2xl font-semibold leading-tight tracking-tight text-charcoal-800 sm:text-[1.65rem]">
                    Sanjivani Hand Sanitizer
                  </h3>
                  <p className="text-sm leading-7 text-muted line-clamp-4">
                    A specially formulated ethanol-based disinfectant effective against bacteria, fungi, and viruses. Instant drying with a non-sticky feel — suitable for hand use and disinfecting selected touch surfaces.
                  </p>
                  <ul className="space-y-1.5 text-sm text-muted">
                    <li className="flex gap-2">
                      <span className="mt-2 h-1.5 w-1.5 flex-shrink-0 rounded-full bg-terracotta-500" />
                      <span className="leading-6 line-clamp-2">Retail 90 ml · 180 ml · 200 ml · 500 ml · 1L · 5L</span>
                    </li>
                    <li className="flex gap-2">
                      <span className="mt-2 h-1.5 w-1.5 flex-shrink-0 rounded-full bg-terracotta-500" />
                      <span className="leading-6 line-clamp-2">Bulk 50L · 100L for institutions</span>
                    </li>
                  </ul>
                  <div className="mt-auto pt-2">
                    <Link
                      to="/products/hand-sanitizer"
                      className="inline-flex items-center gap-1.5 text-sm font-semibold text-terracotta-600 transition-colors duration-300 hover:text-terracotta-500"
                    >
                      View details
                      <ArrowUpRight className="h-4 w-4" />
                    </Link>
                  </div>
                </div>
              </article>
            ) : null}

            {rdProducts.map((product) => (
              <article
                key={product.slug}
                className="group flex flex-col overflow-hidden rounded-[1.5rem] border border-sage-500/25 bg-surface shadow-[0_24px_50px_-36px_rgba(109,138,102,0.18)] transition-all duration-[450ms] ease-[cubic-bezier(0.22,1,0.36,1)] hover:-translate-y-0.5 hover:shadow-[0_32px_60px_-36px_rgba(109,138,102,0.25)]"
              >
                <div className="relative flex aspect-[5/4] items-center justify-center border-b border-sage-500/15 bg-gradient-to-br from-cream-50 via-[#eef2ec] to-[#e0e7dc] p-4 sm:p-5">
                  <div className="absolute left-4 top-4 inline-flex items-center gap-1.5 rounded-full bg-forest-500/10 px-2.5 py-1 backdrop-blur-sm">
                    <span className="text-[9px] font-semibold uppercase tracking-[0.18em] text-forest-500 sm:text-[10px]">
                      R&amp;D Pipeline
                    </span>
                  </div>
                  <img
                    src={product.image}
                    alt={product.name}
                    className="h-full w-full object-contain transition-transform duration-[500ms] ease-[cubic-bezier(0.22,1,0.36,1)] group-hover:scale-[1.04]"
                  />
                </div>
                <div className="flex flex-1 flex-col gap-4 p-5 sm:p-6">
                  <p className="text-[10px] font-semibold uppercase tracking-[0.24em] text-forest-500 sm:text-xs">
                    Core Pharma Formulation
                  </p>
                  <h3 className="font-editorial text-2xl font-semibold leading-tight tracking-tight text-charcoal-800 sm:text-[1.65rem]">
                    {product.name}
                  </h3>
                  <p className="text-sm leading-7 text-muted line-clamp-4">
                    {product.shortDescription}
                  </p>
                  <ul className="space-y-1.5 text-sm text-muted">
                    {product.keyHighlights.slice(0, 2).map((highlight) => (
                      <li key={highlight} className="flex gap-2">
                        <span className="mt-2 h-1.5 w-1.5 flex-shrink-0 rounded-full bg-sage-500" />
                        <span className="leading-6 line-clamp-2">{highlight}</span>
                      </li>
                    ))}
                  </ul>
                  <div className="mt-auto pt-2">
                    <Link
                      to={`/products/${product.slug}`}
                      className="inline-flex items-center gap-1.5 text-sm font-semibold text-forest-500 transition-colors duration-300 hover:text-forest-600"
                    >
                      View details
                      <ArrowUpRight className="h-4 w-4" />
                    </Link>
                  </div>
                </div>
              </article>
            ))}

            {flagshipProduct ? (
              <article
                className="group flex flex-col overflow-hidden rounded-[1.5rem] border border-terracotta-400/25 bg-surface shadow-[0_24px_50px_-36px_rgba(192,122,79,0.22)] transition-all duration-[450ms] ease-[cubic-bezier(0.22,1,0.36,1)] hover:-translate-y-0.5 hover:shadow-[0_32px_60px_-36px_rgba(192,122,79,0.30)]"
              >
                <div className="relative flex aspect-[5/4] items-center justify-center border-b border-terracotta-400/15 bg-gradient-to-br from-cream-50 via-cream-100 to-cream-200 p-4 sm:p-5">
                  <div className="absolute left-4 top-4 inline-flex items-center gap-1.5 rounded-full bg-terracotta-500/10 px-2.5 py-1 backdrop-blur-sm">
                    <span className="text-[9px] font-semibold uppercase tracking-[0.18em] text-terracotta-600 sm:text-[10px]">
                      Pack Spectrum
                    </span>
                  </div>
                  <img
                    src="/images/products/sanitizer/All-products,.avif"
                    alt="Sanjivani sanitizer full product range"
                    className="h-full w-full object-contain transition-transform duration-[500ms] ease-[cubic-bezier(0.22,1,0.36,1)] group-hover:scale-[1.04]"
                  />
                </div>
                <div className="flex flex-1 flex-col gap-4 p-5 sm:p-6">
                  <p className="text-[10px] font-semibold uppercase tracking-[0.24em] text-terracotta-600 sm:text-xs">
                    The Complete Range
                  </p>
                  <h3 className="font-editorial text-2xl font-semibold leading-tight tracking-tight text-charcoal-800 sm:text-[1.65rem]">
                    6 retail packs + bulk drums
                  </h3>
                  <p className="text-sm leading-7 text-muted line-clamp-4">
                    From pocket-sized 90 ml bottles through 5 litre institutional packs, plus 50L &amp; 100L drums for wholesale and institutional supply — one family, every channel.
                  </p>
                  <ul className="space-y-1.5 text-sm text-muted">
                    <li className="flex gap-2">
                      <span className="mt-2 h-1.5 w-1.5 flex-shrink-0 rounded-full bg-terracotta-500" />
                      <span className="leading-6 line-clamp-2">90 ml · 180 ml · 200 ml · 500 ml · 1L · 5L retail</span>
                    </li>
                    <li className="flex gap-2">
                      <span className="mt-2 h-1.5 w-1.5 flex-shrink-0 rounded-full bg-terracotta-500" />
                      <span className="leading-6 line-clamp-2">50L · 100L drums for wholesale &amp; institutions</span>
                    </li>
                  </ul>
                  <div className="mt-auto pt-2">
                    <Link
                      to="/products"
                      className="inline-flex items-center gap-1.5 text-sm font-semibold text-terracotta-600 transition-colors duration-300 hover:text-terracotta-500"
                    >
                      Explore range
                      <ArrowUpRight className="h-4 w-4" />
                    </Link>
                  </div>
                </div>
              </article>
            ) : null}
          </div>
        </div>
      </section>

      {/* ============== TRUST PILLARS ============== */}
      <section className="border-y border-cream-200 bg-cream-100/60 px-4 py-20 sm:px-6 lg:px-8 lg:py-28">
        <div className="mx-auto max-w-7xl">
          <SectionHeading
            eyebrow="Why Choose Us"
            title="Trust signals shaped for healthcare-facing buyers."
            description="Each message block is framed as a verifiable positioning cue rather than loose brand language, helping the site feel more institutional and less promotional."
            align="center"
          />
          <div className="mt-12 grid gap-6 md:grid-cols-2 xl:grid-cols-4">
            {trustPillars.map((pillar, index) => (
              <TrustPillarCard
                key={pillar.key}
                icon={pillarIcons[index]}
                title={pillar.title}
                description={pillar.description}
                variant={pillarVariants[index]}
              />
            ))}
          </div>
        </div>
      </section>

      {/* ============== RETAIL · WHOLESALE · INSTITUTIONAL ============== */}
      <section className="px-4 py-20 sm:px-6 lg:px-8 lg:py-28">
        <div className="mx-auto max-w-7xl">
          <SectionHeading
            eyebrow="Sales Channels"
            title="Medicines & hygiene products — Retail, Wholesale & Institutional."
            description="Sanjivani Pharma serves every tier of the pharma supply chain. From single-unit retail packs to bulk institutional drums, our distribution is built for pharmacies, stockists, hospitals, and campus facilities."
            accent="terracotta"
          />

          <div className="mt-14 grid gap-7 md:grid-cols-3">
            {salesChannels.map((channel, idx) => {
              const Icon = channelIcons[channel.key] ?? Store;
              return (
                <article
                  key={channel.key}
                  className={cn(
                    "group relative overflow-hidden border p-7 transition-all duration-[500ms] ease-[cubic-bezier(0.22,1,0.36,1)] hover:-translate-y-1 rounded-[1.5rem]",
                    idx === 0
                      ? "border-terracotta-400/25 bg-[linear-gradient(170deg,#ffffff_0%,#FBFAF6_100%)] hover:shadow-[0_36px_80px_-40px_rgba(192,122,79,0.28)]"
                      : idx === 1
                      ? "border-sage-500/25 bg-[linear-gradient(170deg,#ffffff_0%,#F8FAF7_100%)] hover:shadow-[0_36px_80px_-40px_rgba(109,138,102,0.28)]"
                      : "border-brand-300/25 bg-[linear-gradient(170deg,#ffffff_0%,#F6FAFC_100%)] hover:shadow-[0_36px_80px_-40px_rgba(45,132,166,0.22)]",
                  )}
                >
                  <div
                    className={cn(
                      "mb-6 inline-flex h-12 w-12 items-center justify-center rounded-2xl",
                      idx === 0
                        ? "bg-terracotta-400/12 text-terracotta-600"
                        : idx === 1
                        ? "bg-sage-400/15 text-forest-500"
                        : "bg-brand-100 text-brand-700",
                    )}
                  >
                    <Icon className="h-5 w-5" />
                  </div>

                  <p
                    className={cn(
                      "text-[10px] font-semibold uppercase tracking-[0.3em]",
                      idx === 0
                        ? "text-terracotta-600"
                        : idx === 1
                        ? "text-forest-500"
                        : "text-brand-700",
                    )}
                  >
                    Channel · {String(idx + 1).padStart(2, "0")}
                  </p>

                  <h3 className="mt-3 font-editorial text-2xl font-semibold tracking-tight text-charcoal-800 sm:text-[1.75rem]">
                    {channel.title}
                  </h3>
                  <p className="mt-2.5 text-sm leading-7 text-muted">{channel.description}</p>

                  <div className="mt-5 space-y-2 border-t border-line pt-5">
                    {channel.offerings.map((item) => (
                      <div key={item} className="flex items-start gap-2.5">
                        <span
                          className={cn(
                            "mt-2.5 h-1.5 w-1.5 flex-shrink-0 rounded-full",
                            idx === 0
                              ? "bg-terracotta-500"
                              : idx === 1
                              ? "bg-sage-500"
                              : "bg-brand-500",
                          )}
                        />
                        <span className="text-sm leading-7 text-charcoal-700">{item}</span>
                      </div>
                    ))}
                  </div>
                </article>
              );
            })}
          </div>
        </div>
      </section>

      {/* ============== TIMELINE — Alternating Text · Image ============== */}
      <section className="border-y border-cream-200 bg-[linear-gradient(180deg,#FBFAF6_0%,#F8F7F2_100%)] px-4 py-20 sm:px-6 lg:px-8 lg:py-28">
        <div className="mx-auto max-w-7xl">
          <SectionHeading
            eyebrow="Our Journey"
            title="Six decades of Sanjivani Group heritage, now serving pharma."
            description="From the cooperative movement's founding on the banks of the Godavari to today's pharma-grade manufacturing, each milestone is anchored to a specific moment — text then image, image then text."
            align="center"
          />

          <div className="mt-16 space-y-20 sm:space-y-24 lg:space-y-28">
            {homeTimeline.map((item, idx) => {
              const isReversed = idx % 2 === 1;
              const accent =
                idx === 0 ? "terracotta" : idx === 1 ? "sage" : "brand";

              return (
                <div
                  key={item.title}
                  className={cn(
                    "grid items-center gap-8 lg:grid-cols-2 lg:gap-14",
                    isReversed && "[&>*:first-child]:order-2 [&>*:last-child]:order-1",
                  )}
                >
                  {/* TEXT COLUMN */}
                  <div className="space-y-5">
                    <div className="inline-flex items-center gap-3">
                      <Factory
                        className={cn(
                          "h-5 w-5",
                          accent === "terracotta"
                            ? "text-terracotta-600"
                            : accent === "sage"
                            ? "text-sage-500"
                            : "text-brand-600",
                        )}
                      />
                      <p
                        className={cn(
                          "text-xs font-semibold uppercase tracking-[0.26em]",
                          accent === "terracotta"
                            ? "text-terracotta-600"
                            : accent === "sage"
                            ? "text-forest-500"
                            : "text-brand-700",
                        )}
                      >
                        Milestone · {item.year}
                      </p>
                    </div>
                    <h3 className="font-editorial text-3xl font-semibold leading-[1.1] tracking-tight text-charcoal-800 sm:text-4xl lg:text-[2.5rem]">
                      {item.title}
                    </h3>
                    <p className="max-w-xl text-base leading-8 text-muted sm:text-[1.02rem]">
                      {item.description}
                    </p>
                  </div>

                  {/* IMAGE COLUMN — flat raw image, no card border/shadow, cinematic widescreen · height +40% */}
                  <div className="overflow-hidden">
                    <div className="w-full overflow-hidden">
                      <img
                        src={item.image}
                        alt={item.title}
                        className="h-full w-full aspect-[40/21] object-cover lg:aspect-[16/7]"
                        loading="lazy"
                      />
                    </div>
                  </div>
                </div>
              );
            })}
          </div>
        </div>
      </section>

      {/* ============== FINAL CTA ============== */}
      <section className="px-4 pb-20 pt-6 sm:px-6 lg:px-8 lg:pb-28">
        <div className="mx-auto max-w-7xl">
          <div className="relative overflow-hidden rounded-[1.5rem] border border-terracotta-400/20 bg-[linear-gradient(135deg,#FBFAF6_0%,#F1EDE3_50%,#F8FAF7_100%)] p-8 shadow-[0_30px_70px_-40px_rgba(192,122,79,0.22)] lg:p-12">
            <div className="absolute right-0 top-0 h-72 w-72 translate-x-24 -translate-y-24 rounded-full bg-terracotta-400/8 blur-3xl" />
            <div className="absolute bottom-0 left-0 h-72 w-72 -translate-x-24 translate-y-24 rounded-full bg-sage-400/10 blur-3xl" />

            <div className="relative flex flex-col gap-8 lg:flex-row lg:items-center lg:justify-between">
              <div className="max-w-2xl space-y-4">
                <p className="text-xs font-semibold uppercase tracking-[0.32em] text-terracotta-600">
                  Bulk · Wholesale · Institutional Orders
                </p>
                <h2 className="font-editorial text-4xl font-semibold leading-[1.1] tracking-tight text-charcoal-800 sm:text-5xl">
                  Ready to support procurement — from sanitizer cartons to pipeline product enquiries.
                </h2>
                <p className="max-w-xl text-base leading-8 text-muted">
                  Reach out to discuss retail listing, wholesale terms, stockist onboarding, or institutional bulk requirements for the current sanitizer range and upcoming pharma portfolio.
                </p>
              </div>
              <div className="flex flex-col gap-3 sm:flex-row lg:flex-col xl:flex-row">
                <Link
                  to="/contact"
                  className="inline-flex h-12 items-center justify-center gap-2 rounded-full bg-terracotta-500 px-6 text-sm font-semibold text-white transition-all duration-[400ms] ease-[cubic-bezier(0.22,1,0.36,1)] hover:bg-terracotta-600 hover:shadow-[0_18px_40px_-16px_rgba(192,122,79,0.45)]"
                >
                  Start an enquiry
                </Link>
                <Link
                  to="/products"
                  className="inline-flex h-12 items-center justify-center gap-2 rounded-full border border-charcoal-800/10 bg-white/60 px-6 text-sm font-semibold text-charcoal-800 transition-all duration-[400ms] ease-[cubic-bezier(0.22,1,0.36,1)] hover:border-charcoal-800/25 hover:bg-white"
                >
                  View all products
                </Link>
              </div>
            </div>
          </div>
        </div>
      </section>
    </>
  );
}
