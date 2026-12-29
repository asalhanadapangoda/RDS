import { ArrowRight, Calendar, MapPin } from "lucide-react";
import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { notFound } from "next/navigation";
import { BreadcrumbJsonLd } from "@/components/seo/BreadcrumbJsonLd";
import {
  FALLBACK_PROJECTS,
  getPublicProjectBySlug,
  getPublicProjectUpdates,
} from "@/lib/public-data";

export function generateStaticParams() {
  return FALLBACK_PROJECTS.map((p) => ({ slug: p.slug }));
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ slug: string }>;
}): Promise<Metadata> {
  const { slug } = await params;
  const project = await getPublicProjectBySlug(slug);
  if (!project) return { title: "Project Not Found" };

  return {
    title: project.title,
    description: project.summary,
    alternates: { canonical: `/projects/${project.slug}` },
  };
}

export default async function ProjectDetailPage({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  const [project, updates] = await Promise.all([
    getPublicProjectBySlug(slug),
    getPublicProjectUpdates(slug),
  ]);
  if (!project) notFound();

  return (
    <div>
      <BreadcrumbJsonLd
        items={[
          { name: "Home", path: "/" },
          { name: "Projects", path: "/projects" },
          { name: project.title, path: `/projects/${project.slug}` },
        ]}
      />
      <section className="bg-rds-carbon py-20 text-white">
        <div className="container-rds">
          <nav aria-label="Breadcrumb" className="text-xs text-rds-silver">
            <Link href="/" className="hover:underline">Home</Link> /{" "}
            <Link href="/projects" className="hover:underline">Projects</Link> /{" "}
            <span>{project.title}</span>
          </nav>
          <span className="mt-6 inline-block bg-rds-gold px-3 py-1 text-[11px] font-semibold uppercase tracking-widest text-rds-carbon">
            {project.status}
          </span>
          <h1 className="display-section mt-4 max-w-4xl text-white">{project.title}</h1>
          <p className="mt-3 inline-flex items-center gap-2 text-sm text-rds-silver">
            <MapPin className="size-4 text-rds-gold" aria-hidden="true" />
            {project.location}
          </p>
        </div>
      </section>

      <div className="container-rds grid gap-12 py-16 lg:grid-cols-12">
        <div className="space-y-8 lg:col-span-8">
          {project.coverImageId?.secureUrl && (
            <div className="relative aspect-[16/10] w-full overflow-hidden border border-rds-silver/30 bg-rds-carbon">
              <Image
                src={project.coverImageId.secureUrl}
                alt={project.coverImageId.alt || project.title}
                fill
                priority
                sizes="(max-width: 1024px) 100vw, 66vw"
                className="object-cover"
              />
            </div>
          )}

          <section className="border border-rds-silver/30 bg-white p-8">
            <h2 className="font-heading text-2xl font-semibold text-rds-carbon">Project Overview</h2>
            <p className="mt-4 text-base leading-relaxed text-rds-graphite">{project.summary}</p>
            <p className="mt-4 text-sm leading-relaxed text-rds-graphite">{project.description}</p>
          </section>

          {project.galleryIds && project.galleryIds.length > 0 && (
            <section className="border border-rds-silver/30 bg-white p-8">
              <h2 className="font-heading text-xl font-semibold text-rds-carbon">
                Project Photography
              </h2>
              <div className="mt-5 grid gap-4 sm:grid-cols-2">
                {project.galleryIds.map((img, i) => (
                  <div
                    key={img._id ?? i}
                    className="relative aspect-[4/3] overflow-hidden border border-rds-silver/25 bg-rds-platinum"
                  >
                    <Image
                      src={img.secureUrl}
                      alt={img.alt || `${project.title} photo ${i + 1}`}
                      fill
                      sizes="(max-width: 640px) 100vw, 50vw"
                      className="object-cover"
                    />
                  </div>
                ))}
              </div>
            </section>
          )}

          {updates.length > 0 && (
            <section className="border border-rds-silver/30 bg-white p-8">
              <h2 className="font-heading text-xl font-semibold text-rds-carbon">
                Construction Progress Timeline
              </h2>
              <ol className="mt-6 space-y-5 border-l-2 border-rds-gold pl-5">
                {updates.map((u) => (
                  <li key={u._id}>
                    <p className="text-xs font-semibold uppercase tracking-widest text-rds-gold-bronze">
                      {new Date(u.date).toLocaleDateString("en-LK", {
                        year: "numeric",
                        month: "short",
                        day: "numeric",
                      })}{" "}
                      · {u.constructionStage}
                    </p>
                    <h3 className="mt-1 font-heading text-base font-semibold text-rds-carbon">
                      {u.title}
                    </h3>
                    <p className="mt-1 text-sm text-rds-graphite">{u.description}</p>
                  </li>
                ))}
              </ol>
            </section>
          )}

          {project.corePillarIds && project.corePillarIds.length > 0 && (
            <section className="border border-rds-silver/30 bg-white p-8">
              <h2 className="font-heading text-xl font-semibold text-rds-carbon">
                Associated Core Pillars
              </h2>
              <div className="mt-4 flex flex-wrap gap-3">
                {project.corePillarIds.map((pillar) => (
                  <Link
                    key={pillar.slug}
                    href={`/core-pillars/${pillar.slug}`}
                    className="border border-rds-silver/40 bg-rds-platinum px-4 py-2 text-xs font-semibold uppercase tracking-wider text-rds-carbon hover:border-rds-gold hover:text-rds-gold-bronze"
                  >
                    {pillar.pillarNumber ? `${pillar.pillarNumber} · ` : ""}
                    {pillar.name}
                  </Link>
                ))}
              </div>
            </section>
          )}
        </div>

        <aside className="space-y-6 lg:col-span-4">
          <div className="border border-rds-silver/30 bg-white p-6">
            <h2 className="font-heading text-lg font-semibold text-rds-carbon">
              Verified Specifications
            </h2>
            <dl className="mt-4 divide-y divide-rds-silver/20 text-sm">
              {project.clientId?.approvedForPublicDisplay && (
                <div className="py-3">
                  <dt className="text-xs uppercase text-rds-graphite/70">Client</dt>
                  <dd className="mt-0.5 font-medium text-rds-carbon">{project.clientId.name}</dd>
                </div>
              )}
              {project.businessId && (
                <div className="py-3">
                  <dt className="text-xs uppercase text-rds-graphite/70">Business Division</dt>
                  <dd className="mt-0.5 font-medium text-rds-carbon">{project.businessId.name}</dd>
                </div>
              )}
              {project.areaSqFt && (
                <div className="py-3">
                  <dt className="text-xs uppercase text-rds-graphite/70">Building Area</dt>
                  <dd className="mt-0.5 font-medium text-rds-carbon">
                    {project.areaSqFt.toLocaleString()} sq.ft
                  </dd>
                </div>
              )}
              {project.durationMonths && (
                <div className="py-3">
                  <dt className="text-xs uppercase text-rds-graphite/70">Duration</dt>
                  <dd className="mt-0.5 font-medium text-rds-carbon">
                    {project.durationMonths} Months
                  </dd>
                </div>
              )}
              {project.consultant && (
                <div className="py-3">
                  <dt className="text-xs uppercase text-rds-graphite/70">Engineer / Consultant</dt>
                  <dd className="mt-0.5 font-medium text-rds-carbon">{project.consultant}</dd>
                </div>
              )}
              {project.expectedCompletionAt && (
                <div className="py-3">
                  <dt className="text-xs uppercase text-rds-graphite/70">Expected Completion</dt>
                  <dd className="mt-0.5 inline-flex items-center gap-1.5 font-medium text-rds-carbon">
                    <Calendar className="size-3.5 text-rds-gold-bronze" aria-hidden="true" />
                    {new Date(project.expectedCompletionAt).toLocaleDateString("en-LK", {
                      year: "numeric",
                      month: "short",
                      day: "numeric",
                    })}
                  </dd>
                </div>
              )}
            </dl>
          </div>

          <div className="bg-rds-carbon p-6 text-white">
            <h3 className="font-heading text-lg font-semibold">Planning a Similar Project?</h3>
            <p className="mt-2 text-xs text-rds-silver">
              Speak directly with our structural engineering and estimation team.
            </p>
            <Link
              href="/request-a-proposal"
              className="mt-5 inline-flex h-11 w-full items-center justify-center gap-2 bg-rds-gold text-xs font-semibold uppercase tracking-widest text-rds-carbon hover:bg-rds-gold-bright"
            >
              Request a Proposal <ArrowRight className="size-4" aria-hidden="true" />
            </Link>
          </div>
        </aside>
      </div>
    </div>
  );
}
