"use client";

import { ArrowRight, MapPin } from "lucide-react";
import Image from "next/image";
import Link from "next/link";
import { useState } from "react";
import type { PublicProject } from "@/lib/public-data";
import { cn } from "@/lib/utils";

type FilterTab = "all" | "completed" | "ongoing";

export function FeaturedProjectsSection({ projects }: { projects: PublicProject[] }) {
  const [tab, setTab] = useState<FilterTab>("all");

  const filtered = projects.filter((p) => (tab === "all" ? true : p.status === tab)).slice(0, 6);

  return (
    <div>
      <div className="flex flex-wrap items-center justify-between gap-4">
        <div className="flex gap-2" role="tablist" aria-label="Filter featured projects">
          {(["all", "completed", "ongoing"] as const).map((t) => (
            <button
              key={t}
              type="button"
              role="tab"
              aria-selected={tab === t}
              onClick={() => setTab(t)}
              className={cn(
                "px-4 py-2 text-xs font-semibold uppercase tracking-widest transition-colors",
                tab === t
                  ? "bg-rds-carbon text-rds-gold"
                  : "border border-rds-silver/40 bg-white text-rds-carbon hover:border-rds-carbon"
              )}
            >
              {t === "all" ? "All Featured" : t}
            </button>
          ))}
        </div>
        <Link
          href="/projects"
          className="inline-flex items-center gap-2 text-xs font-semibold uppercase tracking-widest text-rds-carbon hover:text-rds-gold-bronze"
        >
          Full Project Explorer <ArrowRight className="size-4" aria-hidden="true" />
        </Link>
      </div>

      <div className="mt-8 grid gap-6 md:grid-cols-2 lg:grid-cols-3">
        {filtered.map((project) => (
          <Link
            key={project.slug}
            href={`/projects/${project.slug}`}
            className="group flex flex-col justify-between border border-rds-silver/30 bg-white p-6 transition-colors hover:border-rds-gold"
          >
            <div>
              {project.coverImageId?.secureUrl && (
                <div className="relative mb-4 aspect-[16/10] w-full overflow-hidden bg-rds-carbon">
                  <Image
                    src={project.coverImageId.secureUrl}
                    alt={project.coverImageId.alt || project.title}
                    fill
                    sizes="(max-width: 768px) 100vw, 33vw"
                    className="object-cover transition-transform duration-300 group-hover:scale-105"
                  />
                </div>
              )}
              <div className="flex items-center justify-between gap-2 text-[11px] font-semibold uppercase tracking-widest">
                <span
                  className={cn(
                    "px-2.5 py-1",
                    project.status === "ongoing"
                      ? "bg-rds-gold/20 text-rds-gold-bronze"
                      : "bg-rds-carbon text-white"
                  )}
                >
                  {project.status}
                </span>
                {project.areaSqFt && (
                  <span className="text-rds-graphite">
                    {project.areaSqFt.toLocaleString()} sq.ft
                  </span>
                )}
              </div>
              <h3 className="mt-4 font-heading text-xl font-semibold text-rds-carbon group-hover:text-rds-gold-bronze">
                {project.title}
              </h3>
              <p className="mt-2 inline-flex items-center gap-1.5 text-xs text-rds-graphite">
                <MapPin className="size-3.5 text-rds-gold-bronze" aria-hidden="true" />
                {project.location}
              </p>
              <p className="mt-3 line-clamp-3 text-sm leading-relaxed text-rds-graphite">
                {project.summary}
              </p>
            </div>

            <div className="mt-6 flex items-center justify-between border-t border-rds-silver/25 pt-4 text-xs">
              <span className="text-rds-graphite">
                {project.corePillarIds?.map((c) => c.pillarNumber).filter(Boolean).join(" · ") ||
                  "Steel Engineering"}
              </span>
              <span className="inline-flex items-center gap-1 font-semibold uppercase tracking-wider text-rds-carbon group-hover:text-rds-gold-bronze">
                Case Study <ArrowRight className="size-3.5" aria-hidden="true" />
              </span>
            </div>
          </Link>
        ))}
      </div>
    </div>
  );
}
