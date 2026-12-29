import type { Metadata } from "next";
import { getPublicExperience } from "@/lib/public-data";

export const metadata: Metadata = {
  title: "Leadership",
  description: "Executive leadership of RDS Group of Companies led by Managing Director Mr. Dimantha Chanu Ruwan.",
};

export default async function LeadershipPage() {
  const experience = await getPublicExperience();

  return (
    <div>
      <section className="bg-rds-carbon py-20 text-white">
        <div className="container-rds">
          <p className="text-xs font-semibold uppercase tracking-[0.28em] text-rds-gold">Leadership</p>
          <h1 className="display-hero mt-3">Managing Director&apos;s Message</h1>
        </div>
      </section>
      <section className="container-rds py-16">
        {experience.leadership.map((leader) => (
          <div key={leader._id} className="max-w-3xl border border-rds-silver/30 bg-white p-8">
            <p className="text-xs font-semibold uppercase tracking-widest text-rds-gold-bronze">
              {leader.title} · {leader.division ?? "RDS Group"}
            </p>
            <h2 className="mt-2 font-heading text-3xl font-semibold text-rds-carbon">
              {leader.fullName}
            </h2>
            {leader.message && (
              <blockquote className="mt-5 border-l-2 border-rds-gold pl-5 text-base leading-relaxed text-rds-graphite">
                &ldquo;{leader.message}&rdquo;
              </blockquote>
            )}
          </div>
        ))}
      </section>
    </div>
  );
}
