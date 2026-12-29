import type { Metadata } from "next";
import Link from "next/link";
import { getPublicProjects } from "@/lib/public-data";

const INDUSTRY_SLUGS = [
  "industrial",
  "warehousing-and-logistics",
  "commercial",
  "manufacturing",
  "hospitality",
  "residential",
  "infrastructure",
  "agriculture",
];

export function generateStaticParams() {
  return INDUSTRY_SLUGS.map((slug) => ({ slug }));
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ slug: string }>;
}): Promise<Metadata> {
  const { slug } = await params;
  const label = slug.replace(/-/g, " ").replace(/\b\w/g, (c) => c.toUpperCase());
  return {
    title: `${label} Projects & Solutions`,
    description: `RDS Group engineering, construction, and interior design projects for the ${label} sector in Sri Lanka.`,
  };
}

export default async function IndustryDetailPage({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  const projects = await getPublicProjects(`?industry=${slug}&limit=24`);
  const matched = projects.filter((p) => p.industryIds?.some((i) => i.slug === slug));
  const title = slug.replace(/-/g, " ").replace(/\b\w/g, (c) => c.toUpperCase());

  return (
    <div>
      <section className="bg-rds-carbon py-20 text-white">
        <div className="container-rds">
          <p className="text-xs font-semibold uppercase tracking-[0.28em] text-rds-gold">Industry</p>
          <h1 className="display-hero mt-3">{title}</h1>
        </div>
      </section>
      <section className="container-rds py-16">
        {matched.length === 0 ? (
          <div className="border border-rds-silver/30 bg-white p-8">
            <p className="text-sm text-rds-graphite">
              Contact our engineering team to discuss custom solutions for the {title} sector.
            </p>
            <Link
              href="/request-a-proposal"
              className="mt-4 inline-flex h-11 items-center bg-rds-gold px-6 text-xs font-semibold uppercase tracking-widest text-rds-carbon"
            >
              Request a Proposal
            </Link>
          </div>
        ) : (
          <div className="grid gap-6 md:grid-cols-3">
            {matched.map((p) => (
              <Link
                key={p.slug}
                href={`/projects/${p.slug}`}
                className="border border-rds-silver/30 bg-white p-6 hover:border-rds-gold"
              >
                <p className="text-xs font-semibold uppercase text-rds-gold-bronze">{p.status}</p>
                <h2 className="mt-2 font-heading text-lg font-semibold">{p.title}</h2>
                <p className="mt-2 text-xs text-rds-graphite">{p.summary}</p>
              </Link>
            ))}
          </div>
        )}
      </section>
    </div>
  );
}
