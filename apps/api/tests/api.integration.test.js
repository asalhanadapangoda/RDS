import { MongoMemoryServer } from 'mongodb-memory-server';
import request from 'supertest';
import { afterAll, beforeAll, describe, expect, it } from 'vitest';
import createApp from '../src/app.js';
import { connectDatabase, disconnectDatabase } from '../src/config/database.js';
import env from '../src/config/env.js';
import { seedDatabase } from '../src/scripts/seed.js';

let mongoServer;
let app;
let seeded;

function extractCookieValue(setCookieHeaders = [], name) {
  for (const raw of setCookieHeaders) {
    if (raw.startsWith(`${name}=`)) {
      return raw.split(';')[0].split('=').slice(1).join('=');
    }
  }
  return '';
}

beforeAll(async () => {
  mongoServer = await MongoMemoryServer.create();
  await connectDatabase(mongoServer.getUri());
  seeded = await seedDatabase({ silent: true });
  app = createApp();
}, 60000);

afterAll(async () => {
  await disconnectDatabase();
  if (mongoServer) {
    await mongoServer.stop();
  }
});

describe('Phase 04 — RDS Group API & OWASP Security Suite', () => {
  it('returns healthy and ready status when connected to MongoDB', async () => {
    const health = await request(app).get('/health');
    expect(health.status).toBe(200);
    expect(health.body.status).toBe('ok');

    const ready = await request(app).get('/ready');
    expect(ready.status).toBe(200);
    expect(ready.body.database).toBe('connected');
  });

  it('serves verified seeded companies, services, facilities, stages, and zero fake testimonials', async () => {
    const [companies, pillars, facilities, stages, testimonials, settings] = await Promise.all([
      request(app).get('/api/v1/companies'),
      request(app).get('/api/v1/services?pillarsOnly=true'),
      request(app).get('/api/v1/facilities'),
      request(app).get('/api/v1/facilities/stages'),
      request(app).get('/api/v1/testimonials'),
      request(app).get('/api/v1/settings'),
    ]);

    expect(companies.status).toBe(200);
    expect(companies.body.data).toHaveLength(4);
    expect(companies.body.data.map((c) => c.slug)).toContain('avelora');

    expect(pillars.status).toBe(200);
    expect(pillars.body.data).toHaveLength(6);

    expect(facilities.status).toBe(200);
    expect(facilities.body.data[0].areaSqFt).toBe(14000);

    expect(stages.status).toBe(200);
    expect(stages.body.data).toHaveLength(8);

    expect(testimonials.status).toBe(200);
    expect(testimonials.body.data).toHaveLength(0);

    expect(settings.status).toBe(200);
    expect(settings.body.data.aeoFaqs.length).toBeGreaterThanOrEqual(5);
  });

  it('filters projects accurately and hides unapproved contract values publicly', async () => {
    const res = await request(app).get('/api/v1/projects?category=warehousing&page=1&limit=5');
    expect(res.status).toBe(200);
    expect(res.body.data.length).toBeGreaterThanOrEqual(3);
    expect(res.body.meta.page).toBe(1);
    for (const proj of res.body.data) {
      expect(proj.contractValueLKR).toBeUndefined();
    }

    const detail = await request(app).get('/api/v1/projects/rg-brothers-warehouse-hunupitiya');
    expect(detail.status).toBe(200);
    expect(detail.body.data.project.buildingAreaSqFt).toBe(35000);
    expect(detail.body.data.project.contractValueLKR).toBeUndefined();
    expect(Array.isArray(detail.body.data.relatedProjects)).toBe(true);
  });

  it('accepts valid enquiries with verified PDF magic bytes and rejects spoofed binaries', async () => {
    // Reject spoofed PDF (EXE/text bytes claiming application/pdf)
    const spoofed = await request(app)
      .post('/api/v1/enquiries')
      .field('fullName', 'Security Test')
      .field('email', 'security@example.com')
      .field('phone', '+94771234567')
      .field('country', 'Sri Lanka')
      .field('businessUnitSlug', 'rds-building-constructors')
      .field('serviceCategory', 'Pre-Engineered Steel Buildings')
      .field('projectLocation', 'Colombo')
      .field('projectDescription', 'Testing magic byte inspection on uploaded drawing files.')
      .attach('attachments', Buffer.from('MZ_FAKE_EXECUTABLE'), {
        filename: 'malicious.pdf',
        contentType: 'application/pdf',
      });
    expect(spoofed.status).toBe(400);
    expect(spoofed.body.error.code).toBe('INVALID_FILE_SIGNATURE');

    // Accept genuine PDF signature (%PDF-1.4)
    const valid = await request(app)
      .post('/api/v1/enquiries')
      .field('fullName', 'Nimal Perera')
      .field('companyName', 'Lanka Logistics Ltd')
      .field('email', 'nimal@lankalogistics.lk')
      .field('phone', '+94771234567')
      .field('country', 'Sri Lanka')
      .field('businessUnitSlug', 'rds-building-constructors')
      .field('serviceCategory', 'Pre-Engineered Steel Buildings')
      .field('projectLocation', 'Kelaniya')
      .field('projectDescription', 'Looking for a 25,000 sq.ft warehouse structure with mezzanine.')
      .attach('attachments', Buffer.from('%PDF-1.4\n%Valid drawing stub'), {
        filename: 'site-plan.pdf',
        contentType: 'application/pdf',
      });
    expect(valid.status).toBe(201);
    expect(valid.body.data.referenceCode).toMatch(/^RDS-\d{4}-[A-F0-9]{6}$/);
    expect(valid.body.data.attachmentsCount).toBe(1);
  });

  it('enforces HttpOnly JWT cookies, CSRF protection, refresh rotation, RBAC, and audit logs', async () => {
    // 1. Login as Super Admin
    const loginRes = await request(app).post('/api/v1/auth/login').send({
      email: env.SEED_ADMIN_EMAIL,
      password: env.SEED_ADMIN_PASSWORD,
    });
    expect(loginRes.status).toBe(200);
    const cookies = loginRes.headers['set-cookie'] || [];
    const csrfToken = extractCookieValue(cookies, env.CSRF_COOKIE_NAME);
    expect(csrfToken).toBeTruthy();
    expect(cookies.some((c) => c.includes('rds_access_token=') && c.includes('HttpOnly'))).toBe(
      true
    );

    // 2. Mutation without CSRF header must fail with 403
    const noCsrf = await request(app)
      .post('/api/v1/projects')
      .set('Cookie', cookies)
      .send({
        title: 'Blocked Without CSRF',
        companyId: seeded.companies['rds-building-constructors']._id.toString(),
        categoryIds: [seeded.categories.industrial._id.toString()],
        location: 'Colombo',
        overview: 'Should be rejected because x-csrf-token header is omitted.',
      });
    expect(noCsrf.status).toBe(403);
    expect(noCsrf.body.error.code).toBe('CSRF_INVALID');

    // 3. Valid Project Create with CSRF header succeeds
    const createdProj = await request(app)
      .post('/api/v1/projects')
      .set('Cookie', cookies)
      .set('X-CSRF-Token', csrfToken)
      .send({
        title: 'Test Industrial Hangar',
        companyId: seeded.companies['rds-building-constructors']._id.toString(),
        categoryIds: [seeded.categories.industrial._id.toString()],
        location: 'Katunayake',
        overview: 'Verification project created by automated integration test suite.',
        status: 'draft',
      });
    expect(createdProj.status).toBe(201);
    expect(createdProj.body.data.slug).toBe('test-industrial-hangar');

    // 4. Refresh token rotation works and reusing old refresh token revokes family
    const rotated = await request(app).post('/api/v1/auth/refresh').set('Cookie', cookies);
    expect(rotated.status).toBe(200);

    const reusedOld = await request(app).post('/api/v1/auth/refresh').set('Cookie', cookies);
    expect(reusedOld.status).toBe(401);
    expect(reusedOld.body.error.code).toBe('TOKEN_REUSE');

    // 5. Re-login Super Admin, create enquiry_manager, verify RBAC boundaries
    const superLogin = await request(app).post('/api/v1/auth/login').send({
      email: env.SEED_ADMIN_EMAIL,
      password: env.SEED_ADMIN_PASSWORD,
    });
    const superCookies = superLogin.headers['set-cookie'];
    const superCsrf = extractCookieValue(superCookies, env.CSRF_COOKIE_NAME);

    const createMgr = await request(app)
      .post('/api/v1/admin/users')
      .set('Cookie', superCookies)
      .set('X-CSRF-Token', superCsrf)
      .send({
        name: 'Sales Coordinator',
        email: 'enquiries@rdsgroup.lk',
        password: 'SalesPassword#2026',
        role: 'enquiry_manager',
      });
    expect(createMgr.status).toBe(201);

    const mgrLogin = await request(app).post('/api/v1/auth/login').send({
      email: 'enquiries@rdsgroup.lk',
      password: 'SalesPassword#2026',
    });
    const mgrCookies = mgrLogin.headers['set-cookie'];
    const mgrCsrf = extractCookieValue(mgrCookies, env.CSRF_COOKIE_NAME);

    // Enquiry manager CAN read enquiries
    const enqList = await request(app).get('/api/v1/enquiries').set('Cookie', mgrCookies);
    expect(enqList.status).toBe(200);
    expect(enqList.body.data.length).toBeGreaterThanOrEqual(1);

    // Enquiry manager CANNOT create projects or list admin users
    const forbiddenProj = await request(app)
      .post('/api/v1/projects')
      .set('Cookie', mgrCookies)
      .set('X-CSRF-Token', mgrCsrf)
      .send({ title: 'Unauthorized' });
    expect(forbiddenProj.status).toBe(403);

    const forbiddenUsers = await request(app).get('/api/v1/admin/users').set('Cookie', mgrCookies);
    expect(forbiddenUsers.status).toBe(403);

    // 6. Audit logs captured actions
    const logs = await request(app).get('/api/v1/audit-logs').set('Cookie', superCookies);
    expect(logs.status).toBe(200);
    expect(logs.body.data.some((l) => l.action === 'project.create')).toBe(true);
    expect(logs.body.data.some((l) => l.action === 'auth.refresh.reuse_detected')).toBe(true);
  });
});
