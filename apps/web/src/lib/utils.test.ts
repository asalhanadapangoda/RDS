import { createInquirySchema } from "@rds/validation";
import { describe, expect, it } from "vitest";
import { cn } from "./utils";

describe("web utilities and shared validation", () => {
  it("merges Tailwind classes safely with cn()", () => {
    const isHidden = false;
    expect(cn("px-4 py-2", "px-6", isHidden && "hidden")).toBe("py-2 px-6");
  });

  it("validates inquiry payloads using @rds/validation", () => {
    const valid = createInquirySchema.safeParse({
      fullName: "Nimal Perera",
      companyName: "Lanka Logistics Ltd",
      email: "nimal@example.com",
      phone: "+94771234567",
      corePillarSlug: "pre-engineered-steel-buildings",
      projectType: "Warehouse",
      projectLocation: "Wattala",
      projectDescription: "Need a 25,000 sq.ft pre-engineered steel warehouse.",
      privacyConsent: true,
    });
    expect(valid.success).toBe(true);
  });
});
