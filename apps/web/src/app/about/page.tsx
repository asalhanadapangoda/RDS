import { ArrowRight } from "lucide-react";
import type { Metadata } from "next";
import Link from "next/link";
import { getPublicExperience } from "@/lib/public-data";

export const metadata: Metadata = {
  title: "About RDS Group",
  description:
    "RDS Building Constructors (Pvt) Ltd — corporate overview, leadership, vision, mission, and core engineering values in Sri Lanka.",
};

export default async function AboutPage() {
  const experience = await getPublicExperience();

  return (
    <div>
      <section className="bg-rds-carbon py-20 text-white">
        <div className="container-rds">
          <p className="text-xs font-semibold uppercase tracking-[0.28em] text-rds-gold">
            Corporate Overview
          </p>
          <h1 className="display-hero mt-3 max-w-4xl">Building the Future with Steel</h1>
          <p className="mt-4 max-w-2xl text-base text-rds-silver">
            RDS Building Constructors (Pvt) Ltd (Reg. PV 00213594) delivers structural steel,
            pre-engineered buildings, civil construction, roofing, heavy solutions, and Avelora
            Interior Solutions across Sri Lanka.
          </p>
          <div className="mt-8 flex flex-wrap gap-3 text-xs uppercase tracking-widest">
            <Link href="/about/our-story" className="border border-rds-silver/30 px-4 py-2 hover:border-rds-gold hover:text-rds-gold">Our Story</Link>
            <Link href="/about/leadership" className="border border-rds-silver/30 px-4 py-2 hover:border-rds-gold hover:text-rds-gold">Leadership</Link>
            <Link href="/about/vision-and-mission" className="border border-rds-silver/30 px-4 py-2 hover:border-rds-gold hover:text-rds-gold">Vision &amp; Mission</Link>
            <Link href="/about/core-values" className="border border-rds-silver/30 px-4 py-2 hover:border-rds-gold hover:text-rds-gold">Core Values</Link>
          </div>
        </div>
      </section>

      <section className="bg-rds-platinum py-16">
        <div className="container-rds grid gap-8 md:grid-cols-2">
          <div className="border border-rds-silver/30 bg-white p-8">
            <h2 className="font-heading text-2xl font-semibold">Who We Are</h2>
            <p className="mt-3 text-sm leading-relaxed text-rds-graphite">
              RDS provides customised structural steel, pre-engineered building, civil construction,
              roofing and cladding solutions in Sri Lanka. From concept and design through
              fabrication, erection and handover, we focus on quality, cost efficiency and
              dependable project execution.
            </p>
          </div>
          <div className="border border-rds-silver/30 bg-white p-8">
            <h2 className="font-heading text-2xl font-semibold">Corporate Credentials</h2>
            <dl className="mt-4 space-y-2 text-sm text-rds-graphite">
              <div><strong className="text-rds-carbon">Registered Name:</strong> RDS Building Constructors (Pvt) Ltd</div>
              <div><strong className="text-rds-carbon">Company Reg:</strong> PV 00213594</div>
              <div><strong className="text-rds-carbon">Tax Registration:</strong> 103097215-7000</div>
              <div><strong className="text-rds-carbon">Banking Partners:</strong> Hatton National Bank, Sampath Bank</div>
              <div><strong className="text-rds-carbon">Registered Office:</strong> No. 494/1/D, 10th Mile Post Road, Werahera, Boralesgamuwa</div>
            </dl>
          </div>
        </div>

        <div className="container-rds mt-12">
          <h2 className="font-heading text-2xl font-semibold">Core Values</h2>
          <div className="mt-6 grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
            {experience.coreValues.map((v) => (
              <div key={v.slug} className="border-t-2 border-rds-gold bg-white p-6">
                <h3 className="font-heading text-lg font-semibold">{v.title}</h3>
                <p className="mt-2 text-sm text-rds-graphite">{v.description}</p>
              </div>
            ))}
          </div>
          <div className="mt-10">
            <Link
              href="/request-a-proposal"
              className="inline-flex h-12 items-center gap-2 bg-rds-gold px-7 text-xs font-semibold uppercase tracking-widest text-rds-carbon hover:bg-rds-gold-bright"
            >
              Start a Project with RDS <ArrowRight className="size-4" />
            </Link>
          </div>
        </div>
      </section>
    </div>
  );
}
