import type { Metadata } from "next";
import Link from "next/link";

export const metadata: Metadata = {
  title: "Downloads & Corporate Profile",
  description: "Request or download official RDS Building Constructors (Pvt) Ltd corporate profile and technical credentials.",
};

export default function DownloadsPage() {
  return (
    <div>
      <section className="bg-rds-carbon py-20 text-white">
        <div className="container-rds">
          <p className="text-xs font-semibold uppercase tracking-[0.28em] text-rds-gold">Resources</p>
          <h1 className="display-hero mt-3">Corporate Downloads</h1>
        </div>
      </section>
      <section className="container-rds grid gap-6 py-16 md:grid-cols-2">
        <div className="border border-rds-silver/30 bg-white p-8">
          <h2 className="font-heading text-xl font-semibold">RDS Group Corporate Profile</h2>
          <p className="mt-2 text-sm text-rds-graphite">
            Complete overview of RDS Building Constructors (Pvt) Ltd, Thalagala fabrication workshop,
            8-step delivery process, and verified portfolio.
          </p>
          <Link
            href="/request-a-proposal"
            className="mt-5 inline-flex h-10 items-center bg-rds-gold px-5 text-xs font-semibold uppercase tracking-widest text-rds-carbon"
          >
            Request Latest Profile PDF
          </Link>
        </div>
        <div className="border border-avelora-champagne/50 bg-avelora-ivory p-8 text-avelora-walnut">
          <h2 className="font-editorial text-2xl font-semibold">Avelora Interior Solutions Brochure</h2>
          <p className="mt-2 text-sm opacity-85">
            Residential &amp; commercial interior design capabilities, custom furniture, and five
            signature design styles.
          </p>
          <Link
            href="/request-a-proposal?business=avelora"
            className="mt-5 inline-flex h-10 items-center bg-avelora-walnut px-5 text-xs font-semibold uppercase tracking-widest text-avelora-ivory"
          >
            Request Interior Brochure
          </Link>
        </div>
      </section>
    </div>
  );
}
