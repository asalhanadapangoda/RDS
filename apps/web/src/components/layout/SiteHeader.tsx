"use client";

import { ArrowRight, ChevronDown, Menu, Search, X } from "lucide-react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { useEffect, useState } from "react";
import { FALLBACK_DIVISIONS, FALLBACK_PILLARS } from "@/lib/public-data";
import { cn } from "@/lib/utils";

type OpenMenu = "pillars" | "businesses" | null;

export function SiteHeader() {
  const pathname = usePathname();
  const [openMenu, setOpenMenu] = useState<OpenMenu>(null);
  const [mobileOpen, setMobileOpen] = useState(false);

  useEffect(() => {
    setOpenMenu(null);
    setMobileOpen(false);
  }, [pathname]);

  useEffect(() => {
    function onKeyDown(e: KeyboardEvent) {
      if (e.key === "Escape") {
        setOpenMenu(null);
        setMobileOpen(false);
      }
    }
    window.addEventListener("keydown", onKeyDown);
    return () => window.removeEventListener("keydown", onKeyDown);
  }, []);

  return (
    <header
      className="sticky top-0 z-50 border-b border-rds-silver/15 bg-rds-carbon/95 text-white backdrop-blur-md"
      onMouseLeave={() => setOpenMenu(null)}
    >
      <div className="container-rds flex h-20 items-center justify-between gap-6">
        <Link href="/" className="flex items-center gap-3">
          <span className="inline-flex h-9 w-9 items-center justify-center border border-rds-gold/60 font-heading text-xs font-bold tracking-widest text-rds-gold">
            RDS
          </span>
          <span className="leading-tight">
            <span className="block font-heading text-sm font-semibold uppercase tracking-[0.2em] text-white">
              RDS Group
            </span>
            <span className="block text-[10px] uppercase tracking-[0.22em] text-rds-silver">
              Engineering &amp; Design
            </span>
          </span>
        </Link>

        {/* Desktop Navigation */}
        <nav aria-label="Primary navigation" className="hidden items-center gap-7 lg:flex">
          <Link
            href="/"
            className={cn(
              "text-xs font-medium uppercase tracking-widest transition-colors hover:text-rds-gold",
              pathname === "/" ? "text-rds-gold" : "text-rds-silver"
            )}
          >
            Home
          </Link>
          <Link
            href="/about"
            className={cn(
              "text-xs font-medium uppercase tracking-widest transition-colors hover:text-rds-gold",
              pathname.startsWith("/about") ? "text-rds-gold" : "text-rds-silver"
            )}
          >
            About Us
          </Link>

          <button
            type="button"
            aria-expanded={openMenu === "businesses"}
            onMouseEnter={() => setOpenMenu("businesses")}
            onClick={() => setOpenMenu((m) => (m === "businesses" ? null : "businesses"))}
            className={cn(
              "inline-flex items-center gap-1 text-xs font-medium uppercase tracking-widest transition-colors hover:text-rds-gold",
              pathname.startsWith("/businesses") || openMenu === "businesses"
                ? "text-rds-gold"
                : "text-rds-silver"
            )}
          >
            Our Businesses
            <ChevronDown className="size-3.5" aria-hidden="true" />
          </button>

          <button
            type="button"
            aria-expanded={openMenu === "pillars"}
            onMouseEnter={() => setOpenMenu("pillars")}
            onClick={() => setOpenMenu((m) => (m === "pillars" ? null : "pillars"))}
            className={cn(
              "inline-flex items-center gap-1 text-xs font-medium uppercase tracking-widest transition-colors hover:text-rds-gold",
              pathname.startsWith("/core-pillars") || openMenu === "pillars"
                ? "text-rds-gold"
                : "text-rds-silver"
            )}
          >
            Core Pillars
            <ChevronDown className="size-3.5" aria-hidden="true" />
          </button>

          <Link
            href="/projects"
            className={cn(
              "text-xs font-medium uppercase tracking-widest transition-colors hover:text-rds-gold",
              pathname.startsWith("/projects") ? "text-rds-gold" : "text-rds-silver"
            )}
          >
            Projects
          </Link>
          <Link
            href="/experience"
            className={cn(
              "text-xs font-medium uppercase tracking-widest transition-colors hover:text-rds-gold",
              pathname.startsWith("/experience") ? "text-rds-gold" : "text-rds-silver"
            )}
          >
            Experience
          </Link>
          <Link
            href="/insights"
            className={cn(
              "text-xs font-medium uppercase tracking-widest transition-colors hover:text-rds-gold",
              pathname.startsWith("/insights") ? "text-rds-gold" : "text-rds-silver"
            )}
          >
            Insights
          </Link>
          <Link
            href="/contact"
            className={cn(
              "text-xs font-medium uppercase tracking-widest transition-colors hover:text-rds-gold",
              pathname.startsWith("/contact") ? "text-rds-gold" : "text-rds-silver"
            )}
          >
            Contact Us
          </Link>
        </nav>

        <div className="flex items-center gap-3">
          <Link
            href="/search"
            aria-label="Global website search"
            className="inline-flex h-10 w-10 items-center justify-center border border-rds-silver/25 text-rds-silver transition-colors hover:border-rds-gold hover:text-rds-gold"
          >
            <Search className="size-4" aria-hidden="true" />
          </Link>
          <Link
            href="/request-a-proposal"
            className="hidden h-10 items-center gap-2 bg-rds-gold px-5 text-xs font-semibold uppercase tracking-widest text-rds-carbon transition-colors hover:bg-rds-gold-bright sm:inline-flex"
          >
            Request a Proposal
          </Link>
          <button
            type="button"
            aria-label={mobileOpen ? "Close menu" : "Open menu"}
            aria-expanded={mobileOpen}
            onClick={() => setMobileOpen((v) => !v)}
            className="inline-flex h-10 w-10 items-center justify-center border border-rds-silver/25 text-white lg:hidden"
          >
            {mobileOpen ? <X className="size-5" /> : <Menu className="size-5" />}
          </button>
        </div>
      </div>

      {/* Desktop Mega Menu: Core Pillars */}
      {openMenu === "pillars" && (
        <div className="hidden border-t border-rds-silver/15 bg-rds-graphite/98 py-8 shadow-2xl lg:block">
          <div className="container-rds">
            <div className="mb-5 flex items-center justify-between">
              <p className="text-xs font-semibold uppercase tracking-[0.25em] text-rds-gold">
                Seven Core Business Pillars
              </p>
              <Link
                href="/core-pillars"
                className="inline-flex items-center gap-1.5 text-xs uppercase tracking-widest text-white hover:text-rds-gold"
              >
                All Capabilities <ArrowRight className="size-3.5" />
              </Link>
            </div>
            <div className="grid grid-cols-4 gap-4">
              {FALLBACK_PILLARS.map((pillar) => (
                <Link
                  key={pillar.slug}
                  href={`/core-pillars/${pillar.slug}`}
                  className={cn(
                    "group border p-4 transition-colors",
                    pillar.slug === "interior-design"
                      ? "border-avelora-champagne/40 bg-avelora-ivory/5 hover:border-avelora-champagne"
                      : "border-rds-silver/20 bg-rds-carbon/60 hover:border-rds-gold"
                  )}
                >
                  <p className="font-heading text-xs font-semibold tracking-widest text-rds-gold">
                    PILLAR {pillar.pillarNumber}
                  </p>
                  <p className="mt-1.5 font-heading text-sm font-semibold text-white group-hover:text-rds-gold">
                    {pillar.name}
                  </p>
                  <p className="mt-1.5 line-clamp-2 text-xs leading-relaxed text-rds-silver">
                    {pillar.shortDescription}
                  </p>
                </Link>
              ))}
            </div>
          </div>
        </div>
      )}

      {/* Desktop Mega Menu: Four Business Divisions */}
      {openMenu === "businesses" && (
        <div className="hidden border-t border-rds-silver/15 bg-rds-graphite/98 py-8 shadow-2xl lg:block">
          <div className="container-rds">
            <div className="mb-5 flex items-center justify-between">
              <p className="text-xs font-semibold uppercase tracking-[0.25em] text-rds-gold">
                RDS Group Business Divisions
              </p>
              <Link
                href="/businesses"
                className="inline-flex items-center gap-1.5 text-xs uppercase tracking-widest text-white hover:text-rds-gold"
              >
                Explore All Divisions <ArrowRight className="size-3.5" />
              </Link>
            </div>
            <div className="grid grid-cols-4 gap-4">
              {FALLBACK_DIVISIONS.map((div, idx) => (
                <Link
                  key={div.slug}
                  href={`/businesses/${div.slug}`}
                  className={cn(
                    "group border p-5 transition-colors",
                    div.slug === "avelora"
                      ? "border-avelora-champagne/50 bg-avelora-ivory text-avelora-walnut"
                      : "border-rds-silver/20 bg-rds-carbon/70 text-white hover:border-rds-gold"
                  )}
                >
                  <p className="text-[11px] font-semibold uppercase tracking-widest text-rds-gold">
                    Division 0{idx + 1}
                  </p>
                  <p
                    className={cn(
                      "mt-2 text-lg font-semibold",
                      div.slug === "avelora" ? "font-editorial" : "font-heading"
                    )}
                  >
                    {div.name}
                  </p>
                  <p className="mt-2 text-xs leading-relaxed opacity-80">{div.description}</p>
                </Link>
              ))}
            </div>
          </div>
        </div>
      )}

      {/* Mobile Drawer */}
      {mobileOpen && (
        <div className="border-t border-rds-silver/15 bg-rds-carbon px-5 py-6 lg:hidden">
          <div className="flex flex-col space-y-3 text-sm">
            <Link href="/" className="py-1.5 text-white">Home</Link>
            <Link href="/about" className="py-1.5 text-white">About Us</Link>
            <Link href="/businesses" className="py-1.5 text-white">Our Businesses (4 Divisions)</Link>
            <Link href="/core-pillars" className="py-1.5 text-white">Core Pillars (01–07)</Link>
            <Link href="/projects" className="py-1.5 text-white">Projects Portfolio</Link>
            <Link href="/experience" className="py-1.5 text-white">Experience &amp; Credentials</Link>
            <Link href="/facilities" className="py-1.5 text-white">Facilities &amp; Machinery</Link>
            <Link href="/insights" className="py-1.5 text-white">Insights</Link>
            <Link href="/contact" className="py-1.5 text-white">Contact Us</Link>
            <Link
              href="/request-a-proposal"
              className="mt-2 inline-flex h-11 items-center justify-center bg-rds-gold text-xs font-semibold uppercase tracking-widest text-rds-carbon"
            >
              Request a Proposal
            </Link>
          </div>
        </div>
      )}
    </header>
  );
}
