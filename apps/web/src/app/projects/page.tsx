import type { Metadata } from "next";
import { ProjectExplorer } from "@/features/projects/ProjectExplorer";
import { getPublicPillars, getPublicProjects } from "@/lib/public-data";

export const metadata: Metadata = {
  title: "Projects Portfolio",
  description:
    "Explore RDS Group's completed and ongoing industrial warehouses, commercial steel buildings, hospitality structures, and infrastructure projects across Sri Lanka.",
};

export default async function ProjectsPage() {
  const [projects, pillars] = await Promise.all([
    getPublicProjects("?limit=50"),
    getPublicPillars(),
  ]);

  return (
    <div>
      <section className="bg-rds-carbon py-20 text-white">
        <div className="container-rds">
          <p className="text-xs font-semibold uppercase tracking-[0.28em] text-rds-gold">
            Proven Track Record
          </p>
          <h1 className="display-hero mt-3">Project Portfolio</h1>
          <p className="mt-4 max-w-2xl text-base text-rds-silver">
            Filter verified completed and ongoing steel construction, warehousing, hospitality, and
            commercial projects across Sri Lanka.
          </p>
        </div>
      </section>

      <section className="bg-rds-platinum py-16">
        <div className="container-rds">
          <ProjectExplorer projects={projects} pillars={pillars} />
        </div>
      </section>
    </div>
  );
}
