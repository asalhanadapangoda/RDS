import jwt from "jsonwebtoken";
import request from "supertest";
import { describe, expect, it } from "vitest";
import { createApp } from "../src/app.js";
import { env } from "../src/config/env.js";
import { hasPermission } from "../src/middleware/auth.js";
import { hashPassword, verifyPassword } from "../src/modules/auth/auth.service.js";

describe("Security, Argon2id Auth & RBAC enforcement", () => {
  const app = createApp();

  it("hashes and verifies passwords using Argon2id", async () => {
    const hash = await hashPassword("StrongPass@2026!");
    expect(hash).toContain("$argon2id$");
    expect(await verifyPassword(hash, "StrongPass@2026!")).toBe(true);
    expect(await verifyPassword(hash, "WrongPassword")).toBe(false);
  });

  it("enforces 6-role RBAC permission boundaries", () => {
    expect(hasPermission("super_admin", "anything:delete")).toBe(true);
    expect(hasPermission("group_admin", "projects:publish")).toBe(true);
    expect(hasPermission("content_editor", "projects:write")).toBe(true);
    expect(hasPermission("content_editor", "projects:publish")).toBe(false);
    expect(hasPermission("content_editor", "projects:delete")).toBe(false);
    expect(hasPermission("marketing_manager", "inquiries:read")).toBe(true);
    expect(hasPermission("marketing_manager", "projects:delete")).toBe(false);
  });

  it("rejects unauthenticated requests to /api/v1/admin/* with 401", async () => {
    const res = await request(app).get("/api/v1/admin/dashboard");
    expect(res.status).toBe(401);
    expect(res.body.success).toBe(false);
    expect(res.body.error.code).toBe("UNAUTHORIZED");
  });

  it("blocks content_editor from publishing projects (403 FORBIDDEN)", async () => {
    const editorToken = jwt.sign(
      {
        id: "507f1f77bcf86cd799439011",
        email: "editor@rdsgroup.lk",
        role: "content_editor",
        assignedBusinessIds: [],
        assignedProjectIds: [],
      },
      env.JWT_ACCESS_SECRET,
      { expiresIn: "10m" }
    );

    const res = await request(app)
      .patch("/api/v1/admin/projects/507f1f77bcf86cd799439012/publication")
      .set("Cookie", [`rds_access_token=${editorToken}`])
      .send({ publicationStatus: "published" });

    expect(res.status).toBe(403);
    expect(res.body.error.code).toBe("FORBIDDEN");
  });

  it("rejects invalid inquiry payloads with 400 VALIDATION_ERROR", async () => {
    const res = await request(app).post("/api/v1/inquiries").send({
      fullName: "A",
      email: "not-an-email",
      phone: "123",
      projectType: "",
      projectLocation: "",
      projectDescription: "short",
      privacyConsent: false,
    });

    expect(res.status).toBe(400);
    expect(res.body.success).toBe(false);
    expect(res.body.error.code).toBe("VALIDATION_ERROR");
  });

  it("validates slug parameters on public routes against injection", async () => {
    const res = await request(app).get("/api/v1/projects/$ne");
    expect(res.status).toBe(400);
    expect(res.body.error.code).toBe("VALIDATION_ERROR");
  });

  it("blocks non-super_admin roles from /api/v1/admin/users (403 FORBIDDEN)", async () => {
    const groupAdminToken = jwt.sign(
      {
        id: "507f1f77bcf86cd799439011",
        email: "groupadmin@rdsgroup.lk",
        role: "group_admin",
        assignedBusinessIds: [],
        assignedProjectIds: [],
      },
      env.JWT_ACCESS_SECRET,
      { expiresIn: "10m" }
    );

    const res = await request(app)
      .get("/api/v1/admin/users")
      .set("Cookie", [`rds_access_token=${groupAdminToken}`]);

    expect(res.status).toBe(403);
    expect(res.body.error.code).toBe("FORBIDDEN");
  });

  it("rejects arbitrary/unknown CMS block types on PUT /api/v1/admin/pages (400)", async () => {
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
      .put("/api/v1/admin/pages")
      .set("Cookie", [`rds_access_token=${adminToken}`])
      .send({
        title: "Injected",
        slug: "injected",
        contentBlocks: [{ id: "1", type: "raw_script", visible: true, order: 0, data: {} }],
      });

    expect(res.status).toBe(400);
    expect(res.body.error.code).toBe("VALIDATION_ERROR");
  });
});
