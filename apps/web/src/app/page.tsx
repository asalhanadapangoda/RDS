import { ArrowRight, Building2, Compass, Download, Layers, ShieldCheck } from "lucide-react";
import type { Metadata } from "next";
import Link from "next/link";

export const metadata: Metadata = {
  alternates: { canonical: "/" },
};
import { ConceptToHandoverProcess } from "@/features/home/ConceptToHandoverProcess";
import { CorePillarExplorer } from "@/features/home/CorePillarExplorer";
import { FeaturedProjectsSection } from "@/features/home/FeaturedProjectsSection";
import {
  getPublicBusinesses,
  getPublicExperience,
  getPublicPillars,
  getPublicProjects,
} from "@/lib/public-data";

const INDUSTRIES = [
  { name: "Industrial", slug: "industrial" },
  { name: "Warehousing & Logistics", slug: "warehousing-and-logistics" },
  { name: "Commercial", slug: "commercial" },
  { name: "Manufacturing", slug: "manufacturing" },
  { name: "Hospitality", slug: "hospitality" },
  { name: "Residential", slug: "residential" },
  { name: "Infrastructure", slug: "infrastructure" },
  { name: "Agriculture", slug: "agriculture" },
] as const;

export default async function HomePage() {
  const [businesses, pillars, projects, experience] = await Promise.all([
    getPublicBusinesses(),
    getPublicPillars(),
    getPublicProjects("?limit=24"),
    getPublicExperience(),
  ]);

  const ongoingProjects = projects.filter((p) => p.status === "ongoing");

  return (
    <div>
      {/* Section 01 — Cinematic Hero */}
      <section className="relative overflow-hidden bg-rds-carbon text-white">
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-0 bg-[linear-gradient(to_right,rgba(160,165,173,0.06)_1px,transparent_1px),linear-gradient(to_bottom,rgba(160,165,173,0.06)_1px,transparent_1px)] bg-[size:64px_64px]"
        />
        <div className="container-rds relative py-24 md:py-36">
          <p className="text-xs font-semibold uppercase tracking-[0.3em] text-rds-gold">
            RDS Group of Companies · Sri Lanka
          </p>
          <h1 className="display-hero mt-5 max-w-5xl text-white">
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
          <p className="mt-14 text-[11px] uppercase tracking-[0.28em] text-rds-silver/70">
            Design · Fabrication · Construction · Roofing · Heavy Lifting · Interiors
          </p>
        </div>
      </section>

      {/* Section 02 — Experience in Numbers (Verified Oct 2026 Tender Statement) */}
      <section className="border-b border-rds-silver/20 bg-rds-graphite text-white">
        <div className="container-rds py-14">
          <div className="grid gap-8 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-6">
            {experience.stats.map((stat) => (
              <div key={stat.key} className="border-l border-rds-gold/60 pl-4">
                <p className="font-heading text-2xl font-semibold text-rds-gold md:text-3xl">
                  {stat.value}
                </p>
                <p className="mt-1.5 text-xs leading-snug text-rds-silver">{stat.label}</p>
              </div>
            ))}
          </div>
          <p className="mt-8 text-xs text-rds-silver/75">
            Verified Source: RDS Building Constructors (Pvt) Ltd Project Experience &amp; Contract
            Value Statement (Reporting Date: 02 October 2026). Figures represent reported 12-month
            and ongoing contract commitments, editable via CMS.
          </p>
        </div>
      </section>

      {/* Section 03 — Seven Core Pillars (Interactive Architectural Explorer) */}
      <section className="bg-rds-carbon py-20 text-white md:py-28">
        <div className="container-rds">
          <div className="mb-12 max-w-2xl">
            <p className="text-xs font-semibold uppercase tracking-[0.26em] text-rds-gold">
              03 · Service Architecture
            </p>
            <h2 className="display-section mt-2 text-white">Seven Core Business Pillars</h2>
            <p className="mt-3 text-sm text-rds-silver">
              Select a pillar to inspect technical capabilities, related verified projects, and
              explore its dedicated engineering page.
            </p>
          </div>
          <CorePillarExplorer pillars={pillars} projects={projects} />
        </div>
      </section>

      {/* Section 04 — Featured Projects */}
      <section className="bg-rds-platinum py-20 md:py-28">
        <div className="container-rds">
          <div className="mb-10 max-w-2xl">
            <p className="text-xs font-semibold uppercase tracking-[0.26em] text-rds-gold-bronze">
              04 · Proven Execution
            </p>
            <h2 className="display-section mt-2 text-rds-carbon">Featured Projects</h2>
          </div>
          <FeaturedProjectsSection projects={projects} />
        </div>
      </section>

      {/* Section 05 — About RDS Group */}
      <section className="border-y border-rds-silver/25 bg-white py-20 md:py-28">
        <div className="container-rds grid gap-12 lg:grid-cols-12 lg:items-center">
          <div className="lg:col-span-6">
            <p className="text-xs font-semibold uppercase tracking-[0.26em] text-rds-gold-bronze">
              05 · About RDS Group
            </p>
            <h2 className="display-section mt-2 text-rds-carbon">Building the Future with Steel</h2>
            <p className="mt-5 text-base leading-relaxed text-rds-graphite">
              RDS Building Constructors (Pvt) Ltd provides customised structural steel,
              pre-engineered building, civil construction, roofing, heavy lifting, and interior
              architecture solutions across Sri Lanka.
            </p>
            <p className="mt-4 text-sm leading-relaxed text-rds-graphite">
              From concept and engineering estimation through 14,000 sq.ft in-house fabrication,
              site erection, and final handover, we prioritize structural quality, cost efficiency,
              and dependable execution.
            </p>
            <div className="mt-8 flex flex-wrap gap-4">
              <Link
                href="/about"
                className="inline-flex h-11 items-center gap-2 bg-rds-carbon px-6 text-xs font-semibold uppercase tracking-widest text-white hover:bg-rds-graphite"
              >
                About RDS Group <ArrowRight className="size-4" aria-hidden="true" />
              </Link>
              <Link
                href="/downloads"
                className="inline-flex h-11 items-center gap-2 border border-rds-carbon px-6 text-xs font-semibold uppercase tracking-widest text-rds-carbon hover:border-rds-gold hover:text-rds-gold-bronze"
              >
                <Download className="size-4" aria-hidden="true" />
                Company Profile
              </Link>
            </div>
          </div>
          <div className="border border-rds-silver/30 bg-rds-platinum p-8 lg:col-span-6">
            <p className="text-xs font-semibold uppercase tracking-[0.24em] text-rds-gold-bronze">
              Leadership Message
            </p>
            <blockquote className="mt-4 font-heading text-xl leading-relaxed text-rds-carbon">
              &ldquo;
              {experience.leadership[0]?.message ??
                "We believe that every successful building begins with a clear understanding of our client's needs."}
              &rdquo;
            </blockquote>
            <p className="mt-6 text-sm font-semibold text-rds-carbon">
              {experience.leadership[0]?.fullName ?? "Mr. Dimantha Chanu Ruwan"}
            </p>
            <p className="text-xs uppercase tracking-wider text-rds-graphite">
              {experience.leadership[0]?.title ?? "Managing Director"} · RDS Group of Companies
            </p>
          </div>
        </div>
      </section>

      {/* Section 06 — Our Business Divisions */}
      <section className="bg-rds-platinum py-20 md:py-28">
        <div className="container-rds">
          <p className="text-xs font-semibold uppercase tracking-[0.26em] text-rds-gold-bronze">
            06 · Unified Corporate Structure
          </p>
          <h2 className="display-section mt-2 text-rds-carbon">Four Specialized Divisions</h2>
          <div className="mt-12 grid gap-6 md:grid-cols-2 lg:grid-cols-4">
            {businesses.map((division, idx) => (
              <Link
                key={division.slug}
                href={`/businesses/${division.slug}`}
                className={
                  division.slug === "avelora"
                    ? "group flex flex-col justify-between border border-avelora-champagne/50 bg-avelora-ivory p-7 text-avelora-walnut transition-colors hover:border-avelora-walnut"
                    : "group flex flex-col justify-between border border-rds-silver/30 bg-white p-7 text-rds-carbon transition-colors hover:border-rds-gold"
                }
              >
                <div>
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
                  <p className="mt-3 text-sm leading-relaxed opacity-80">{division.description}</p>
                </div>
                <span className="mt-6 inline-flex items-center gap-1.5 text-xs font-semibold uppercase tracking-widest group-hover:text-rds-gold-bronze">
                  Explore Division <ArrowRight className="size-3.5" aria-hidden="true" />
                </span>
              </Link>
            ))}
          </div>
        </div>
      </section>

      {/* Section 07 — From Concept to Handover */}
      <section className="bg-rds-carbon py-20 text-white md:py-28">
        <div className="container-rds">
          <div className="mb-12 max-w-2xl">
            <p className="text-xs font-semibold uppercase tracking-[0.26em] text-rds-gold">
              07 · Engineering Methodology
            </p>
            <h2 className="display-section mt-2 text-white">From Concept to Handover</h2>
          </div>
          <ConceptToHandoverProcess />
        </div>
      </section>

      {/* Section 08 — Industries We Serve */}
      <section className="bg-white py-20">
        <div className="container-rds">
          <div className="flex flex-wrap items-end justify-between gap-4">
            <div>
              <p className="text-xs font-semibold uppercase tracking-[0.26em] text-rds-gold-bronze">
                08 · Sector Expertise
              </p>
              <h2 className="display-section mt-2 text-rds-carbon">Industries We Serve</h2>
            </div>
            <Link
              href="/industries"
              className="inline-flex items-center gap-2 text-xs font-semibold uppercase tracking-widest hover:text-rds-gold-bronze"
            >
              All Industries <ArrowRight className="size-4" aria-hidden="true" />
            </Link>
          </div>
          <div className="mt-10 grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
            {INDUSTRIES.map((ind, idx) => (
              <Link
                key={ind.slug}
                href={`/industries/${ind.slug}`}
                className="border border-rds-silver/30 bg-rds-platinum p-5 transition-colors hover:border-rds-gold"
              >
                <p className="text-xs font-semibold text-rds-gold-bronze">0{idx + 1}</p>
                <p className="mt-2 font-heading text-lg font-semibold text-rds-carbon">{ind.name}</p>
              </Link>
            ))}
          </div>
        </div>
      </section>

      {/* Section 09 — Engineering in Progress (Ongoing Projects) */}
      <section className="border-t border-rds-silver/25 bg-rds-platinum py-20">
        <div className="container-rds">
          <div className="flex flex-wrap items-end justify-between gap-4">
            <div>
              <p className="text-xs font-semibold uppercase tracking-[0.26em] text-rds-gold-bronze">
                09 · Active Construction Sites
              </p>
              <h2 className="display-section mt-2 text-rds-carbon">Engineering in Progress</h2>
            </div>
            <Link
              href="/projects/ongoing"
              className="inline-flex items-center gap-2 text-xs font-semibold uppercase tracking-widest hover:text-rds-gold-bronze"
            >
              View All Ongoing <ArrowRight className="size-4" aria-hidden="true" />
            </Link>
          </div>
          <div className="mt-10 grid gap-6 md:grid-cols-3">
            {ongoingProjects.map((proj) => (
              <Link
                key={proj.slug}
                href={`/projects/${proj.slug}`}
                className="border border-rds-silver/30 bg-white p-6 transition-colors hover:border-rds-gold"
              >
                <span className="inline-block bg-rds-gold/20 px-2.5 py-1 text-[11px] font-semibold uppercase tracking-widest text-rds-gold-bronze">
                  Ongoing Construction
                </span>
                <h3 className="mt-4 font-heading text-lg font-semibold text-rds-carbon">
                  {proj.title}
                </h3>
                <p className="mt-2 text-xs text-rds-graphite">{proj.location}</p>
                <p className="mt-3 text-sm text-rds-graphite">{proj.summary}</p>
                {proj.expectedCompletionAt && (
                  <p className="mt-4 text-xs font-medium text-rds-carbon">
                    Expected Completion:{" "}
                    {new Date(proj.expectedCompletionAt).toLocaleDateString("en-LK", {
                      year: "numeric",
                      month: "short",
                    })}
                  </p>
                )}
              </Link>
            ))}
          </div>
        </div>
      </section>

      {/* Section 10 — Facilities & Machinery */}
      <section className="bg-rds-graphite py-20 text-white">
        <div className="container-rds grid gap-10 lg:grid-cols-12">
          <div className="lg:col-span-5">
            <p className="text-xs font-semibold uppercase tracking-[0.26em] text-rds-gold">
              10 · Manufacturing &amp; Fleet
            </p>
            <h2 className="display-section mt-2 text-white">Facilities &amp; Machinery</h2>
            <p className="mt-4 text-sm leading-relaxed text-rds-silver">
              Our 14,000 sq.ft fabrication workshop in Thalagala combines structural steel cutting,
              drilling, MIG welding, surface preparation, and protective coating with dedicated
              crane and site erection logistics.
            </p>
            <Link
              href="/facilities"
              className="mt-6 inline-flex h-11 items-center gap-2 border border-rds-gold px-6 text-xs font-semibold uppercase tracking-widest text-rds-gold hover:bg-rds-gold hover:text-rds-carbon"
            >
              Inspect Facilities <ArrowRight className="size-4" aria-hidden="true" />
            </Link>
          </div>
          <div className="grid gap-4 sm:grid-cols-2 lg:col-span-7">
            {experience.equipment.slice(0, 6).map((eq) => (
              <div key={eq._id} className="border border-rds-silver/20 bg-rds-carbon/60 p-5">
                <p className="text-[11px] font-semibold uppercase tracking-widest text-rds-gold">
                  {eq.category.replace("_", " ")}
                </p>
                <p className="mt-2 font-heading text-base font-medium text-white">{eq.name}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Section 11 — Core Company Values */}
      <section className="bg-white py-20">
        <div className="container-rds">
          <p className="text-xs font-semibold uppercase tracking-[0.26em] text-rds-gold-bronze">
            11 · Guiding Principles
          </p>
          <h2 className="display-section mt-2 text-rds-carbon">Core Company Values</h2>
          <div className="mt-10 grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
            {experience.coreValues.map((val, idx) => (
              <div key={val.slug} className="border-t-2 border-rds-gold pt-5">
                <p className="font-heading text-xs font-semibold text-rds-gold-bronze">0{idx + 1}</p>
                <h3 className="mt-2 font-heading text-xl font-semibold text-rds-carbon">
                  {val.title}
                </h3>
                <p className="mt-2 text-sm leading-relaxed text-rds-graphite">{val.description}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Section 12 — Avelora Interior Experience (Warm Editorial Theme) */}
      <section className="theme-avelora border-y border-avelora-champagne/40 bg-avelora-ivory py-24 text-avelora-walnut">
        <div className="container-rds grid gap-10 lg:grid-cols-12 lg:items-center">
          <div className="lg:col-span-7">
            <p className="text-xs font-semibold uppercase tracking-[0.28em] text-avelora-champagne">
              12 · Avelora Interior Solutions · Member of RDS Group
            </p>
            <h2 className="mt-3 font-editorial text-4xl font-semibold leading-tight md:text-6xl">
              Exceptional Spaces.
              <br />
              Thoughtfully Designed.
            </h2>
            <p className="mt-5 max-w-2xl text-base leading-relaxed text-avelora-walnut/80">
              Transforming residential duplexes, executive offices, hotels, resorts, restaurants,
              and showrooms through intelligent space planning, 3D visualization, and custom
              furniture craftsmanship.
            </p>
            <div className="mt-8 flex flex-wrap gap-4">
              <Link
                href="/core-pillars/interior-design"
                className="inline-flex h-12 items-center gap-2 bg-avelora-walnut px-7 text-xs font-semibold uppercase tracking-widest text-avelora-ivory hover:bg-avelora-walnut/90"
              >
                Explore Interior Design <ArrowRight className="size-4" aria-hidden="true" />
              </Link>
              <Link
                href="/businesses/avelora"
                className="inline-flex h-12 items-center gap-2 border border-avelora-walnut/40 px-7 text-xs font-semibold uppercase tracking-widest text-avelora-walnut hover:border-avelora-walnut"
              >
                Visit Avelora Division
              </Link>
            </div>
          </div>
          <div className="grid grid-cols-2 gap-3 lg:col-span-5">
            {[
              "Luxury Residence",
              "Modern Classic",
              "Modern & Elegant",
              "Modern Contemporary",
              "Modern Minimalist",
              "Custom Furniture",
            ].map((style) => (
              <div
                key={style}
                className="border border-avelora-champagne/40 bg-white/70 p-4 font-editorial text-lg font-medium"
              >
                {style}
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Section 13 — Clients & Relationships */}
      <section className="bg-rds-platinum py-20">
        <div className="container-rds">
          <p className="text-xs font-semibold uppercase tracking-[0.26em] text-rds-gold-bronze">
            13 · Trusted By Industry Leaders
          </p>
          <h2 className="display-section mt-2 text-rds-carbon">Clients &amp; Relationships</h2>
          <div className="mt-10 grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
            {experience.clients.map((client) => (
              <div key={client.slug} className="border border-rds-silver/30 bg-white p-5">
                <p className="font-heading text-base font-semibold text-rds-carbon">{client.name}</p>
                {client.sector && (
                  <p className="mt-1 text-xs text-rds-graphite">{client.sector}</p>
                )}
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Section 14 — News & Insights */}
      <section className="bg-white py-20">
        <div className="container-rds flex flex-wrap items-end justify-between gap-4">
          <div>
            <p className="text-xs font-semibold uppercase tracking-[0.26em] text-rds-gold-bronze">
              14 · Engineering Briefings
            </p>
            <h2 className="display-section mt-2 text-rds-carbon">News &amp; Insights</h2>
            <p className="mt-3 max-w-xl text-sm text-rds-graphite">
              Technical perspectives on pre-engineered steel construction, structural safety, and
              commercial architecture in Sri Lanka.
            </p>
          </div>
          <Link
            href="/insights"
            className="inline-flex h-11 items-center gap-2 border border-rds-carbon px-6 text-xs font-semibold uppercase tracking-widest text-rds-carbon hover:border-rds-gold hover:text-rds-gold-bronze"
          >
            Read Insights <ArrowRight className="size-4" aria-hidden="true" />
          </Link>
        </div>
      </section>

      {/* Section 15 — Final Conversion Section */}
      <section className="bg-rds-carbon py-24 text-white">
        <div className="container-rds flex flex-col justify-between gap-8 lg:flex-row lg:items-center">
          <div>
            <p className="text-xs font-semibold uppercase tracking-[0.28em] text-rds-gold">
              Start Your Next Project
            </p>
            <h2 className="display-section mt-2 text-white">
              Let&apos;s Build Something Exceptional.
            </h2>
          </div>
          <div className="flex flex-wrap gap-4">
            <Link
              href="/request-a-proposal"
              className="inline-flex h-12 items-center gap-2 bg-rds-gold px-7 text-xs font-semibold uppercase tracking-widest text-rds-carbon hover:bg-rds-gold-bright"
            >
              Request a Proposal <ArrowRight className="size-4" aria-hidden="true" />
            </Link>
            <Link
              href="/contact"
              className="inline-flex h-12 items-center border border-rds-silver/40 px-7 text-xs font-semibold uppercase tracking-widest text-white hover:border-rds-gold hover:text-rds-gold"
            >
              Contact Our Team
            </Link>
          </div>
        </div>
      </section>
    </div>
  );
}
