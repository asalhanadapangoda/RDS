import { ArrowRight, CheckCircle2 } from "lucide-react";
import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { BreadcrumbJsonLd } from "@/components/seo/BreadcrumbJsonLd";
import { PillarExperienceModule } from "@/features/pillars/PillarExperienceModule";
import {
  FALLBACK_PILLARS,
  getPublicPillarBySlug,
  getPublicPillars,
} from "@/lib/public-data";
import { cn } from "@/lib/utils";

export function generateStaticParams() {
  return FALLBACK_PILLARS.map((p) => ({ slug: p.slug }));
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ slug: string }>;
}): Promise<Metadata> {
  const { slug } = await params;
  const pillar = await getPublicPillarBySlug(slug);
  if (!pillar) return { title: "Pillar Not Found" };

  return {
    title: `${pillar.name} | Core Pillar ${pillar.pillarNumber}`,
    description: pillar.shortDescription,
    alternates: { canonical: `/core-pillars/${pillar.slug}` },
  };
}

export default async function CorePillarDetailPage({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  const [pillar, allPillars] = await Promise.all([
    getPublicPillarBySlug(slug),
    getPublicPillars(),
  ]);

  if (!pillar) {
    notFound();
  }

  const isAvelora = pillar.slug === "interior-design";
  const relatedPillars = allPillars.filter((p) => p.slug !== pillar.slug).slice(0, 3);

  const jsonLd = {
    "@context": "https://schema.org",
    "@type": "Service",
    name: pillar.name,
    description: pillar.fullDescription,
    provider: {
      "@type": "Organization",
      name: isAvelora ? "Avelora Interior Solutions (RDS Group)" : "RDS Building Constructors (Pvt) Ltd",
    },
    areaServed: "Sri Lanka",
  };

  return (
    <div className={isAvelora ? "theme-avelora bg-avelora-ivory text-avelora-walnut" : ""}>
      <BreadcrumbJsonLd
        items={[
          { name: "Home", path: "/" },
          { name: "Core Pillars", path: "/core-pillars" },
          { name: pillar.name, path: `/core-pillars/${pillar.slug}` },
        ]}
      />
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }}
      />

      {/* Cinematic Service Hero + Breadcrumbs */}
      <section
        className={cn(
          "py-20",
          isAvelora ? "bg-avelora-walnut text-avelora-ivory" : "bg-rds-carbon text-white"
        )}
      >
        <div className="container-rds">
          <nav aria-label="Breadcrumb" className="text-xs opacity-75">
            <Link href="/" className="hover:underline">Home</Link> /{" "}
            <Link href="/core-pillars" className="hover:underline">Core Pillars</Link> /{" "}
            <span>{pillar.name}</span>
          </nav>
          <p className="mt-6 text-xs font-semibold uppercase tracking-[0.28em] text-rds-gold">
            Core Pillar {pillar.pillarNumber}
          </p>
          <h1
            className={cn(
              "mt-3 max-w-4xl font-semibold",
              isAvelora ? "font-editorial text-5xl md:text-6xl" : "display-hero"
            )}
          >
            {pillar.name}
          </h1>
          <p className="mt-5 max-w-2xl text-base leading-relaxed opacity-85">
            {pillar.fullDescription}
          </p>
          <div className="mt-8">
            <Link
              href={`/request-a-proposal?pillar=${pillar.slug}`}
              className="inline-flex h-12 items-center gap-2 bg-rds-gold px-7 text-xs font-semibold uppercase tracking-widest text-rds-carbon hover:bg-rds-gold-bright"
            >
              Request a Proposal for {pillar.name}
              <ArrowRight className="size-4" aria-hidden="true" />
            </Link>
          </div>
        </div>
      </section>

      <div className="container-rds space-y-16 py-16">
        {/* Technical Capabilities */}
        <section>
          <h2 className="font-heading text-2xl font-semibold">Technical Capabilities</h2>
          <ul className="mt-6 grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
            {pillar.capabilities.map((cap) => (
              <li
                key={cap}
                className="flex items-start gap-3 border border-rds-silver/30 bg-white p-5 text-sm text-rds-carbon"
              >
                <CheckCircle2 className="mt-0.5 size-4 shrink-0 text-rds-gold-bronze" aria-hidden="true" />
                <span>{cap}</span>
              </li>
            ))}
          </ul>
        </section>

        {/* Unique Pillar Experience Module */}
        <PillarExperienceModule slug={pillar.slug} />

        {/* Related Completed & Ongoing Projects */}
        {(pillar.completedProjects?.length || pillar.ongoingProjects?.length) ? (
          <section className="space-y-8">
            {pillar.completedProjects && pillar.completedProjects.length > 0 && (
              <div>
                <h2 className="font-heading text-2xl font-semibold">Completed Projects</h2>
                <div className="mt-5 grid gap-5 md:grid-cols-3">
                  {pillar.completedProjects.map((proj) => (
                    <Link
                      key={proj.slug}
                      href={`/projects/${proj.slug}`}
                      className="border border-rds-silver/30 bg-white p-5 text-rds-carbon hover:border-rds-gold"
                    >
                      <p className="text-[11px] font-semibold uppercase tracking-widest text-rds-gold-bronze">
                        Completed · {proj.location}
                      </p>
                      <h3 className="mt-2 font-heading text-lg font-semibold">{proj.title}</h3>
                      <p className="mt-2 text-xs text-rds-graphite">{proj.summary}</p>
                    </Link>
                  ))}
                </div>
              </div>
            )}

            {pillar.ongoingProjects && pillar.ongoingProjects.length > 0 && (
              <div>
                <h2 className="font-heading text-2xl font-semibold">Ongoing Projects</h2>
                <div className="mt-5 grid gap-5 md:grid-cols-3">
                  {pillar.ongoingProjects.map((proj) => (
                    <Link
                      key={proj.slug}
                      href={`/projects/${proj.slug}`}
                      className="border border-rds-gold/50 bg-white p-5 text-rds-carbon hover:border-rds-carbon"
                    >
                      <p className="text-[11px] font-semibold uppercase tracking-widest text-rds-gold-bronze">
                        Ongoing · {proj.location}
                      </p>
                      <h3 className="mt-2 font-heading text-lg font-semibold">{proj.title}</h3>
                      <p className="mt-2 text-xs text-rds-graphite">{proj.summary}</p>
                    </Link>
                  ))}
                </div>
              </div>
            )}
          </section>
        ) : null}

        {/* Quality, Safety & Related Pillars */}
        <section className="grid gap-8 border-t border-rds-silver/30 pt-12 lg:grid-cols-2">
          <div className="border border-rds-silver/30 bg-white p-6 text-rds-carbon">
            <h2 className="font-heading text-xl font-semibold">Quality Assurance &amp; Safety</h2>
            <p className="mt-3 text-sm leading-relaxed text-rds-graphite">
              Every project under {pillar.name} follows material verification, dimensional
              inspections, site risk assessments, PPE standards, and supervised quality sign-offs.
            </p>
            <Link
              href="/quality-and-safety"
              className="mt-4 inline-flex items-center gap-1.5 text-xs font-semibold uppercase tracking-widest text-rds-gold-bronze hover:underline"
            >
              Quality &amp; Safety Standards <ArrowRight className="size-3.5" />
            </Link>
          </div>
          <div className="border border-rds-silver/30 bg-white p-6 text-rds-carbon">
            <h2 className="font-heading text-xl font-semibold">Related Core Pillars</h2>
            <ul className="mt-4 space-y-2.5 text-sm">
              {relatedPillars.map((rp) => (
                <li key={rp.slug}>
                  <Link
                    href={`/core-pillars/${rp.slug}`}
                    className="inline-flex items-center gap-2 hover:text-rds-gold-bronze"
                  >
                    <span className="font-heading text-xs font-semibold text-rds-gold-bronze">
                      {rp.pillarNumber}
                    </span>
                    <span>{rp.name}</span>
                  </Link>
                </li>
              ))}
            </ul>
          </div>
        </section>
      </div>
    </div>
  );
}
