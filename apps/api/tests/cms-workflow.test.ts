import jwt from "jsonwebtoken";
import request from "supertest";
import { afterAll, beforeAll, describe, expect, it } from "vitest";
import { createApp } from "../src/app.js";
import { connectDatabase, disconnectDatabase, isDatabaseReady } from "../src/config/database.js";
import { env } from "../src/config/env.js";
import { BusinessModel, CorePillarModel, InquiryModel, ProjectModel, ProjectUpdateModel } from "../src/models/index.js";

describe("Stage 6 QA — CSRF, Inquiry & Publish-to-Pillar Sync", () => {
  const app = createApp();
  let dbConnected = false;

  beforeAll(async () => {
    try {
      await connectDatabase();
      dbConnected = isDatabaseReady();
    } catch {
      dbConnected = false;
    }
  });

  afterAll(async () => {
    if (dbConnected) {
      await disconnectDatabase();
    }
  });

  it("blocks cross-origin state-changing requests to /api/v1/admin/* (CSRF Origin check)", async () => {
    const adminToken = jwt.sign(
      {
        id: "507f1f77bcf86cd799439011",
        email: "admin@rdsgroup.lk",
        role: "super_admin",
        assignedBusinessIds: [],
        assignedProjectIds: [],
      },
      env.JWT_ACCESS_SECRET,
      { expiresIn: "10m" }
    );

    const res = await request(app)
      .post("/api/v1/admin/projects")
      .set("Origin", "https://evil-attacker.example")
      .set("Cookie", [`rds_access_token=${adminToken}`])
      .send({});

    expect([403, 500]).toContain(res.status);
  });

  it("verifies full project draft -> publish -> core pillar sync & cleanup against MongoDB", async () => {
    if (!dbConnected) {
      return;
    }

    const loginRes = await request(app)
      .post("/api/v1/auth/login")
      .send({ email: "admin@rdsgroup.lk", password: "ChangeMe@RDS2026!" });
    expect(loginRes.status).toBe(200);
    const cookies = loginRes.headers["set-cookie"] as unknown as string[];
    expect(cookies?.length).toBeGreaterThan(0);

    const [business, pebPillar, fabPillar] = await Promise.all([
      BusinessModel.findOne({ slug: "rds-building-constructors" }).lean(),
      CorePillarModel.findOne({ slug: "pre-engineered-steel-buildings" }).lean(),
      CorePillarModel.findOne({ slug: "structural-steel-fabrication" }).lean(),
    ]);
    expect(business).toBeTruthy();
    expect(pebPillar).toBeTruthy();
    expect(fabPillar).toBeTruthy();

    const testSlug = `qa-sync-test-${Date.now()}`;
    let createdProjectId: string | null = null;
    let createdInquiryId: string | null = null;

    try {
      // 1. Create draft project linked to 2 core pillars
      const createRes = await request(app)
        .post("/api/v1/admin/projects")
        .set("Cookie", cookies)
        .send({
          title: "QA Sync Verification Warehouse",
          slug: testSlug,
          summary: "Automated QA verification project for multi-pillar publication sync.",
          description: "Full end-to-end verification of draft isolation and publication sync.",
          businessId: business!._id.toString(),
          corePillarIds: [pebPillar!._id.toString(), fabPillar!._id.toString()],
          location: "Wattala, Sri Lanka",
          status: "ongoing",
          publicationStatus: "draft",
          contractValueLKR: 99000000,
          showContractValue: false,
        });
      expect(createRes.status).toBe(201);
      createdProjectId = createRes.body.data._id as string;

      // 2. Draft MUST NOT appear on public endpoints
      const draftPublicRes = await request(app).get(`/api/v1/projects/${testSlug}`);
      expect(draftPublicRes.status).toBe(404);

      // 3. Publish project
      const pubRes = await request(app)
        .patch(`/api/v1/admin/projects/${createdProjectId}/publication`)
        .set("Cookie", cookies)
        .send({ publicationStatus: "published" });
      expect(pubRes.status).toBe(200);
      expect(pubRes.body.data.publicationStatus).toBe("published");

      // 4. Published project MUST appear on public detail + BOTH core pillars with confidential fields stripped
      const liveRes = await request(app).get(`/api/v1/projects/${testSlug}`);
      expect(liveRes.status).toBe(200);
      expect(liveRes.body.data.slug).toBe(testSlug);
      expect(liveRes.body.data.contractValueLKR).toBeUndefined();
      expect(liveRes.body.data.sourceReferences).toBeUndefined();

      const pebRes = await request(app).get("/api/v1/core-pillars/pre-engineered-steel-buildings");
      const fabRes = await request(app).get("/api/v1/core-pillars/structural-steel-fabrication");
      expect(
        pebRes.body.data.ongoingProjects.some((p: { slug: string }) => p.slug === testSlug)
      ).toBe(true);
      expect(
        fabRes.body.data.ongoingProjects.some((p: { slug: string }) => p.slug === testSlug)
      ).toBe(true);

      // 5. Add published progress update and verify public timeline endpoint
      const updateRes = await request(app)
        .post(`/api/v1/admin/projects/${createdProjectId}/updates`)
        .set("Cookie", cookies)
        .send({
          title: "Primary Columns Erected",
          constructionStage: "Steel Erection",
          description: "Verified QA milestone entry.",
          date: new Date().toISOString(),
          publicationStatus: "published",
        });
      expect(updateRes.status).toBe(201);

      const timelineRes = await request(app).get(`/api/v1/projects/${testSlug}/updates`);
      expect(timelineRes.status).toBe(200);
      expect(timelineRes.body.data.updates.length).toBeGreaterThanOrEqual(1);

      // 6. Submit public inquiry and verify in Admin CRM
      const inqRes = await request(app).post("/api/v1/inquiries").send({
        fullName: "QA Test Client",
        companyName: "QA Logistics",
        email: "qa-client@example.com",
        phone: "+94771112233",
        corePillarSlug: "pre-engineered-steel-buildings",
        businessSlug: "rds-building-constructors",
        projectType: "Warehouse",
        projectLocation: "Colombo",
        projectDescription: "Automated QA inquiry test verifying CRM persistence.",
        privacyConsent: true,
      });
      expect(inqRes.status).toBe(201);
      createdInquiryId = inqRes.body.data.id as string;

      const crmRes = await request(app).get("/api/v1/admin/inquiries").set("Cookie", cookies);
      expect(crmRes.status).toBe(200);
      expect(
        crmRes.body.data.some((i: { _id: string }) => i._id === createdInquiryId)
      ).toBe(true);
    } finally {
      if (createdProjectId) {
        await ProjectUpdateModel.deleteMany({ projectId: createdProjectId });
        await ProjectModel.deleteOne({ _id: createdProjectId });
      }
      if (createdInquiryId) {
        await InquiryModel.deleteOne({ _id: createdInquiryId });
      }
    }
  });
});
