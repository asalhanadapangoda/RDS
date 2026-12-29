import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "Our Story",
  description: "The engineering foundation and growth of RDS Building Constructors (Pvt) Ltd and RDS Group of Companies.",
};

export default function OurStoryPage() {
  return (
    <div>
      <section className="bg-rds-carbon py-20 text-white">
        <div className="container-rds">
          <p className="text-xs font-semibold uppercase tracking-[0.28em] text-rds-gold">About Us</p>
          <h1 className="display-hero mt-3">Our Story</h1>
        </div>
      </section>
      <section className="container-rds max-w-4xl space-y-6 py-16 text-base leading-relaxed text-rds-graphite">
        <p>
          RDS Building Constructors (Pvt) Ltd was established to deliver dependable, precision-engineered
          steel building and civil construction solutions across Sri Lanka.
        </p>
        <p>
          Operating from our registered headquarters in Werahera, Boralesgamuwa and our 14,000 sq.ft
          structural steel fabrication workshop in Thalagala, RDS Group has expanded into four
          specialized divisions: RDS Building Constructors, RDS Roofing, RDS Heavy Solutions, and
          Avelora Interior Solutions.
        </p>
      </section>
    </div>
  );
}
