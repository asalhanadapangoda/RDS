"use client";

import { ArrowRight, CheckCircle2 } from "lucide-react";
import Link from "next/link";
import { useState } from "react";
import type { PublicPillar, PublicProject } from "@/lib/public-data";
import { cn } from "@/lib/utils";

export function CorePillarExplorer({
  pillars,
  projects,
}: {
  pillars: PublicPillar[];
  projects: PublicProject[];
}) {
  const [activeIndex, setActiveIndex] = useState(0);
  const active = pillars[activeIndex] ?? pillars[0];

  if (!active) return null;

  const related = projects
    .filter((p) => p.corePillarIds?.some((c) => c.slug === active.slug))
    .slice(0, 3);

  const isAvelora = active.slug === "interior-design";

  return (
    <div className="grid gap-8 lg:grid-cols-12">
      {/* Vertical Numbered Selector */}
      <div className="divide-y divide-rds-silver/15 border-y border-rds-silver/15 lg:col-span-5">
        {pillars.map((pillar, idx) => {
          const selected = idx === activeIndex;
          return (
            <button
              key={pillar.slug}
              type="button"
              onClick={() => setActiveIndex(idx)}
              aria-pressed={selected}
              className={cn(
                "flex w-full items-center justify-between gap-4 py-4 text-left transition-colors",
                selected ? "text-rds-gold" : "text-rds-silver hover:text-white"
              )}
            >
              <span className="flex items-baseline gap-4">
                <span className="font-heading text-xs font-semibold tracking-widest">
                  {pillar.pillarNumber}
                </span>
                <span className="font-heading text-base font-medium md:text-lg">
                  {pillar.name}
                </span>
              </span>
              <ArrowRight
                className={cn(
                  "size-4 shrink-0 transition-transform",
                  selected ? "translate-x-1 text-rds-gold" : "opacity-40"
                )}
                aria-hidden="true"
              />
            </button>
          );
        })}
      </div>

      {/* Active Pillar Architectural Detail Panel */}
      <div
        className={cn(
          "flex flex-col justify-between border p-8 md:p-10 lg:col-span-7",
          isAvelora
            ? "border-avelora-champagne/50 bg-avelora-ivory text-avelora-walnut"
            : "border-rds-silver/20 bg-rds-graphite text-white"
        )}
      >
        <div>
          <p
            className={cn(
              "text-xs font-semibold uppercase tracking-[0.25em]",
              isAvelora ? "text-avelora-champagne" : "text-rds-gold"
            )}
          >
            Core Pillar {active.pillarNumber}
          </p>
          <h3
            className={cn(
              "mt-3 text-2xl font-semibold md:text-3xl",
              isAvelora ? "font-editorial text-4xl" : "font-heading"
            )}
          >
            {active.name}
          </h3>
          <p
            className={cn(
              "mt-4 text-sm leading-relaxed md:text-base",
              isAvelora ? "text-avelora-walnut/85" : "text-rds-silver"
            )}
          >
            {active.fullDescription}
          </p>

          <ul className="mt-6 grid gap-2.5 sm:grid-cols-2">
            {active.capabilities.map((cap) => (
              <li key={cap} className="flex items-start gap-2 text-xs md:text-sm">
                <CheckCircle2
                  className={cn(
                    "mt-0.5 size-4 shrink-0",
                    isAvelora ? "text-avelora-champagne" : "text-rds-gold"
                  )}
                  aria-hidden="true"
                />
                <span>{cap}</span>
              </li>
            ))}
          </ul>

          {related.length > 0 && (
            <div className="mt-8 border-t border-current/15 pt-5">
              <p className="text-[11px] font-semibold uppercase tracking-[0.22em] opacity-70">
                Related Verified Projects
              </p>
              <div className="mt-3 flex flex-wrap gap-2">
                {related.map((proj) => (
                  <Link
                    key={proj.slug}
                    href={`/projects/${proj.slug}`}
                    className="border border-current/25 px-3 py-1.5 text-xs transition-colors hover:border-rds-gold hover:text-rds-gold"
                  >
                    {proj.title}
                  </Link>
                ))}
              </div>
            </div>
          )}
        </div>

        <div className="mt-8 pt-4">
          <Link
            href={`/core-pillars/${active.slug}`}
            className={cn(
              "inline-flex h-11 items-center gap-2 px-6 text-xs font-semibold uppercase tracking-widest transition-colors",
              isAvelora
                ? "bg-avelora-walnut text-avelora-ivory hover:bg-avelora-walnut/90"
                : "bg-rds-gold text-rds-carbon hover:bg-rds-gold-bright"
            )}
          >
            Explore {active.name}
            <ArrowRight className="size-4" aria-hidden="true" />
          </Link>
        </div>
      </div>
    </div>
  );
}
