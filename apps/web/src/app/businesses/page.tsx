import { ArrowRight } from "lucide-react";
import type { Metadata } from "next";
import Link from "next/link";
import { getPublicBusinesses } from "@/lib/public-data";
import { cn } from "@/lib/utils";

export const metadata: Metadata = {
  title: "Our Businesses — Four Specialized Divisions",
  description:
    "RDS Building Constructors, RDS Roofing, RDS Heavy Solutions, and Avelora Interior Solutions — unified under RDS Group of Companies in Sri Lanka.",
};

export default async function BusinessesIndexPage() {
  const divisions = await getPublicBusinesses();

  return (
    <div>
      <section className="bg-rds-carbon py-20 text-white">
        <div className="container-rds">
          <p className="text-xs font-semibold uppercase tracking-[0.28em] text-rds-gold">
            RDS Group of Companies
          </p>
          <h1 className="display-hero mt-3">Four Specialized Business Divisions</h1>
          <p className="mt-4 max-w-2xl text-base text-rds-silver">
            A unified engineering, manufacturing, logistics, and interior design ecosystem serving
            industrial, commercial, hospitality, and residential clients across Sri Lanka.
          </p>
        </div>
      </section>

      <section className="bg-rds-platinum py-20">
        <div className="container-rds grid gap-6 md:grid-cols-2">
          {divisions.map((div, idx) => (
            <Link
              key={div.slug}
              href={`/businesses/${div.slug}`}
              className={cn(
                "group flex flex-col justify-between border p-8 transition-colors",
                div.slug === "avelora"
                  ? "border-avelora-champagne/60 bg-avelora-ivory text-avelora-walnut hover:border-avelora-walnut"
                  : "border-rds-silver/30 bg-white text-rds-carbon hover:border-rds-gold"
              )}
            >
              <div>
                <p className="text-xs font-semibold uppercase tracking-[0.25em] text-rds-gold-bronze">
                  Division 0{idx + 1} · Member of RDS Group
                </p>
                <h2
                  className={cn(
                    "mt-3 text-3xl font-semibold",
                    div.slug === "avelora" ? "font-editorial" : "font-heading"
                  )}
                >
                  {div.name}
                </h2>
                <p className="mt-3 text-sm leading-relaxed opacity-85">{div.description}</p>
              </div>
              <span className="mt-8 inline-flex items-center gap-2 text-xs font-semibold uppercase tracking-widest group-hover:text-rds-gold-bronze">
                Explore {div.name} <ArrowRight className="size-4" aria-hidden="true" />
              </span>
            </Link>
          ))}
        </div>
      </section>
    </div>
  );
}
