import type { Metadata } from "next";
import { getPublicExperience } from "@/lib/public-data";

export const metadata: Metadata = {
  title: "Core Values",
  description: "Quality excellence, integrity, safety, innovation, timely delivery, and customer satisfaction at RDS Group.",
};

export default async function CoreValuesPage() {
  const experience = await getPublicExperience();

  return (
    <div>
      <section className="bg-rds-carbon py-20 text-white">
        <div className="container-rds">
          <p className="text-xs font-semibold uppercase tracking-[0.28em] text-rds-gold">Culture</p>
          <h1 className="display-hero mt-3">Core Company Values</h1>
        </div>
      </section>
      <section className="container-rds grid gap-6 py-16 sm:grid-cols-2 lg:grid-cols-3">
        {experience.coreValues.map((val, i) => (
          <div key={val.slug} className="border border-rds-silver/30 bg-white p-7">
            <p className="font-heading text-xs font-semibold text-rds-gold-bronze">0{i + 1}</p>
            <h2 className="mt-2 font-heading text-xl font-semibold text-rds-carbon">{val.title}</h2>
            <p className="mt-3 text-sm leading-relaxed text-rds-graphite">{val.description}</p>
          </div>
        ))}
      </section>
    </div>
  );
}
