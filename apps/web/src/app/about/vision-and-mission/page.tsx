import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "Vision & Mission",
  description: "The vision and mission driving RDS Building Constructors (Pvt) Ltd in Sri Lanka.",
};

export default function VisionMissionPage() {
  return (
    <div>
      <section className="bg-rds-carbon py-20 text-white">
        <div className="container-rds">
          <p className="text-xs font-semibold uppercase tracking-[0.28em] text-rds-gold">Our Purpose</p>
          <h1 className="display-hero mt-3">Vision &amp; Mission</h1>
        </div>
      </section>
      <section className="container-rds grid gap-8 py-16 md:grid-cols-2">
        <div className="border-t-2 border-rds-gold bg-white p-8">
          <h2 className="font-heading text-2xl font-semibold">Our Vision</h2>
          <p className="mt-4 text-base leading-relaxed text-rds-graphite">
            To become a trusted leader in innovative steel building and engineering solutions in Sri Lanka.
          </p>
        </div>
        <div className="border-t-2 border-rds-carbon bg-white p-8">
          <h2 className="font-heading text-2xl font-semibold">Our Mission</h2>
          <p className="mt-4 text-base leading-relaxed text-rds-graphite">
            To deliver high-quality, cost-effective construction solutions through professional
            engineering, efficient fabrication and responsible project management.
          </p>
        </div>
      </section>
    </div>
  );
}
