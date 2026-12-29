import type { Metadata } from "next";
import { ProjectExplorer } from "@/features/projects/ProjectExplorer";
import { getPublicPillars, getPublicProjects } from "@/lib/public-data";

export const metadata: Metadata = {
  title: "Ongoing Projects",
  description: "Active steel construction and commercial building projects currently underway across Sri Lanka.",
};

export default async function OngoingProjectsPage() {
  const [projects, pillars] = await Promise.all([
    getPublicProjects("?limit=50"),
    getPublicPillars(),
  ]);

  return (
    <div>
      <section className="bg-rds-carbon py-20 text-white">
        <div className="container-rds">
          <p className="text-xs font-semibold uppercase tracking-[0.28em] text-rds-gold">
            Engineering in Progress
          </p>
          <h1 className="display-hero mt-3">Ongoing Projects</h1>
        </div>
      </section>
      <section className="bg-rds-platinum py-16">
        <div className="container-rds">
          <ProjectExplorer projects={projects} pillars={pillars} initialStatus="ongoing" />
        </div>
      </section>
    </div>
  );
}
