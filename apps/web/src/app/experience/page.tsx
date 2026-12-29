import type { Metadata } from "next";
import { getPublicExperience } from "@/lib/public-data";

export const metadata: Metadata = {
  title: "Experience & Verified Credentials",
  description: "Verified project experience, reported contract value statement (02 Oct 2026), and key client relationships.",
};

export default async function ExperiencePage() {
  const experience = await getPublicExperience();

  return (
    <div>
      <section className="bg-rds-carbon py-20 text-white">
        <div className="container-rds">
          <p className="text-xs font-semibold uppercase tracking-[0.28em] text-rds-gold">
            Verified Track Record
          </p>
          <h1 className="display-hero mt-3">Experience &amp; Contract Portfolio</h1>
          <p className="mt-4 max-w-2xl text-sm text-rds-silver">
            Based on the RDS Building Constructors (Pvt) Ltd Project Experience &amp; Contract Value
            Statement (Reporting Date: 02 October 2026).
          </p>
        </div>
      </section>

      <section className="container-rds space-y-12 py-16">
        <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
          {experience.stats.map((stat) => (
            <div key={stat.key} className="border border-rds-silver/30 bg-white p-6">
              <p className="font-heading text-3xl font-semibold text-rds-gold-bronze">{stat.value}</p>
              <p className="mt-2 font-heading text-base font-medium text-rds-carbon">{stat.label}</p>
              <p className="mt-1 text-xs text-rds-graphite">{stat.reportingPeriod}</p>
            </div>
          ))}
        </div>

        <div>
          <h2 className="font-heading text-2xl font-semibold text-rds-carbon">Clients &amp; Sectors</h2>
          <div className="mt-6 grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
            {experience.clients.map((c) => (
              <div key={c.slug} className="border border-rds-silver/30 bg-white p-5">
                <p className="font-heading text-base font-semibold">{c.name}</p>
                {c.sector && <p className="mt-1 text-xs text-rds-graphite">{c.sector}</p>}
              </div>
            ))}
          </div>
        </div>
      </section>
    </div>
  );
}
