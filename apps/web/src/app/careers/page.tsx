import type { Metadata } from "next";
import Link from "next/link";

export const metadata: Metadata = {
  title: "Careers at RDS Group",
  description: "Join Sri Lanka's structural steel engineering, fabrication, rigging, civil construction, and interior design teams.",
};

export default function CareersPage() {
  return (
    <div>
      <section className="bg-rds-carbon py-20 text-white">
        <div className="container-rds">
          <p className="text-xs font-semibold uppercase tracking-[0.28em] text-rds-gold">Careers</p>
          <h1 className="display-hero mt-3">Build Your Career with RDS Group</h1>
        </div>
      </section>
      <section className="container-rds max-w-3xl space-y-6 py-16">
        <p className="text-base leading-relaxed text-rds-graphite">
          We welcome structural engineers, quantity surveyors, CAD/shop-drawing specialists,
          certified welders, site safety officers, crane operators, and interior architects.
        </p>
        <p className="text-sm text-rds-graphite">
          Send your CV directly to{" "}
          <a href="mailto:rdsconstructionpvt@gmail.com" className="font-semibold text-rds-carbon underline">
            rdsconstructionpvt@gmail.com
          </a>{" "}
          or reach out via our <Link href="/contact" className="underline">Contact page</Link>.
        </p>
      </section>
    </div>
  );
}
