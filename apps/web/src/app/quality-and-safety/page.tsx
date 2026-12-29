import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "Quality Assurance & Safety",
  description: "Material verification, welding inspections, site risk assessments, PPE, and engineered lifting plans at RDS Group.",
};

export default function QualityAndSafetyPage() {
  return (
    <div>
      <section className="bg-rds-carbon py-20 text-white">
        <div className="container-rds">
          <p className="text-xs font-semibold uppercase tracking-[0.28em] text-rds-gold">
            Engineering Governance
          </p>
          <h1 className="display-hero mt-3">Quality Assurance &amp; Safety</h1>
        </div>
      </section>
      <section className="container-rds grid gap-8 py-16 md:grid-cols-2">
        <div className="border border-rds-silver/30 bg-white p-8">
          <h2 className="font-heading text-2xl font-semibold">Quality Assurance</h2>
          <p className="mt-4 text-sm leading-relaxed text-rds-graphite">
            Material verification, dimensional checks, welding inspections, surface preparation and
            coating checks, and final structural inspections as specified by project consultants.
          </p>
        </div>
        <div className="border border-rds-silver/30 bg-white p-8">
          <h2 className="font-heading text-2xl font-semibold">Safety Management</h2>
          <p className="mt-4 text-sm leading-relaxed text-rds-graphite">
            Mandatory site risk assessments, full PPE enforcement, fall protection for work at
            height, engineered crane lifting plans, safe work procedures, and qualified site
            supervision.
          </p>
        </div>
      </section>
    </div>
  );
}
