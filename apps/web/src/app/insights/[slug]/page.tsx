import type { Metadata } from "next";
import Link from "next/link";

export const metadata: Metadata = {
  title: "Insight Article",
};

export default async function InsightDetailPage({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  const heading = slug.replace(/-/g, " ").replace(/\b\w/g, (c) => c.toUpperCase());

  return (
    <div>
      <section className="bg-rds-carbon py-20 text-white">
        <div className="container-rds">
          <Link href="/insights" className="text-xs uppercase tracking-widest text-rds-gold hover:underline">
            ← Back to Insights
          </Link>
          <h1 className="display-section mt-4 max-w-4xl">{heading}</h1>
        </div>
      </section>
      <article className="container-rds max-w-3xl space-y-5 py-16 text-base leading-relaxed text-rds-graphite">
        <p>
          Published articles are managed dynamically through the RDS Group CMS. Contact our
          engineering desk for technical documentation, shop drawing coordination, or project
          consultations.
        </p>
      </article>
    </div>
  );
}
