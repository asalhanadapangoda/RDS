import type { Metadata } from "next";
import type { ReactNode } from "react";

export const metadata: Metadata = {
  title: "Request a Proposal",
  description:
    "Submit your pre-engineered steel building, structural fabrication, roofing, heavy lifting, civil turnkey, or Avelora interior design inquiry to RDS Group Sri Lanka.",
  alternates: { canonical: "/request-a-proposal" },
};

export default function RequestProposalLayout({ children }: { children: ReactNode }) {
  return <>{children}</>;
}
