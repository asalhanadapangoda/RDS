"use client";

import { Search } from "lucide-react";
import Link from "next/link";
import { useState, type FormEvent } from "react";
import { Button } from "@/components/ui/button";
import { apiClient } from "@/lib/api-client";

interface SearchResults {
  projects: Array<{ title: string; slug: string; location: string; status: string }>;
  corePillars: Array<{ name: string; slug: string; pillarNumber: string }>;
  businesses: Array<{ name: string; slug: string; description: string }>;
  services: Array<{ name: string; slug: string; category: string }>;
}

export default function SearchPage() {
  const [query, setQuery] = useState("");
  const [results, setResults] = useState<SearchResults | null>(null);
  const [searching, setSearching] = useState(false);

  async function handleSearch(e: FormEvent) {
    e.preventDefault();
    if (!query.trim()) return;
    setSearching(true);
    try {
      const res = await apiClient.get<SearchResults>(
        `/search?q=${encodeURIComponent(query.trim())}`
      );
      setResults(res.data);
    } finally {
      setSearching(false);
    }
  }

  return (
    <div>
      <section className="bg-rds-carbon py-20 text-white">
        <div className="container-rds">
          <p className="text-xs font-semibold uppercase tracking-[0.28em] text-rds-gold">
            Global Search
          </p>
          <h1 className="display-section mt-3">Search RDS Group</h1>
          <form onSubmit={(e) => void handleSearch(e)} className="mt-6 flex max-w-2xl gap-2">
            <div className="relative flex-1">
              <Search className="pointer-events-none absolute top-1/2 left-3 size-4 -translate-y-1/2 text-rds-silver" />
              <input
                type="search"
                value={query}
                onChange={(e) => setQuery(e.target.value)}
                placeholder="Search warehouses, Tangalle, roofing, Avelora..."
                className="h-12 w-full border border-rds-silver/30 bg-rds-graphite pr-3 pl-10 text-sm text-white placeholder:text-rds-silver/60"
              />
            </div>
            <Button type="submit" variant="gold" disabled={searching}>
              {searching ? "Searching..." : "Search"}
            </Button>
          </form>
        </div>
      </section>

      {results && (
        <section className="container-rds space-y-10 py-14">
          {results.projects.length > 0 && (
            <div>
              <h2 className="font-heading text-xl font-semibold">Projects</h2>
              <div className="mt-4 grid gap-4 md:grid-cols-3">
                {results.projects.map((p) => (
                  <Link
                    key={p.slug}
                    href={`/projects/${p.slug}`}
                    className="border border-rds-silver/30 bg-white p-4 hover:border-rds-gold"
                  >
                    <p className="text-xs uppercase text-rds-gold-bronze">{p.status}</p>
                    <p className="mt-1 font-heading font-semibold">{p.title}</p>
                    <p className="text-xs text-rds-graphite">{p.location}</p>
                  </Link>
                ))}
              </div>
            </div>
          )}

          {results.corePillars.length > 0 && (
            <div>
              <h2 className="font-heading text-xl font-semibold">Core Pillars</h2>
              <div className="mt-4 flex flex-wrap gap-3">
                {results.corePillars.map((c) => (
                  <Link
                    key={c.slug}
                    href={`/core-pillars/${c.slug}`}
                    className="border border-rds-silver/30 bg-white px-4 py-2 text-sm hover:border-rds-gold"
                  >
                    {c.pillarNumber} · {c.name}
                  </Link>
                ))}
              </div>
            </div>
          )}

          {results.businesses.length > 0 && (
            <div>
              <h2 className="font-heading text-xl font-semibold">Business Divisions</h2>
              <div className="mt-4 flex flex-wrap gap-3">
                {results.businesses.map((b) => (
                  <Link
                    key={b.slug}
                    href={`/businesses/${b.slug}`}
                    className="border border-rds-silver/30 bg-white px-4 py-2 text-sm hover:border-rds-gold"
                  >
                    {b.name}
                  </Link>
                ))}
              </div>
            </div>
          )}
        </section>
      )}
    </div>
  );
}
