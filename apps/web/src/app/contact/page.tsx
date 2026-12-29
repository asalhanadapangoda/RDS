import type { Metadata } from "next";
import Link from "next/link";

export const metadata: Metadata = {
  title: "Contact RDS Group",
  description:
    "Contact RDS Building Constructors (Pvt) Ltd in Werahera, Boralesgamuwa, our Thalagala fabrication workshop, or Avelora Interior Solutions.",
};

export default function ContactPage() {
  return (
    <div>
      <section className="bg-rds-carbon py-20 text-white">
        <div className="container-rds">
          <p className="text-xs font-semibold uppercase tracking-[0.28em] text-rds-gold">
            Direct Contact
          </p>
          <h1 className="display-hero mt-3">Contact Our Team</h1>
        </div>
      </section>

      <section className="container-rds grid gap-6 py-16 md:grid-cols-3">
        <div className="border border-rds-silver/30 bg-white p-7">
          <p className="text-xs font-semibold uppercase tracking-widest text-rds-gold-bronze">
            Registered Headquarters
          </p>
          <h2 className="mt-2 font-heading text-xl font-semibold">RDS Building Constructors</h2>
          <p className="mt-3 text-sm text-rds-graphite">
            No. 494/1/D, 10th Mile Post Road, Werahera, Boralesgamuwa, Sri Lanka
          </p>
          <p className="mt-3 text-sm">
            <a href="tel:+94772177729" className="font-semibold hover:text-rds-gold-bronze">
              +94 77 217 7729
            </a>
          </p>
          <p className="text-sm">
            <a href="mailto:rdsconstructionpvt@gmail.com" className="hover:text-rds-gold-bronze">
              rdsconstructionpvt@gmail.com
            </a>
          </p>
        </div>

        <div className="border border-rds-silver/30 bg-white p-7">
          <p className="text-xs font-semibold uppercase tracking-widest text-rds-gold-bronze">
            Steel Fabrication Facility
          </p>
          <h2 className="mt-2 font-heading text-xl font-semibold">Thalagala Workshop</h2>
          <p className="mt-3 text-sm text-rds-graphite">
            No. 245, Moragahahena Gonapola Road, Thalagala, Sri Lanka
          </p>
          <p className="mt-3 text-xs uppercase tracking-wider text-rds-graphite">
            14,000 sq.ft Fabrication &amp; Surface Treatment Area
          </p>
        </div>

        <div className="border border-avelora-champagne/50 bg-avelora-ivory p-7 text-avelora-walnut">
          <p className="text-xs font-semibold uppercase tracking-widest text-avelora-champagne">
            Interior Design Division
          </p>
          <h2 className="mt-2 font-editorial text-2xl font-semibold">Avelora Interior Solutions</h2>
          <p className="mt-3 text-sm opacity-85">
            10th Mile Post Road, Werahera, Boralesgamuwa, Sri Lanka
          </p>
          <p className="mt-3 text-sm font-semibold">+94 71 984 3413 / +94 77 217 7729</p>
          <p className="text-sm">rdsyashodha@gmail.com</p>
        </div>
      </section>

      <section className="container-rds pb-20">
        <div className="bg-rds-carbon p-8 text-white flex flex-col justify-between gap-4 md:flex-row md:items-center">
          <div>
            <h2 className="font-heading text-2xl font-semibold">Need a Detailed Engineering Proposal?</h2>
            <p className="mt-1 text-sm text-rds-silver">
              Submit your project scope, location, and timeline directly to our estimation engineers.
            </p>
          </div>
          <Link
            href="/request-a-proposal"
            className="inline-flex h-12 items-center bg-rds-gold px-7 text-xs font-semibold uppercase tracking-widest text-rds-carbon hover:bg-rds-gold-bright"
          >
            Request a Proposal
          </Link>
        </div>
      </section>
    </div>
  );
}
