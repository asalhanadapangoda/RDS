import Link from "next/link";
import { FALLBACK_DIVISIONS, FALLBACK_PILLARS } from "@/lib/public-data";

export function SiteFooter() {
  return (
    <footer className="border-t border-rds-silver/15 bg-rds-carbon text-rds-silver">
      <div className="container-rds py-16">
        <div className="grid gap-12 md:grid-cols-2 lg:grid-cols-12">
          {/* Group Identity */}
          <div className="lg:col-span-4">
            <p className="font-heading text-lg font-semibold uppercase tracking-[0.2em] text-white">
              RDS Group <span className="text-rds-gold">of Companies</span>
            </p>
            <p className="mt-3 text-sm leading-relaxed text-rds-silver">
              RDS Building Constructors (Pvt) Ltd — Sri Lanka&apos;s integrated engineering,
              pre-engineered steel building, roofing, heavy solutions, and Avelora Interior
              Solutions group.
            </p>
            <div className="mt-6 space-y-1.5 text-xs">
              <p>
                <strong className="text-white">Registered Office:</strong> No. 494/1/D, 10th Mile
                Post Road, Werahera, Boralesgamuwa, Sri Lanka
              </p>
              <p>
                <strong className="text-white">Fabrication Workshop:</strong> No. 245, Moragahahena
                Gonapola Road, Thalagala (14,000 sq.ft)
              </p>
              <p>
                <strong className="text-white">Phone:</strong>{" "}
                <a href="tel:+94772177729" className="hover:text-rds-gold">
                  +94 77 217 7729
                </a>{" "}
                ·{" "}
                <a href="mailto:rdsconstructionpvt@gmail.com" className="hover:text-rds-gold">
                  rdsconstructionpvt@gmail.com
                </a>
              </p>
              <p className="text-rds-silver/70">Reg. PV 00213594 · Tax 103097215-7000</p>
            </div>
          </div>

          {/* Seven Core Pillars */}
          <div className="lg:col-span-3">
            <h2 className="font-heading text-xs font-semibold uppercase tracking-[0.22em] text-rds-gold">
              Core Pillars
            </h2>
            <ul className="mt-4 space-y-2 text-xs">
              {FALLBACK_PILLARS.map((pillar) => (
                <li key={pillar.slug}>
                  <Link
                    href={`/core-pillars/${pillar.slug}`}
                    className="transition-colors hover:text-white"
                  >
                    {pillar.pillarNumber} · {pillar.name}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Four Business Divisions */}
          <div className="lg:col-span-2">
            <h2 className="font-heading text-xs font-semibold uppercase tracking-[0.22em] text-rds-gold">
              Our Businesses
            </h2>
            <ul className="mt-4 space-y-2 text-xs">
              {FALLBACK_DIVISIONS.map((div) => (
                <li key={div.slug}>
                  <Link
                    href={`/businesses/${div.slug}`}
                    className="transition-colors hover:text-white"
                  >
                    {div.name}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Quick Links */}
          <div className="lg:col-span-3">
            <h2 className="font-heading text-xs font-semibold uppercase tracking-[0.22em] text-rds-gold">
              Corporate &amp; Resources
            </h2>
            <ul className="mt-4 grid grid-cols-2 gap-2 text-xs">
              <li><Link href="/about" className="hover:text-white">About Us</Link></li>
              <li><Link href="/projects" className="hover:text-white">Projects</Link></li>
              <li><Link href="/experience" className="hover:text-white">Experience</Link></li>
              <li><Link href="/industries" className="hover:text-white">Industries</Link></li>
              <li><Link href="/facilities" className="hover:text-white">Facilities</Link></li>
              <li><Link href="/quality-and-safety" className="hover:text-white">Quality &amp; Safety</Link></li>
              <li><Link href="/downloads" className="hover:text-white">Company Profile</Link></li>
              <li><Link href="/careers" className="hover:text-white">Careers</Link></li>
              <li><Link href="/insights" className="hover:text-white">Insights</Link></li>
              <li><Link href="/request-a-proposal" className="text-rds-gold hover:underline">Request Proposal</Link></li>
            </ul>
          </div>
        </div>

        <div className="mt-12 flex flex-col justify-between gap-4 border-t border-rds-silver/15 pt-6 text-xs text-rds-silver/70 sm:flex-row">
          <p>© {new Date().getFullYear()} RDS Building Constructors (Pvt) Ltd. All rights reserved.</p>
          <div className="flex gap-6">
            <Link href="/privacy-policy" className="hover:text-white">Privacy Policy</Link>
            <Link href="/terms-and-conditions" className="hover:text-white">Terms &amp; Conditions</Link>
          </div>
        </div>
      </div>
    </footer>
  );
}
