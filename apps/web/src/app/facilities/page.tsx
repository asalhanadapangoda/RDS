import type { Metadata } from "next";
import { getPublicExperience } from "@/lib/public-data";

export const metadata: Metadata = {
  title: "Facilities & Machinery",
  description: "RDS Group's 14,000 sq.ft steel fabrication workshop in Thalagala and heavy lifting, transport, and erection equipment.",
};

export default async function FacilitiesPage() {
  const experience = await getPublicExperience();

  return (
    <div>
      <section className="bg-rds-carbon py-20 text-white">
        <div className="container-rds">
          <p className="text-xs font-semibold uppercase tracking-[0.28em] text-rds-gold">
            Manufacturing &amp; Fleet
          </p>
          <h1 className="display-hero mt-3">Facilities &amp; Machinery</h1>
        </div>
      </section>
      <section className="container-rds space-y-12 py-16">
        {experience.facilities.map((fac) => (
          <div key={fac.slug} className="border border-rds-silver/30 bg-white p-8">
            <h2 className="font-heading text-2xl font-semibold text-rds-carbon">{fac.name}</h2>
            <p className="mt-2 text-sm text-rds-graphite">
              {fac.address} {fac.areaSqFt ? `· ${fac.areaSqFt.toLocaleString()} sq.ft` : ""}
            </p>
            <p className="mt-4 text-sm leading-relaxed text-rds-graphite">{fac.description}</p>
            <div className="mt-6 flex flex-wrap gap-2">
              {fac.processes.map((proc) => (
                <span key={proc} className="bg-rds-platinum px-3 py-1.5 text-xs font-semibold uppercase tracking-wider">
                  {proc}
                </span>
              ))}
            </div>
          </div>
        ))}

        <div>
          <h2 className="font-heading text-2xl font-semibold text-rds-carbon">
            Workshop Equipment &amp; Site Resources
          </h2>
          <div className="mt-6 grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
            {experience.equipment.map((eq) => (
              <div key={eq._id} className="border border-rds-silver/30 bg-white p-5">
                <p className="text-xs font-semibold uppercase tracking-widest text-rds-gold-bronze">
                  {eq.category.replace("_", " ")}
                </p>
                <p className="mt-2 font-heading text-base font-semibold">{eq.name}</p>
              </div>
            ))}
          </div>
        </div>
      </section>
    </div>
  );
}
