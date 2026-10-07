import { ArrowUpRight } from "lucide-react";
import { Link } from "react-router-dom";
import { PageHero } from "@/components/common/PageHero";
import { SectionHeading } from "@/components/common/SectionHeading";
import { products, siteMeta } from "@/content/siteContent";
import { usePageMeta } from "@/hooks/usePageMeta";

export default function Products() {
  const sanitizerProduct = products.find((product) => product.slug === "hand-sanitizer");
  const retailVariants = sanitizerProduct?.variants.filter((variant) => variant.category !== "bulk") ?? [];
  const bulkVariants = sanitizerProduct?.variants.filter((variant) => variant.category === "bulk") ?? [];

  usePageMeta({
    title: "Products | Sanjivani Pharma",
    description: "Explore Sanjivani Pharma's flagship hand sanitizer with full pack-size pricing, plus the broader pharma product portfolio for institutional enquiries.",
  });

  return (
    <>
      <PageHero
        eyebrow="Products"
        title="A focused portfolio presented with stronger commercial clarity."
        description="The products section now presents the Sanjivani Hand Sanitizer range with real pack sizes and pricing, while keeping the overall product architecture ready for future additions."
        image={siteMeta.heroImage}
        primaryAction={{ label: "Contact for Supply", href: "/contact" }}
        secondaryAction={{ label: "About the Plant", href: "/about" }}
      />

      <section className="px-4 py-24 sm:px-6 lg:px-8 lg:py-32">
        <div className="mx-auto max-w-7xl">
          <div className="mx-auto max-w-3xl text-center">
            <p className="text-[11px] font-semibold uppercase tracking-[0.32em] text-[#c2185b] sm:text-xs">
              Portfolio Overview
            </p>
            <h2 className="mt-5 font-editorial text-4xl font-semibold leading-[1.1] tracking-tight text-charcoal-800 sm:text-5xl lg:text-[3.5rem]">
              Flagship products. Growing possibilities.
            </h2>
            <p className="mt-6 text-base leading-8 text-muted sm:text-[1.02rem]">
              Sanjivani combines established healthcare products with a growing pharmaceutical portfolio focused on quality, reliability, and future-ready formulations.
            </p>
          </div>

          <div className="mt-20 lg:mt-28">
            <div className="grid items-center gap-10 lg:grid-cols-12 lg:gap-14">
              <div className="lg:col-span-7 group">
                <div className="relative overflow-hidden rounded-2xl border border-line/70 bg-[linear-gradient(160deg,#ffffff_0%,#FBFAF6_40%,#F1EDE3_100%)] shadow-[0_18px_50px_-40px_rgba(42,35,32,0.18)] transition-all duration-[500ms] ease-[cubic-bezier(0.22,1,0.36,1)] sm:rounded-[1.25rem]">
                  <div className="absolute inset-0 bg-[radial-gradient(circle_at_30%_20%,rgba(194,24,91,0.05),transparent_55%)]" />
                  <div className="relative flex items-center justify-center p-6 sm:p-10 lg:p-14">
                    <img
                      src={sanitizerProduct?.image ?? "/images/products/sanitizer/All-products,.avif"}
                      alt="Sanjivani Advanced Hand Sanitizer — multiple bottle and container sizes"
                      className="w-full max-w-[780px] object-contain transition-transform duration-[700ms] ease-[cubic-bezier(0.22,1,0.36,1)] group-hover:scale-[1.03]"
                      loading="lazy"
                    />
                  </div>
                </div>
              </div>

              <div className="lg:col-span-5 lg:pl-4">
                <span className="inline-flex items-center rounded-full bg-[#c2185b]/8 px-3.5 py-1.5 text-[10px] font-semibold uppercase tracking-[0.24em] text-[#c2185b] sm:text-[11px]">
                  Flagship Product · 01
                </span>
                <h3 className="mt-6 font-editorial text-3xl font-semibold leading-[1.1] tracking-tight text-charcoal-800 sm:text-4xl lg:text-[2.75rem]">
                  Sanjivani Hand Sanitizer
                </h3>
                <p className="mt-5 text-base leading-8 text-muted sm:text-[1.02rem]">
                  A specially formulated ethanol-based disinfectant engineered for hand hygiene and selected touch-surface disinfection — effective, instant-drying, and non-sticky.
                </p>

                <ul className="mt-8 space-y-4">
                  {[
                    "Ethanol-based formulation — effective hygiene partner",
                    "6 retail pack sizes: 90 ml · 180 ml · 200 ml · 500 ml · 1 L · 5 L",
                    "Bulk supply: 50 L · 100 L drums for institutions",
                  ].map((point) => (
                    <li key={point} className="flex items-start gap-3">
                      <span className="mt-3 h-1.5 w-1.5 flex-shrink-0 rounded-full bg-[#c2185b]" />
                      <span className="text-sm leading-7 text-charcoal-700 sm:text-[0.95rem]">{point}</span>
                    </li>
                  ))}
                </ul>

                <div className="mt-10">
                  <Link
                    to="/products/hand-sanitizer"
                    className="group/cta inline-flex items-center gap-2 text-sm font-semibold text-charcoal-800 transition-all duration-[400ms] ease-[cubic-bezier(0.22,1,0.36,1)] hover:text-[#c2185b]"
                  >
                    <span className="tracking-wide">View product</span>
                    <ArrowUpRight className="h-4 w-4 transition-transform duration-[400ms] ease-[cubic-bezier(0.22,1,0.36,1)] group-hover/cta:translate-x-0.5 group-hover/cta:-translate-y-0.5" />
                  </Link>
                </div>
              </div>
            </div>
          </div>

          <div className="mt-20 lg:mt-28">
            <div className="grid items-center gap-10 lg:grid-cols-12 lg:gap-14">
              <div className="lg:col-span-5 lg:order-1 lg:pr-4 order-2">
                <span className="inline-flex items-center rounded-full bg-brand-500/10 px-3.5 py-1.5 text-[10px] font-semibold uppercase tracking-[0.24em] text-brand-700 sm:text-[11px]">
                  R&amp;D Pipeline · 02
                </span>
                <h3 className="mt-6 font-editorial text-3xl font-semibold leading-[1.1] tracking-tight text-charcoal-800 sm:text-4xl lg:text-[2.75rem]">
                  Paracetamol Tablets IP 500 mg
                </h3>
                <p className="mt-5 text-base leading-8 text-muted sm:text-[1.02rem]">
                  A core pharmaceutical formulation under active development — positioned as part of Sanjivani's expanding compliance-led pharma portfolio.
                </p>

                <ul className="mt-8 space-y-4">
                  {[
                    "Core analgesic formulation — R&D pipeline product",
                    "Retail blister + institutional pack designs under review",
                    "Compliance-aligned documentation in progress",
                  ].map((point) => (
                    <li key={point} className="flex items-start gap-3">
                      <span className="mt-3 h-1.5 w-1.5 flex-shrink-0 rounded-full bg-brand-600" />
                      <span className="text-sm leading-7 text-charcoal-700 sm:text-[0.95rem]">{point}</span>
                    </li>
                  ))}
                </ul>

                <div className="mt-10">
                  <Link
                    to="/products/paracetamol"
                    className="group/cta inline-flex items-center gap-2 text-sm font-semibold text-charcoal-800 transition-all duration-[400ms] ease-[cubic-bezier(0.22,1,0.36,1)] hover:text-brand-700"
                  >
                    <span className="tracking-wide">View product</span>
                    <ArrowUpRight className="h-4 w-4 transition-transform duration-[400ms] ease-[cubic-bezier(0.22,1,0.36,1)] group-hover/cta:translate-x-0.5 group-hover/cta:-translate-y-0.5" />
                  </Link>
                </div>
              </div>

              <div className="lg:col-span-7 lg:order-2 order-1 group">
                <div className="relative overflow-hidden rounded-2xl border border-line/70 bg-[linear-gradient(160deg,#ffffff_0%,#eef7fb_40%,#d9eef7_100%)] shadow-[0_18px_50px_-40px_rgba(8,39,59,0.22)] transition-all duration-[500ms] ease-[cubic-bezier(0.22,1,0.36,1)] sm:rounded-[1.25rem]">
                  <div className="absolute inset-0 bg-[radial-gradient(circle_at_70%_20%,rgba(11,74,110,0.06),transparent_55%)]" />
                  <div className="relative flex items-center justify-center p-6 sm:p-10 lg:p-14">
                    <img
                      src={products.find((p) => p.slug === "paracetamol")?.image ?? "/images/products/sanitizer/paracetamol.png"}
                      alt="Sanjivani Paracetamol Tablets IP 500 mg — box and tablet bottle packaging"
                      className="w-full max-w-[780px] object-contain transition-transform duration-[700ms] ease-[cubic-bezier(0.22,1,0.36,1)] group-hover:scale-[1.03]"
                      loading="lazy"
                    />
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      <section className="px-4 pb-20 sm:px-6 lg:px-8">
        <div className="mx-auto max-w-7xl">
          {sanitizerProduct ? (
            <div className="mt-14 space-y-10">
              <SectionHeading
                eyebrow="Sanitizer Range"
                title="Sanjivani Hand Sanitizer pack sizes, shown categorically."
                description="The layout below is intentionally image-ready, so each size can later carry its own product photograph without changing the catalog structure."
              />

              <div className="space-y-6">
                <div className="flex items-center justify-between gap-4">
                  <div>
                    <p className="text-xs font-semibold uppercase tracking-[0.28em] text-brand-700">Retail Sizes</p>
                    <h3 className="mt-2 text-2xl font-semibold tracking-tight text-brand-950">Ready for individual pack images</h3>
                  </div>
                  <p className="text-sm text-muted">{retailVariants.length} listed sizes</p>
                </div>
                <div className="grid gap-5 md:grid-cols-2 xl:grid-cols-3">
                  {retailVariants.map((variant) => (
                    <article
                      key={variant.label}
                      className="overflow-hidden rounded-[1.75rem] border border-line bg-surface shadow-[0_18px_40px_-34px_rgba(8,39,59,0.18)]"
                    >
                      <div className="flex h-44 items-center justify-center border-b border-brand-100 bg-[linear-gradient(180deg,#f7fbfd_0%,#edf4f8_100%)] px-6 py-5">
                        {variant.imageSrc ? (
                          <img
                            src={variant.imageSrc}
                            alt={`${variant.label} pack`}
                            className="h-full w-full object-contain"
                            loading="lazy"
                          />
                        ) : (
                          <div className="text-center">
                            <p className="text-xs font-semibold uppercase tracking-[0.26em] text-brand-700">Image Slot</p>
                            <p className="mt-3 text-lg font-semibold text-brand-950">{variant.label} pack photo will be added here</p>
                          </div>
                        )}
                      </div>
                      <div className="space-y-3 p-6">
                        <h4 className="text-2xl font-semibold tracking-tight text-brand-950">{variant.label}</h4>
                        <p className="text-sm font-medium text-brand-800">{variant.packSize}</p>

                        {variant.carton ? <p className="text-sm leading-7 text-muted">{variant.carton}</p> : null}
                      </div>
                    </article>
                  ))}
                </div>
              </div>

              {bulkVariants.length ? (
                <div className="space-y-6">
                  <div>
                    <p className="text-xs font-semibold uppercase tracking-[0.28em] text-brand-700">Bulk Supply</p>
                    <h3 className="mt-2 text-2xl font-semibold tracking-tight text-brand-950">Larger institutional pack options</h3>
                  </div>
                  <div className="grid gap-5 lg:grid-cols-2">
                    {bulkVariants.map((variant) => (
                      <article
                        key={variant.label}
                        className="overflow-hidden rounded-[1.75rem] border border-line bg-surface shadow-[0_18px_40px_-34px_rgba(8,39,59,0.18)]"
                      >
                        <div className="flex h-80 items-center justify-center border-b border-brand-100 bg-brand-50/60 px-8 py-6">
                          {variant.imageSrc ? (
                            <img
                              src={variant.imageSrc}
                              alt={`${variant.label} pack`}
                              className="h-full w-full object-cover"
                              loading="lazy"
                            />
                          ) : (
                            <div className="text-center">
                              <p className="text-xs font-semibold uppercase tracking-[0.26em] text-brand-700">Bulk Pack Image Slot</p>
                              <p className="mt-3 text-lg font-semibold text-brand-950">{variant.packSize} product image will be added here</p>
                            </div>
                          )}
                        </div>
                        <div className="space-y-3 p-6">
                          <h4 className="text-2xl font-semibold tracking-tight text-brand-950">{variant.label}</h4>
                          <p className="text-sm font-medium text-brand-800">{variant.packSize}</p>
                          {variant.note ? <p className="text-sm leading-7 text-muted">{variant.note}</p> : null}
                        </div>
                      </article>
                    ))}
                  </div>
                </div>
              ) : null}
            </div>
          ) : null}

          <div className="mt-10 rounded-[2rem] border border-line bg-surface p-8 shadow-[0_20px_45px_-36px_rgba(8,39,59,0.18)]">
            <p className="text-xs font-semibold uppercase tracking-[0.28em] text-brand-700">Commercial Note</p>
            <p className="mt-4 max-w-4xl text-sm leading-8 text-muted">
              Public pricing is available for the sanitizer line from 90 ml through 5 litre units, and the products page is now structured so each pack size can later carry its own image. Bulk 50 litre and 100 litre supply remains available through direct enquiry.
            </p>
            <Link
              to="/contact"
              className="mt-6 inline-flex rounded-full border border-brand-200 bg-surface px-5 py-3 text-sm font-semibold text-brand-900 transition hover:bg-brand-50"
            >
              Discuss procurement requirements
            </Link>
          </div>
        </div>
      </section>
    </>
  );
}
