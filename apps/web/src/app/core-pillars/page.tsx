import { ArrowRight } from "lucide-react";
import type { Metadata } from "next";
import Link from "next/link";
import { getPublicPillars } from "@/lib/public-data";
import { cn } from "@/lib/utils";

export const metadata: Metadata = {
  title: "Seven Core Business Pillars",
  description:
    "Explore RDS Group's seven core engineering, construction, fabrication, roofing, heavy lifting, and Avelora interior design pillars in Sri Lanka.",
};

export default async function CorePillarsIndexPage() {
  const pillars = await getPublicPillars();

  return (
    <div>
      <section className="bg-rds-carbon py-20 text-white">
        <div className="container-rds">
          <p className="text-xs font-semibold uppercase tracking-[0.28em] text-rds-gold">
            Service Architecture
          </p>
          <h1 className="display-hero mt-3 max-w-4xl text-white">Seven Core Business Pillars</h1>
          <p className="mt-4 max-w-2xl text-base text-rds-silver">
            Every pillar is delivered by specialized engineering, fabrication, rigging, or interior
            design teams within RDS Group.
          </p>
        </div>
      </section>

      <section className="bg-rds-platinum py-20">
        <div className="container-rds grid gap-6 md:grid-cols-2">
          {pillars.map((pillar) => {
            const isAvelora = pillar.slug === "interior-design";
            return (
              <Link
                key={pillar.slug}
                href={`/core-pillars/${pillar.slug}`}
                className={cn(
                  "group flex flex-col justify-between border p-8 transition-colors",
                  isAvelora
                    ? "border-avelora-champagne/60 bg-avelora-ivory text-avelora-walnut hover:border-avelora-walnut md:col-span-2"
                    : "border-rds-silver/30 bg-white text-rds-carbon hover:border-rds-gold"
                )}
              >
                <div>
                  <p className="font-heading text-xs font-semibold uppercase tracking-[0.25em] text-rds-gold-bronze">
                    Pillar {pillar.pillarNumber}
                  </p>
                  <h2
                    className={cn(
                      "mt-2 text-2xl font-semibold",
                      isAvelora ? "font-editorial text-3xl" : "font-heading"
                    )}
                  >
                    {pillar.name}
                  </h2>
                  <p className="mt-3 text-sm leading-relaxed opacity-85">{pillar.fullDescription}</p>
                </div>
                <span className="mt-6 inline-flex items-center gap-2 text-xs font-semibold uppercase tracking-widest group-hover:text-rds-gold-bronze">
                  Explore Dedicated Pillar Page <ArrowRight className="size-4" aria-hidden="true" />
                </span>
              </Link>
            );
          })}
        </div>
      </section>
    </div>
  );
}
