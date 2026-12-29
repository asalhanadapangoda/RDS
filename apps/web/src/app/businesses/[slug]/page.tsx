import { ArrowRight } from "lucide-react";
import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { FALLBACK_DIVISIONS, getPublicBusinessBySlug } from "@/lib/public-data";
import { cn } from "@/lib/utils";

export function generateStaticParams() {
  return FALLBACK_DIVISIONS.map((b) => ({ slug: b.slug }));
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ slug: string }>;
}): Promise<Metadata> {
  const { slug } = await params;
  const division = await getPublicBusinessBySlug(slug);
  if (!division) return { title: "Division Not Found" };

  return {
    title: `${division.name} | RDS Group`,
    description: division.description,
    alternates: { canonical: `/businesses/${division.slug}` },
  };
}

export default async function BusinessDivisionPage({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  const division = await getPublicBusinessBySlug(slug);
  if (!division) notFound();

  const isAvelora = division.slug === "avelora";

  return (
    <div className={isAvelora ? "theme-avelora bg-avelora-ivory text-avelora-walnut" : ""}>
      <section
        className={cn(
          "py-24",
          isAvelora ? "bg-avelora-walnut text-avelora-ivory" : "bg-rds-carbon text-white"
        )}
      >
        <div className="container-rds">
          <p className="text-xs font-semibold uppercase tracking-[0.28em] text-rds-gold">
            Member of RDS Group of Companies
          </p>
          <h1
            className={cn(
              "mt-3 font-semibold",
              isAvelora ? "font-editorial text-5xl md:text-6xl" : "display-hero"
            )}
          >
            {division.name}
          </h1>
          {division.tagline && (
            <p className="mt-3 text-lg font-medium opacity-90">{division.tagline}</p>
          )}
          <p className="mt-5 max-w-2xl text-sm leading-relaxed opacity-85 md:text-base">
            {division.description}
          </p>
          <div className="mt-8 flex flex-wrap gap-4">
            <Link
              href={`/request-a-proposal?business=${division.slug}`}
              className="inline-flex h-12 items-center gap-2 bg-rds-gold px-7 text-xs font-semibold uppercase tracking-widest text-rds-carbon hover:bg-rds-gold-bright"
            >
              Request a Proposal <ArrowRight className="size-4" aria-hidden="true" />
            </Link>
            {isAvelora && (
              <Link
                href="/core-pillars/interior-design"
                className="inline-flex h-12 items-center border border-avelora-ivory/40 px-7 text-xs font-semibold uppercase tracking-widest text-avelora-ivory hover:border-rds-gold"
              >
                Explore Interior Design Pillar
              </Link>
            )}
          </div>
        </div>
      </section>

      <div className="container-rds space-y-14 py-16">
        {isAvelora && (
          <section className="grid gap-6 md:grid-cols-3">
            {[
              { title: "Project Analysis", items: ["Design Concept", "Design Development", "3D Visuals", "Design Implementation", "Schedule Design Work"] },
              { title: "Interior Design", items: ["Home & Duplex Design", "Office & Showroom Design", "Hotel, Resort & Restaurant Design", "Hospital & Auditorium Design"] },
              { title: "Custom Furniture", items: ["Custom Sofas, Beds & Chairs", "Custom Kitchens & Cabinets", "Custom Tables, Doors & Receptions", "Custom Workstations"] },
            ].map((col) => (
              <div key={col.title} className="border border-avelora-champagne/40 bg-white/80 p-6">
                <h2 className="font-editorial text-2xl font-semibold">{col.title}</h2>
                <ul className="mt-4 space-y-2 text-sm">
                  {col.items.map((item) => (
                    <li key={item}>· {item}</li>
                  ))}
                </ul>
              </div>
            ))}
          </section>
        )}

        {division.contactInformation && (
          <section className="border border-rds-silver/30 bg-white p-8 text-rds-carbon">
            <h2 className="font-heading text-xl font-semibold">Direct Division Contact</h2>
            <div className="mt-4 grid gap-4 text-sm sm:grid-cols-3">
              {division.contactInformation.address && (
                <div>
                  <p className="text-xs font-semibold uppercase text-rds-gold-bronze">Address</p>
                  <p className="mt-1">{division.contactInformation.address}</p>
                </div>
              )}
              {division.contactInformation.phones?.length ? (
                <div>
                  <p className="text-xs font-semibold uppercase text-rds-gold-bronze">Phone</p>
                  <p className="mt-1">{division.contactInformation.phones.join(" / ")}</p>
                </div>
              ) : null}
              {division.contactInformation.email && (
                <div>
                  <p className="text-xs font-semibold uppercase text-rds-gold-bronze">Email</p>
                  <p className="mt-1">{division.contactInformation.email}</p>
                </div>
              )}
            </div>
          </section>
        )}
      </div>
    </div>
  );
}
