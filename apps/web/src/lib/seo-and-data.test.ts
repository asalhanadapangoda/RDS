import { describe, expect, it } from "vitest";
import robots from "@/app/robots";
import { FALLBACK_DIVISIONS, FALLBACK_PILLARS, FALLBACK_PROJECTS } from "./public-data";

describe("Stage 6 QA — SEO, Domain Integrity & Public Confidentiality", () => {
  it("robots.txt blocks /admin and /api and exposes sitemap.xml", () => {
    const config = robots();
    const rule = Array.isArray(config.rules) ? config.rules[0] : config.rules;
    expect(rule?.disallow).toEqual(expect.arrayContaining(["/admin", "/api/"]));
    expect(config.sitemap).toContain("/sitemap.xml");
  });

  it("defines all 7 unique core business pillars (01–07)", () => {
    expect(FALLBACK_PILLARS).toHaveLength(7);
    const numbers = FALLBACK_PILLARS.map((p) => p.pillarNumber);
    expect(numbers).toEqual(["01", "02", "03", "04", "05", "06", "07"]);
    const uniqueSlugs = new Set(FALLBACK_PILLARS.map((p) => p.slug));
    expect(uniqueSlugs.size).toBe(7);
  });

  it("defines all 4 business divisions including Avelora Interior Solutions", () => {
    expect(FALLBACK_DIVISIONS).toHaveLength(4);
    expect(FALLBACK_DIVISIONS.some((d) => d.slug === "avelora" && d.name === "Avelora Interior Solutions")).toBe(true);
  });

  it("never exposes unapproved contractValueLKR in public fallback projects", () => {
    for (const project of FALLBACK_PROJECTS) {
      expect(project.contractValueLKR).toBeUndefined();
    }
  });
});
