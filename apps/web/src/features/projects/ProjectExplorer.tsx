"use client";

import { ArrowRight, LayoutGrid, List, MapPin, Search } from "lucide-react";
import Image from "next/image";
import Link from "next/link";
import { useEffect, useMemo, useState } from "react";
import type { PublicPillar, PublicProject } from "@/lib/public-data";
import { cn } from "@/lib/utils";

export function ProjectExplorer({
  projects,
  pillars,
  initialStatus = "all",
}: {
  projects: PublicProject[];
  pillars: PublicPillar[];
  initialStatus?: "all" | "completed" | "ongoing";
}) {
  const [search, setSearch] = useState("");
  const [status, setStatus] = useState<string>(initialStatus);
  const [pillarSlug, setPillarSlug] = useState("");
  const [view, setView] = useState<"grid" | "editorial">("grid");

  useEffect(() => {
    const params = new URLSearchParams(window.location.search);
    const q = params.get("q");
    const s = params.get("status");
    const p = params.get("pillar");
    if (q) setSearch(q);
    if (s && ["all", "completed", "ongoing"].includes(s)) setStatus(s);
    if (p) setPillarSlug(p);
  }, []);

  useEffect(() => {
    const params = new URLSearchParams();
    if (search.trim()) params.set("q", search.trim());
    if (status !== "all" && status !== initialStatus) params.set("status", status);
    if (pillarSlug) params.set("pillar", pillarSlug);
    const qs = params.toString();
    const nextUrl = qs ? `${window.location.pathname}?${qs}` : window.location.pathname;
    window.history.replaceState(null, "", nextUrl);
  }, [search, status, pillarSlug, initialStatus]);

  const filtered = useMemo(() => {
    const q = search.trim().toLowerCase();
    return projects.filter((p) => {
      if (status !== "all" && p.status !== status) return false;
      if (pillarSlug && !p.corePillarIds?.some((c) => c.slug === pillarSlug)) return false;
      if (q) {
        const hay = `${p.title} ${p.location} ${p.summary}`.toLowerCase();
        if (!hay.includes(q)) return false;
      }
      return true;
    });
  }, [projects, search, status, pillarSlug]);

  function resetFilters() {
    setSearch("");
    setStatus("all");
    setPillarSlug("");
  }

  return (
    <div className="space-y-8">
      {/* Filter Bar */}
      <div className="grid gap-3 border border-rds-silver/30 bg-white p-4 md:grid-cols-12 md:items-center">
        <div className="relative md:col-span-4">
          <Search
            className="pointer-events-none absolute top-1/2 left-3 size-4 -translate-y-1/2 text-rds-graphite/60"
            aria-hidden="true"
          />
          <input
            type="search"
            aria-label="Search projects"
            value={search}
            onChange={(e) => setSearch(e.target.value)}
            placeholder="Search by project name or location..."
            className="h-10 w-full border border-rds-silver/50 pr-3 pl-9 text-sm"
          />
        </div>

        <select
          aria-label="Filter by project status"
          value={status}
          onChange={(e) => setStatus(e.target.value)}
          className="h-10 border border-rds-silver/50 bg-white px-3 text-sm md:col-span-2"
        >
          <option value="all">All Statuses</option>
          <option value="completed">Completed</option>
          <option value="ongoing">Ongoing</option>
        </select>

        <select
          aria-label="Filter by core pillar"
          value={pillarSlug}
          onChange={(e) => setPillarSlug(e.target.value)}
          className="h-10 border border-rds-silver/50 bg-white px-3 text-sm md:col-span-3"
        >
          <option value="">All Core Pillars</option>
          {pillars.map((p) => (
            <option key={p.slug} value={p.slug}>
              {p.pillarNumber} · {p.name}
            </option>
          ))}
        </select>

        <div className="flex items-center justify-between gap-2 md:col-span-3 md:justify-end">
          <button
            type="button"
            onClick={resetFilters}
            className="text-xs font-medium text-rds-graphite underline hover:text-rds-carbon"
          >
            Reset
          </button>
          <div className="inline-flex border border-rds-silver/40">
            <button
              type="button"
              aria-label="Grid layout"
              onClick={() => setView("grid")}
              className={cn("p-2", view === "grid" ? "bg-rds-carbon text-rds-gold" : "bg-white")}
            >
              <LayoutGrid className="size-4" />
            </button>
            <button
              type="button"
              aria-label="Editorial list layout"
              onClick={() => setView("editorial")}
              className={cn("p-2", view === "editorial" ? "bg-rds-carbon text-rds-gold" : "bg-white")}
            >
              <List className="size-4" />
            </button>
          </div>
        </div>
      </div>

      <p className="text-xs uppercase tracking-widest text-rds-graphite">
        Showing {filtered.length} of {projects.length} verified projects
      </p>

      {filtered.length === 0 ? (
        <div className="border border-rds-silver/30 bg-white p-10 text-center">
          <p className="font-heading text-lg font-semibold">No matching projects found</p>
          <p className="mt-2 text-sm text-rds-graphite">
            Try clearing your search or selecting a different core pillar.
          </p>
          <button
            type="button"
            onClick={resetFilters}
            className="mt-4 bg-rds-gold px-5 py-2 text-xs font-semibold uppercase tracking-widest text-rds-carbon"
          >
            Reset Filters
          </button>
        </div>
      ) : (
        <div
          className={cn(
            view === "grid" ? "grid gap-6 md:grid-cols-2 lg:grid-cols-3" : "space-y-4"
          )}
        >
          {filtered.map((project) => (
            <Link
              key={project.slug}
              href={`/projects/${project.slug}`}
              className={cn(
                "group border border-rds-silver/30 bg-white p-6 transition-colors hover:border-rds-gold",
                view === "editorial"
                  ? "flex flex-col justify-between gap-4 md:flex-row md:items-center"
                  : "flex flex-col justify-between"
              )}
            >
              <div className="max-w-2xl">
                {project.coverImageId?.secureUrl && view === "grid" && (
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
                <div className="flex flex-wrap items-center gap-2 text-[11px] font-semibold uppercase tracking-widest">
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
                <h2 className="mt-3 font-heading text-xl font-semibold text-rds-carbon group-hover:text-rds-gold-bronze">
                  {project.title}
                </h2>
                <p className="mt-1.5 inline-flex items-center gap-1.5 text-xs text-rds-graphite">
                  <MapPin className="size-3.5 text-rds-gold-bronze" aria-hidden="true" />
                  {project.location}
                </p>
                <p className="mt-3 text-sm text-rds-graphite">{project.summary}</p>
              </div>
              <span className="mt-4 inline-flex shrink-0 items-center gap-1.5 text-xs font-semibold uppercase tracking-widest text-rds-carbon group-hover:text-rds-gold-bronze md:mt-0">
                View Project <ArrowRight className="size-3.5" aria-hidden="true" />
              </span>
            </Link>
          ))}
        </div>
      )}
    </div>
  );
}
