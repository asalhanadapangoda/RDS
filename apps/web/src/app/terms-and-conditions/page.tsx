import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "Terms & Conditions",
  description: "Terms of use for the RDS Group of Companies official website.",
};

export default function TermsPage() {
  return (
    <div className="container-rds max-w-3xl space-y-6 py-16">
      <h1 className="display-section">Terms &amp; Conditions</h1>
      <p className="text-sm leading-relaxed text-rds-graphite">
        All engineering descriptions, project photography, and corporate information published on
        this website are provided for informational purposes by RDS Building Constructors (Pvt) Ltd.
        Formal project scopes, engineering specifications, schedules, and commercial terms are
        governed exclusively by executed written contracts.
      </p>
    </div>
  );
}
