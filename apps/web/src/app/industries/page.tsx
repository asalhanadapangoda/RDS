import { ArrowRight } from "lucide-react";
import type { Metadata } from "next";
import Link from "next/link";

const INDUSTRIES = [
  { name: "Industrial", slug: "industrial", desc: "Heavy industrial steel facilities and clear-span production structures." },
  { name: "Warehousing & Logistics", slug: "warehousing-and-logistics", desc: "High-capacity logistics warehouses, crate & vehicle storage complexes." },
  { name: "Commercial", slug: "commercial", desc: "Multi-storey commercial steel superstructures, offices, and showrooms." },
  { name: "Manufacturing", slug: "manufacturing", desc: "Food storage facilities and custom manufacturing plants." },
  { name: "Hospitality", slug: "hospitality", desc: "Boutique hotels, coastal villas, resorts, and restaurant interiors." },
  { name: "Residential", slug: "residential", desc: "Luxury residential duplexes and custom furniture by Avelora Interior Solutions." },
  { name: "Infrastructure", slug: "infrastructure", desc: "Utility control buildings and public infrastructure steel works." },
  { name: "Agriculture", slug: "agriculture", desc: "Modern dairy farm facilities and agricultural steel structures." },
] as const;

export const metadata: Metadata = {
  title: "Industries We Serve",
  description: "Industrial, warehousing, commercial, manufacturing, hospitality, residential, infrastructure, and agricultural sectors served by RDS Group.",
};

export default function IndustriesPage() {
  return (
    <div>
      <section className="bg-rds-carbon py-20 text-white">
        <div className="container-rds">
          <p className="text-xs font-semibold uppercase tracking-[0.28em] text-rds-gold">
            Sector Expertise
          </p>
          <h1 className="display-hero mt-3">Industries We Serve</h1>
        </div>
      </section>
      <section className="container-rds grid gap-6 py-16 sm:grid-cols-2 lg:grid-cols-4">
        {INDUSTRIES.map((ind) => (
          <Link
            key={ind.slug}
            href={`/industries/${ind.slug}`}
            className="group flex flex-col justify-between border border-rds-silver/30 bg-white p-6 hover:border-rds-gold"
          >
            <div>
              <h2 className="font-heading text-xl font-semibold text-rds-carbon">{ind.name}</h2>
              <p className="mt-2 text-sm text-rds-graphite">{ind.desc}</p>
            </div>
            <span className="mt-6 inline-flex items-center gap-1.5 text-xs font-semibold uppercase tracking-widest group-hover:text-rds-gold-bronze">
              View Projects <ArrowRight className="size-3.5" />
            </span>
          </Link>
        ))}
      </section>
    </div>
  );
}
