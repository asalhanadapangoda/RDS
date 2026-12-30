import { expect, test } from "@playwright/test";

test.describe("RDS Group Public Website & Admin Guard E2E", () => {
  test("homepage renders Engineered Elegance hero, single H1, skip link, and 7 pillars", async ({
    page,
  }) => {
    await page.goto("/");

    await expect(page.locator("h1")).toHaveCount(1);
    await expect(page.locator("h1")).toContainText("Engineering Strength.");
    await expect(page.locator('a[href="#main-content"]')).toBeAttached();
    await expect(page.getByText("Seven Core Business Pillars")).toBeVisible();
    await expect(page.getByText("Avelora Interior Solutions")).toBeVisible();
  });

  test("project explorer filters projects and syncs URL query parameters", async ({ page }) => {
    await page.goto("/projects");

    await page.getByLabel("Filter by project status").selectOption("ongoing");
    await expect(page).toHaveURL(/status=ongoing/);
    await expect(page.getByText("Amagi Secret Boutique Villas")).toBeVisible();
  });

  test("core pillar page renders bespoke interactive experience and proposal link", async ({
    page,
  }) => {
    await page.goto("/core-pillars/pre-engineered-steel-buildings");

    await expect(page.locator("h1")).toContainText("Pre-Engineered Steel Buildings");
    await expect(page.getByText("Pre-Engineered Steel Building Components")).toBeVisible();

    await page.getByRole("link", { name: /Request a Proposal/i }).first().click();
    await expect(page).toHaveURL(/\/request-a-proposal\?pillar=pre-engineered-steel-buildings/);
  });

  test("admin route redirects unauthenticated visitors to /admin/login with noindex", async ({
    page,
  }) => {
    await page.goto("/admin");
    await expect(page).toHaveURL(/\/admin\/login/);
    await expect(page.locator('meta[name="robots"]')).toHaveAttribute("content", /noindex/);
  });

  test("mobile layout has zero horizontal overflow", async ({ page }) => {
    await page.setViewportSize({ width: 375, height: 812 });
    await page.goto("/");
    const overflow = await page.evaluate(
      () => document.documentElement.scrollWidth > document.documentElement.clientWidth
    );
    expect(overflow).toBe(false);
  });
});
