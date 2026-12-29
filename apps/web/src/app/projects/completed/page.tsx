import type { Metadata } from "next";
import { ProjectExplorer } from "@/features/projects/ProjectExplorer";
import { getPublicPillars, getPublicProjects } from "@/lib/public-data";

export const metadata: Metadata = {
  title: "Completed Projects",
  description: "Verified completed warehouses, factories, showrooms, and steel buildings delivered by RDS Group.",
};

export default async function CompletedProjectsPage() {
  const [projects, pillars] = await Promise.all([
    getPublicProjects("?limit=50"),
    getPublicPillars(),
  ]);

  return (
    <div>
      <section className="bg-rds-carbon py-20 text-white">
        <div className="container-rds">
          <p className="text-xs font-semibold uppercase tracking-[0.28em] text-rds-gold">
            Delivered Excellence
          </p>
          <h1 className="display-hero mt-3">Completed Projects</h1>
        </div>
      </section>
      <section className="bg-rds-platinum py-16">
        <div className="container-rds">
          <ProjectExplorer projects={projects} pillars={pillars} initialStatus="completed" />
        </div>
      </section>
    </div>
  );
}
