import { useEffect, useState, type ReactNode } from "react";
import { Link, NavLink, useLocation } from "react-router-dom";
import { ArrowRight, FlaskConical, Factory, Menu, Sprout, Droplets, Zap, X } from "lucide-react";
import { cn } from "@/lib/utils";
import { contactDetails, navigationLinks, siteMeta } from "@/content/siteContent";

interface SiteLayoutProps {
  children: ReactNode;
}

export function SiteLayout({ children }: SiteLayoutProps) {
  const [isOpen, setIsOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const location = useLocation();

  useEffect(() => {
    setIsOpen(false);
    window.scrollTo({ top: 0, behavior: "smooth" });
  }, [location.pathname]);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 20);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  return (
    <div className="min-h-screen bg-canvas text-ink">
      <div className="pointer-events-none fixed inset-x-0 top-0 -z-10 h-[40rem] bg-[radial-gradient(circle_at_20%_0%,rgba(216,149,106,0.14),transparent_50%),radial-gradient(circle_at_80%_10%,rgba(109,138,102,0.12),transparent_45%)]" />
      <header
        className={cn(
          "fixed inset-x-0 top-0 z-50 transition-all duration-[650ms] ease-[cubic-bezier(0.22,1,0.36,1)]",
          scrolled
            ? "translate-y-0 opacity-100"
            : "translate-y-0 opacity-0",
        )}
      >
        <div
          className={cn(
            "mx-auto w-full items-center justify-between border-b border-white/10 px-4 py-0 transition-all duration-[650ms] ease-[cubic-bezier(0.22,1,0.36,1)] sm:px-6 lg:relative lg:px-8",
            scrolled
              ? "backdrop-blur-[14px] bg-[linear-gradient(110deg,rgba(8,39,59,0.92)_0%,rgba(10,54,80,0.88)_42%,rgba(20,107,134,0.82)_100%)] text-white shadow-[0_14px_30px_-18px_rgba(8,39,59,0.55)]"
              : "backdrop-blur-[12px] bg-[linear-gradient(110deg,rgba(8,39,59,0.60)_0%,rgba(10,54,80,0.55)_42%,rgba(20,107,134,0.48)_100%)] text-white/90",
          )}
        >
          <div className="mx-auto flex max-w-7xl items-center justify-between py-0">
            <Link to="/" className="flex items-center gap-2.5 sm:gap-3">
              <img
                src={siteMeta.logoImage}
                alt={`${siteMeta.name} logo`}
                className="h-[70px] w-[70px] object-contain sm:h-20 sm:w-20 lg:h-[84px] lg:w-[84px]"
              />
              <div>
                <p className="text-base font-semibold tracking-tight text-white sm:text-lg">{siteMeta.name}</p>
              </div>
            </Link>

            <nav className="hidden items-center gap-7 lg:absolute lg:left-1/2 lg:flex lg:-translate-x-1/2">
              {navigationLinks.map((link) => (
                <NavLink
                  key={link.href}
                  to={link.href}
                  className={({ isActive }) =>
                    cn(
                      "text-sm font-medium text-brand-100 transition duration-300 hover:text-white",
                      isActive && "text-white",
                    )
                  }
                >
                  {link.label}
                </NavLink>
              ))}
            </nav>

            <div className="hidden items-center gap-2.5 lg:flex sm:gap-3">
              <img
                src={siteMeta.groupLogoImage}
                alt="Sanjivani Group logo"
                className="h-[70px] w-[70px] object-contain sm:h-20 sm:w-20 lg:h-[84px] lg:w-[84px]"
              />
              <div className="flex flex-col leading-tight text-white">
                <span className="text-[10px] font-medium uppercase tracking-[0.18em] text-brand-200">A</span>
                <span className="text-sm font-semibold tracking-tight sm:text-base">Sanjivani Group</span>
                <span className="text-[11px] font-medium text-brand-200 sm:text-xs">Since · 1962</span>
              </div>
            </div>

            <div className="flex items-center gap-2 lg:hidden">
              <img
                src={siteMeta.groupLogoImage}
                alt="Sanjivani Group logo"
                className="h-[55px] w-[55px] object-contain sm:h-[60px] sm:w-[60px]"
              />
              <button
                type="button"
                className="inline-flex h-10 w-10 items-center justify-center rounded-full border border-white/15 bg-white/8 text-white transition hover:bg-white/15"
                onClick={() => setIsOpen((value) => !value)}
                aria-label="Toggle navigation"
                aria-expanded={isOpen}
              >
                {isOpen ? <X className="h-4.5 w-4.5" /> : <Menu className="h-4.5 w-4.5" />}
              </button>
            </div>
          </div>
        </div>

        {isOpen ? (
          <div className="w-full border-t border-white/10 bg-[rgba(8,39,59,0.98)] px-4 py-4 backdrop-blur-xl lg:hidden">
            <div className="mx-auto flex max-w-7xl flex-col gap-2.5">
              {navigationLinks.map((link) => (
                <NavLink
                  key={link.href}
                  to={link.href}
                  className={({ isActive }) =>
                    cn(
                      "rounded-2xl px-4 py-2.5 text-sm font-medium text-brand-100 transition duration-300 hover:bg-white/10 hover:text-white",
                      isActive && "bg-white/10 text-white",
                    )
                  }
                >
                  {link.label}
                </NavLink>
              ))}
            </div>
          </div>
        ) : null}
      </header>

      <main>{children}</main>

      <footer className="border-t border-cream-200 bg-brand-950">
        <div className="mx-auto grid max-w-7xl gap-8 px-4 py-14 sm:px-6 lg:grid-cols-[1.4fr_0.8fr_1fr] lg:px-8">
          <div className="space-y-4">
            <div className="flex items-center gap-4">
              <img
                src={siteMeta.logoImage}
                alt={`${siteMeta.name} logo`}
                className="h-28 w-28 object-contain"
              />
              <div>
                <p className="font-editorial text-3xl font-semibold text-white">{siteMeta.name}</p>
                <p className="mt-1 text-sm text-brand-200">{siteMeta.tagline}</p>
              </div>
            </div>
            <p className="max-w-xl text-sm leading-7 text-brand-100">{siteMeta.parent}</p>
          </div>
          <div>
            <p className="text-sm font-semibold uppercase tracking-[0.24em] text-brand-300">Explore</p>
            <div className="mt-4 flex flex-col gap-3">
              {navigationLinks.map((link) => (
                <Link key={link.href} to={link.href} className="text-sm text-brand-100 transition duration-300 hover:text-white">
                  {link.label}
                </Link>
              ))}
            </div>
          </div>
          <div>
            <p className="text-sm font-semibold uppercase tracking-[0.24em] text-brand-300">Contact</p>
            <p className="mt-4 text-sm leading-7 text-brand-100">{contactDetails.address}</p>
            <p className="mt-2 text-sm text-brand-200">{contactDetails.note}</p>
          </div>
        </div>
      </footer>

      {/* ============ GROUP ECOSYSTEM — Below Footer ============ */}
      <section
        className="relative overflow-hidden border-t border-white/10 bg-[linear-gradient(180deg,#08273b_0%,#0a3650_55%,#061e2e_100%)] px-4 py-20 sm:px-6 lg:px-8 lg:py-24"
      >
        <div className="pointer-events-none absolute inset-0 bg-[radial-gradient(ellipse_at_20%_0%,rgba(109,138,102,0.14),transparent_55%),radial-gradient(ellipse_at_80%_100%,rgba(216,149,106,0.10),transparent_50%)]" />

        <div className="relative mx-auto max-w-6xl">
          <div className="text-center">
            <p className="text-[10px] font-semibold uppercase tracking-[0.42em] text-terracotta-400 sm:text-xs">
              SANJIVANI GROUP ECOSYSTEM
            </p>
            <h2 className="mt-5 font-editorial text-4xl font-medium leading-[1.08] tracking-tight text-white sm:text-5xl lg:text-[3.6rem]">
              Group Ecosystem — One Supply Chain
            </h2>
            <p className="mx-auto mt-6 max-w-3xl text-base leading-8 text-brand-100 sm:text-lg">
              Our sugarcane by-products feed directly into the Chemical Division&apos;s Ethanol and ESJ-to-Ethanol operations — a closed-loop model from farm to fuel.
            </p>
          </div>

          <div className="mt-16 flex flex-col items-center justify-center gap-6 sm:mt-18 sm:flex-row sm:flex-wrap sm:gap-3 lg:gap-6">
            {[
              { Icon: Sprout, label: "Farm" },
              { Icon: Factory, label: "Sugar Factory" },
              { Icon: Droplets, label: "Molasses / ESJ" },
              { Icon: FlaskConical, label: "Chemical Division" },
              { Icon: Zap, label: "Fuel & Consumer" },
            ].map(({ Icon, label }, idx, arr) => (
              <div key={label} className="flex items-center gap-3 sm:gap-2 lg:gap-6">
                <div className="flex flex-col items-center gap-3">
                  <div className="flex h-16 w-16 items-center justify-center rounded-2xl border border-white/10 bg-white/5 text-sage-400 backdrop-blur-sm transition-all duration-500 hover:border-sage-400/30 hover:bg-white/10 hover:text-sage-300 sm:h-[72px] sm:w-[72px] sm:rounded-3xl">
                    <Icon className="h-7 w-7 sm:h-8 sm:w-8" strokeWidth={1.75} />
                  </div>
                  <p className="text-sm font-semibold tracking-tight text-brand-100 sm:text-base">
                    {label}
                  </p>
                </div>
                {idx < arr.length - 1 ? (
                  <ArrowRight
                    className="hidden h-5 w-5 flex-shrink-0 rotate-0 text-brand-300/60 sm:inline-block sm:h-6 sm:w-6 sm:-translate-y-4 lg:translate-y-0"
                    strokeWidth={2}
                  />
                ) : null}
              </div>
            ))}
          </div>

          <div className="mt-16 flex justify-center">
            <Link
              to="/products"
              className="group inline-flex h-14 items-center justify-center gap-2.5 rounded-full bg-forest-500 px-8 text-sm font-semibold text-white shadow-[0_18px_40px_-16px_rgba(61,90,74,0.55)] transition-all duration-[450ms] ease-[cubic-bezier(0.22,1,0.36,1)] hover:bg-forest-600 hover:shadow-[0_22px_48px_-14px_rgba(45,71,57,0.6)] sm:text-[0.95rem]"
            >
              Visit Chemical Division
              <span className="transition-transform duration-300 group-hover:translate-x-1">
                <ArrowRight className="h-4 w-4" strokeWidth={2.25} />
              </span>
            </Link>
          </div>
        </div>
      </section>

      <footer className="border-t border-white/10 bg-[#061e2e]">
        <div className="mx-auto flex max-w-7xl flex-col items-start justify-between gap-5 px-4 py-7 text-sm text-brand-200 sm:flex-row sm:items-center sm:px-6 lg:px-8">
          <p>© {new Date().getFullYear()} Sanjivani Group of Industries — Agriculture Division. All rights reserved.</p>
          <div className="flex items-center gap-6">
            <a href="#" className="transition-colors duration-300 hover:text-white">Privacy</a>
            <a href="#" className="transition-colors duration-300 hover:text-white">Terms</a>
            <a href="#" className="transition-colors duration-300 hover:text-white">Sitemap</a>
          </div>
        </div>
      </footer>
    </div>
  );
}
