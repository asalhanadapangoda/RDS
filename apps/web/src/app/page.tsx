import Link from "next/link";
import { ArrowRight, Building2, Compass, Layers, ShieldCheck } from "lucide-react";

const DIVISIONS = [
  {
    name: "RDS Building Constructors",
    slug: "rds-building-constructors",
    summary: "Pre-engineered steel buildings, structural steel, and turnkey civil construction.",
  },
  {
    name: "RDS Roofing",
    slug: "rds-roofing",
    summary: "Industrial & commercial roofing systems, wall cladding, and precision accessories.",
  },
  {
    name: "RDS Heavy Solutions",
    slug: "rds-heavy-solutions",
    summary: "Heavy lifting, crane operations, structural erection, and site logistics.",
  },
  {
    name: "Avelora Interior Solutions",
    slug: "avelora",
    summary: "Bespoke residential & commercial interior architecture, 3D visualization, and custom furniture.",
  },
] as const;

const PILLARS = [
  { number: "01", name: "Pre-Engineered Steel Buildings", slug: "pre-engineered-steel-buildings" },
  { number: "02", name: "Structural Steel Fabrication", slug: "structural-steel-fabrication" },
  { number: "03", name: "Roofing & Wall Cladding", slug: "roofing-and-wall-cladding" },
  { number: "04", name: "Mezzanine Floors & Staircases", slug: "mezzanine-floors-and-staircases" },
  { number: "05", name: "Civil & Turnkey Construction", slug: "civil-and-turnkey-construction" },
  { number: "06", name: "Crane, Erection & Logistics", slug: "crane-erection-and-logistics" },
  { number: "07", name: "Interior Design (Avelora)", slug: "interior-design" },
] as const;

const VERIFIED_STATS = [
  { value: "LKR 679M", label: "Reported Contract Value (12 Projects)" },
  { value: "9", label: "Completed Major Projects (LKR 538M)" },
  { value: "3", label: "Reported Ongoing Projects (LKR 141M)" },
  { value: "14,000 sq.ft", label: "Thalagala Fabrication Workshop" },
] as const;

export default function HomePage() {
  return (
    <div className="min-h-screen">
      {/* Cinematic Dark Hero */}
      <section className="relative bg-rds-carbon text-white">
        <div className="container-rds py-24 md:py-36">
          <p className="mb-6 text-xs font-semibold uppercase tracking-[0.28em] text-rds-gold">
            RDS Group of Companies · Sri Lanka
          </p>
          <h1 className="display-hero max-w-5xl text-white">
            Engineering Strength.
            <br />
            Building Excellence.
          </h1>
          <p className="mt-6 max-w-2xl text-base leading-relaxed text-rds-silver md:text-lg">
            Integrated engineering, construction and design solutions. From structural foundations
            to exceptional spaces.
          </p>
          <div className="mt-10 flex flex-wrap gap-4">
            <Link
              href="/projects"
              className="inline-flex h-12 items-center gap-2 bg-rds-gold px-7 text-xs font-semibold uppercase tracking-widest text-rds-carbon transition-colors hover:bg-rds-gold-bright"
            >
              Explore Our Projects
              <ArrowRight className="size-4" aria-hidden="true" />
            </Link>
            <Link
              href="/core-pillars"
              className="inline-flex h-12 items-center gap-2 border border-rds-silver/40 px-7 text-xs font-semibold uppercase tracking-widest text-white transition-colors hover:border-rds-gold hover:text-rds-gold"
            >
              Discover Our Capabilities
            </Link>
          </div>
        </div>
      </section>

      {/* Experience in Numbers (Verified Oct 2026 Tender Statement) */}
      <section className="border-b border-rds-silver/20 bg-rds-graphite text-white">
        <div className="container-rds py-14">
          <div className="grid grid-cols-1 gap-8 sm:grid-cols-2 lg:grid-cols-4">
            {VERIFIED_STATS.map((stat) => (
              <div key={stat.label} className="border-l border-rds-gold/50 pl-5">
                <p className="font-heading text-3xl font-semibold text-rds-gold md:text-4xl">
                  {stat.value}
                </p>
                <p className="mt-2 text-sm text-rds-silver">{stat.label}</p>
              </div>
            ))}
          </div>
          <p className="mt-8 text-xs text-rds-silver/80">
            Source: RDS Building Constructors (Pvt) Ltd Project Experience &amp; Contract Value
            Statement (Reporting Date: 02 October 2026).
          </p>
        </div>
      </section>

      {/* Four Business Divisions */}
      <section className="bg-rds-platinum py-20">
        <div className="container-rds">
          <div className="flex flex-col justify-between gap-4 md:flex-row md:items-end">
            <div>
              <p className="text-xs font-semibold uppercase tracking-[0.24em] text-rds-gold-bronze">
                Unified Corporate Structure
              </p>
              <h2 className="display-section mt-2 text-rds-carbon">Four Specialized Divisions</h2>
            </div>
          </div>
          <div className="mt-12 grid grid-cols-1 gap-6 md:grid-cols-2 lg:grid-cols-4">
            {DIVISIONS.map((division, idx) => (
              <div
                key={division.slug}
                className={
                  division.slug === "avelora"
                    ? "border border-avelora-champagne/40 bg-avelora-ivory p-7 text-avelora-walnut"
                    : "border border-rds-silver/30 bg-white p-7 text-rds-carbon"
                }
              >
                <div className="flex items-center justify-between text-xs font-semibold tracking-widest opacity-70">
                  <span>0{idx + 1}</span>
                  {idx === 0 && <Building2 className="size-4" aria-hidden="true" />}
                  {idx === 1 && <Layers className="size-4" aria-hidden="true" />}
                  {idx === 2 && <ShieldCheck className="size-4" aria-hidden="true" />}
                  {idx === 3 && <Compass className="size-4" aria-hidden="true" />}
                </div>
                <h3
                  className={
                    division.slug === "avelora"
                      ? "mt-6 font-editorial text-2xl font-semibold"
                      : "mt-6 font-heading text-xl font-semibold"
                  }
                >
                  {division.name}
                </h3>
                <p className="mt-3 text-sm leading-relaxed opacity-80">{division.summary}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Seven Core Pillars Overview */}
      <section className="bg-rds-carbon py-20 text-white">
        <div className="container-rds">
          <p className="text-xs font-semibold uppercase tracking-[0.24em] text-rds-gold">
            Service Architecture
          </p>
          <h2 className="display-section mt-2 text-white">Seven Core Business Pillars</h2>
          <div className="mt-12 divide-y divide-rds-silver/20 border-y border-rds-silver/20">
            {PILLARS.map((pillar) => (
              <div
                key={pillar.slug}
                className="flex flex-col justify-between gap-2 py-6 sm:flex-row sm:items-center"
              >
                <div className="flex items-baseline gap-6">
                  <span className="font-heading text-sm font-semibold text-rds-gold">
                    {pillar.number}
                  </span>
                  <h3 className="font-heading text-xl font-medium text-white md:text-2xl">
                    {pillar.name}
                  </h3>
                </div>
                <span className="text-xs uppercase tracking-widest text-rds-silver">
                  Dedicated Pillar Page · /core-pillars/{pillar.slug}
                </span>
              </div>
            ))}
          </div>
        </div>
      </section>
    </div>
  );
}
