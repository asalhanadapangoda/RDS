import type { CmsBlockType } from "@rds/shared-types";
import Link from "next/link";

export interface CmsBlock {
  id: string;
  type: CmsBlockType;
  visible: boolean;
  order: number;
  variant?: string;
  data: Record<string, unknown>;
}

function asString(value: unknown, fallback = ""): string {
  return typeof value === "string" ? value : fallback;
}

function asArray<T = Record<string, unknown>>(value: unknown): T[] {
  return Array.isArray(value) ? (value as T[]) : [];
}

/**
 * Controlled CMS Block Registry (19 validated block types).
 * Never renders arbitrary raw HTML or executable scripts.
 */
export function BlockRenderer({ blocks }: { blocks: CmsBlock[] }) {
  const ordered = [...blocks]
    .filter((b) => b.visible)
    .sort((a, b) => a.order - b.order);

  return (
    <div className="space-y-12">
      {ordered.map((block) => {
        const d = block.data;

        switch (block.type) {
          case "hero":
            return (
              <section key={block.id} className="bg-rds-carbon px-6 py-20 text-white">
                <div className="container-rds">
                  {asString(d.eyebrow) && (
                    <p className="text-xs font-semibold uppercase tracking-[0.25em] text-rds-gold">
                      {asString(d.eyebrow)}
                    </p>
                  )}
                  <h1 className="display-hero mt-3 max-w-4xl">{asString(d.headline, "RDS Group")}</h1>
                  {asString(d.subtitle) && (
                    <p className="mt-5 max-w-2xl text-base text-rds-silver">{asString(d.subtitle)}</p>
                  )}
                </div>
              </section>
            );

          case "rich_text":
            return (
              <section key={block.id} className="container-rds py-6">
                {asString(d.heading) && (
                  <h2 className="display-section text-rds-carbon">{asString(d.heading)}</h2>
                )}
                <p className="mt-4 max-w-3xl whitespace-pre-line text-base leading-relaxed text-rds-graphite">
                  {asString(d.body)}
                </p>
              </section>
            );

          case "image_and_text":
            return (
              <section key={block.id} className="container-rds grid gap-8 py-6 md:grid-cols-2 md:items-center">
                <div>
                  <h2 className="font-heading text-2xl font-semibold text-rds-carbon">
                    {asString(d.heading)}
                  </h2>
                  <p className="mt-3 text-sm leading-relaxed text-rds-graphite">{asString(d.body)}</p>
                </div>
                {asString(d.imageUrl) && (
                  <img
                    src={asString(d.imageUrl)}
                    alt={asString(d.imageAlt, asString(d.heading))}
                    className="aspect-[16/10] w-full object-cover"
                    loading="lazy"
                  />
                )}
              </section>
            );

          case "video":
            return (
              <section key={block.id} className="container-rds py-6">
                {asString(d.title) && (
                  <h2 className="mb-4 font-heading text-2xl font-semibold">{asString(d.title)}</h2>
                )}
                {asString(d.videoUrl) && (
                  <video
                    src={asString(d.videoUrl)}
                    controls
                    preload="metadata"
                    className="aspect-video w-full bg-rds-carbon"
                  />
                )}
              </section>
            );

          case "statistics": {
            const items = asArray<{ label?: string; value?: string }>(d.items);
            return (
              <section key={block.id} className="bg-rds-graphite py-12 text-white">
                <div className="container-rds grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
                  {items.map((item, i) => (
                    <div key={i} className="border-l border-rds-gold/50 pl-4">
                      <p className="font-heading text-3xl font-semibold text-rds-gold">
                        {asString(item.value)}
                      </p>
                      <p className="mt-1 text-sm text-rds-silver">{asString(item.label)}</p>
                    </div>
                  ))}
                </div>
              </section>
            );
          }

          case "faq": {
            const items = asArray<{ question?: string; answer?: string }>(d.items);
            return (
              <section key={block.id} className="container-rds py-6">
                <h2 className="font-heading text-2xl font-semibold">
                  {asString(d.heading, "Frequently Asked Questions")}
                </h2>
                <div className="mt-6 divide-y divide-rds-silver/30 border-y border-rds-silver/30">
                  {items.map((item, i) => (
                    <details key={i} className="py-4">
                      <summary className="cursor-pointer font-heading text-base font-medium text-rds-carbon">
                        {asString(item.question)}
                      </summary>
                      <p className="mt-2 text-sm text-rds-graphite">{asString(item.answer)}</p>
                    </details>
                  ))}
                </div>
              </section>
            );
          }

          case "call_to_action":
            return (
              <section key={block.id} className="bg-rds-carbon py-16 text-white">
                <div className="container-rds flex flex-col justify-between gap-6 md:flex-row md:items-center">
                  <div>
                    <h2 className="font-heading text-3xl font-semibold">
                      {asString(d.headline, "Let's Build Something Exceptional.")}
                    </h2>
                    {asString(d.description) && (
                      <p className="mt-2 text-sm text-rds-silver">{asString(d.description)}</p>
                    )}
                  </div>
                  <Link
                    href={asString(d.ctaHref, "/request-a-proposal")}
                    className="inline-flex h-12 items-center bg-rds-gold px-7 text-xs font-semibold uppercase tracking-widest text-rds-carbon hover:bg-rds-gold-bright"
                  >
                    {asString(d.ctaLabel, "Request a Proposal")}
                  </Link>
                </div>
              </section>
            );

          case "timeline": {
            const steps = asArray<{ title?: string; description?: string; date?: string }>(d.steps);
            return (
              <section key={block.id} className="container-rds py-6">
                <h2 className="font-heading text-2xl font-semibold">{asString(d.heading, "Timeline")}</h2>
                <ol className="mt-6 space-y-4 border-l border-rds-gold/50 pl-6">
                  {steps.map((step, i) => (
                    <li key={i}>
                      <p className="text-xs font-semibold uppercase tracking-widest text-rds-gold-bronze">
                        {asString(step.date, `Stage 0${i + 1}`)}
                      </p>
                      <h3 className="font-heading text-lg font-medium">{asString(step.title)}</h3>
                      <p className="text-sm text-rds-graphite">{asString(step.description)}</p>
                    </li>
                  ))}
                </ol>
              </section>
            );
          }

          case "technical_specifications": {
            const specs = asArray<{ key?: string; value?: string }>(d.specs);
            return (
              <section key={block.id} className="container-rds py-6">
                <h2 className="font-heading text-2xl font-semibold">
                  {asString(d.heading, "Technical Specifications")}
                </h2>
                <dl className="mt-4 grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
                  {specs.map((spec, i) => (
                    <div key={i} className="border border-rds-silver/30 bg-white p-4">
                      <dt className="text-xs uppercase tracking-wider text-rds-graphite/70">
                        {asString(spec.key)}
                      </dt>
                      <dd className="mt-1 font-heading text-base font-semibold text-rds-carbon">
                        {asString(spec.value)}
                      </dd>
                    </div>
                  ))}
                </dl>
              </section>
            );
          }

          case "core_pillar_grid":
          case "business_division_grid":
          case "project_showcase":
          case "project_carousel":
          case "image_gallery":
          case "equipment_showcase":
          case "client_logos":
          case "testimonials":
          case "contact_form":
          case "download_section":
            return (
              <section key={block.id} className="container-rds border border-rds-silver/30 bg-white p-6">
                <p className="text-xs font-semibold uppercase tracking-widest text-rds-gold-bronze">
                  {block.type.replace(/_/g, " ")}
                </p>
                <h2 className="mt-1 font-heading text-xl font-semibold text-rds-carbon">
                  {asString(d.heading, block.type.replace(/_/g, " "))}
                </h2>
                {asString(d.description) && (
                  <p className="mt-2 text-sm text-rds-graphite">{asString(d.description)}</p>
                )}
              </section>
            );

          default:
            return null;
        }
      })}
    </div>
  );
}
