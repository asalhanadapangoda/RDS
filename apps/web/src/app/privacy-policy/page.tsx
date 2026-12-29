import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "Privacy Policy",
  description: "How RDS Building Constructors (Pvt) Ltd collects, uses, and protects inquiry data.",
};

export default function PrivacyPolicyPage() {
  return (
    <div className="container-rds max-w-3xl space-y-6 py-16">
      <h1 className="display-section">Privacy Policy</h1>
      <p className="text-sm leading-relaxed text-rds-graphite">
        RDS Building Constructors (Pvt) Ltd (&ldquo;RDS Group&rdquo;) respects your privacy. Personal
        information submitted through our Request a Proposal or Contact forms (name, company,
        email, phone number, and project requirements) is used solely to respond to your inquiry,
        prepare engineering estimates, and coordinate project consultations.
      </p>
      <p className="text-sm leading-relaxed text-rds-graphite">
        We never sell or publicly disclose customer inquiry information. To request access to or
        deletion of your submitted inquiry records, contact{" "}
        <a href="mailto:rdsconstructionpvt@gmail.com" className="underline">
          rdsconstructionpvt@gmail.com
        </a>
        .
      </p>
    </div>
  );
}
