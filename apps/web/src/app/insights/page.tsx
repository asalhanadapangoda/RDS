import type { Metadata } from "next";
import Link from "next/link";

export const metadata: Metadata = {
  title: "Insights & Engineering Briefings",
  description: "Technical insights, project milestones, and steel construction guidance from RDS Group Sri Lanka.",
};

const INITIAL_INSIGHTS = [
  {
    slug: "pre-engineered-steel-buildings-sri-lanka-logistics",
    category: "Steel Engineering",
    title: "Why Pre-Engineered Steel Buildings Accelerate Logistics & Warehouse Delivery",
    excerpt: "How clear-span structural framing and off-site workshop fabrication shorten warehouse build schedules while maintaining strict quality controls.",
  },
  {
    slug: "avelora-interior-solutions-residential-commercial",
    category: "Interior Architecture",
    title: "Integrating Structural Construction with Turnkey Interior Design via Avelora",
    excerpt: "Coordinating architecture, 3D visualization, and bespoke furniture under one group eliminates handover delays.",
  },
];

export default function InsightsPage() {
  return (
    <div>
      <section className="bg-rds-carbon py-20 text-white">
        <div className="container-rds">
          <p className="text-xs font-semibold uppercase tracking-[0.28em] text-rds-gold">
            News &amp; Insights
          </p>
          <h1 className="display-hero mt-3">Engineering Briefings</h1>
        </div>
      </section>
      <section className="container-rds grid gap-6 py-16 md:grid-cols-2">
        {INITIAL_INSIGHTS.map((post) => (
          <Link
            key={post.slug}
            href={`/insights/${post.slug}`}
            className="border border-rds-silver/30 bg-white p-8 hover:border-rds-gold"
          >
            <p className="text-xs font-semibold uppercase tracking-widest text-rds-gold-bronze">
              {post.category}
            </p>
            <h2 className="mt-3 font-heading text-2xl font-semibold text-rds-carbon">{post.title}</h2>
            <p className="mt-3 text-sm leading-relaxed text-rds-graphite">{post.excerpt}</p>
          </Link>
        ))}
      </section>
    </div>
  );
}
