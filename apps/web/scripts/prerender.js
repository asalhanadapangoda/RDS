/**
 * Build-Time SSG Prerenderer + Sitemap.xml & Robots.txt Generator
 * Renders every public route, business unit, engineering pillar, project case study,
 * and insight article into crawlable static HTML with unique metadata & JSON-LD.
 */
import fs from 'node:fs/promises';
import path from 'node:path';
import { fileURLToPath, pathToFileURL } from 'node:url';
import { build as viteBuild } from 'vite';
import {
  FALLBACK_COMPANIES,
  FALLBACK_PILLARS,
  FALLBACK_PROJECTS,
} from '../src/lib/fallbackData.js';

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);
const WEB_ROOT = path.resolve(__dirname, '..');
const DIST_DIR = path.join(WEB_ROOT, 'dist');
const SSR_OUT_DIR = path.join(WEB_ROOT, '.ssr-tmp');

const SITE_URL = (process.env.VITE_SITE_URL || 'https://rdsgroup.lk').replace(/\/$/, '');

const STATIC_PUBLIC_ROUTES = [
  '/',
  '/about',
  '/about/our-story',
  '/about/leadership',
  '/about/vision-and-mission',
  '/services',
  '/projects',
  
  '/our-process',
  '/our-group',
  '/businesses/avelora',
  '/businesses/avelora/about',
  '/businesses/avelora/services',
  '/businesses/avelora/projects',
  '/businesses/avelora/furniture',
  '/contact',
  '/careers',
  '/privacy-policy',
  '/terms-and-conditions',
];

function escapeAttr(str = '') {
  return String(str)
    .replace(/&/g, '&amp;')
    .replace(/"/g, '&quot;')
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;');
}

function buildHeadTags(head) {
  const tags = [];
  if (head.canonical) {
    tags.push(`<link rel="canonical" href="${escapeAttr(head.canonical)}" />`);
  }
  tags.push(`<meta property="og:title" content="${escapeAttr(head.title)}" />`);
  tags.push(`<meta property="og:type" content="${escapeAttr(head.ogType || 'website')}" />`);
  if (head.canonical) {
    tags.push(`<meta property="og:url" content="${escapeAttr(head.canonical)}" />`);
  }
  if (head.description) {
    tags.push(`<meta property="og:description" content="${escapeAttr(head.description)}" />`);
    tags.push(`<meta name="twitter:description" content="${escapeAttr(head.description)}" />`);
  }
  tags.push(
    `<meta name="twitter:card" content="${head.ogImage ? 'summary_large_image' : 'summary'}" />`
  );
  tags.push(`<meta name="twitter:title" content="${escapeAttr(head.title)}" />`);
  if (head.ogImage) {
    tags.push(`<meta property="og:image" content="${escapeAttr(head.ogImage)}" />`);
    tags.push(`<meta name="twitter:image" content="${escapeAttr(head.ogImage)}" />`);
  }
  tags.push(
    `<meta name="robots" content="${head.noIndex ? 'noindex, nofollow' : 'index, follow'}" />`
  );
  for (const schema of head.schemas || []) {
    tags.push(
      `<script type="application/ld+json" data-rds-jsonld="true">${JSON.stringify(schema)}</script>`
    );
  }
  return tags.join('\n    ');
}

async function discoverRoutes() {
  const routeSet = new Set(STATIC_PUBLIC_ROUTES);

  // Add deterministic fallback dynamic routes
  for (const p of FALLBACK_PILLARS) {
    if (!p.customRoute) routeSet.add(`/services/${p.slug}`);
  }
  for (const proj of FALLBACK_PROJECTS) routeSet.add(`/projects/${proj.slug}`);
  for (const cmp of FALLBACK_COMPANIES) routeSet.add(`/businesses/${cmp.slug}`);

  // Optional: discover live published slugs if VITE_API_URL is reachable during build
  const apiUrl = process.env.VITE_API_URL;
  if (apiUrl && apiUrl.startsWith('http')) {
    try {
      const projResp = await fetch(`${apiUrl}/projects?limit=100`).then((r) =>
        r.ok ? r.json() : null
      );
      for (const p of projResp?.data || []) routeSet.add(`/projects/${p.slug}`);
    } catch {
      // Offline build uses verified fallback routes cleanly
    }
  }

  return Array.from(routeSet);
}

async function main() {
  // 1. Compile SSR entry bundle cleanly
  await viteBuild({
    root: WEB_ROOT,
    logLevel: 'error',
    build: {
      ssr: 'src/entry-server.jsx',
      outDir: SSR_OUT_DIR,
      emptyOutDir: true,
    },
  });

  const ssrEntryUrl = pathToFileURL(path.join(SSR_OUT_DIR, 'entry-server.js')).href;
  const { renderRoute } = await import(ssrEntryUrl);

  const template = await fs.readFile(path.join(DIST_DIR, 'index.html'), 'utf8');
  const routes = await discoverRoutes();

  for (const route of routes) {
    const { html, head } = renderRoute(route);
    let pageHtml = template
      .replace(/<title>.*?<\/title>/s, `<title>${escapeAttr(head.title)}</title>`)
      .replace(
        /<meta\s+name="description"\s+content="[^"]*"\s*\/>/s,
        `<meta name="description" content="${escapeAttr(head.description)}" />`
      )
      .replace('<!--head-tags-->', buildHeadTags(head))
      .replace('<!--app-html-->', html);

    if (route === '/') {
      await fs.writeFile(path.join(DIST_DIR, 'index.html'), pageHtml, 'utf8');
    } else {
      const outDir = path.join(DIST_DIR, route.replace(/^\//, ''));
      await fs.mkdir(outDir, { recursive: true });
      await fs.writeFile(path.join(outDir, 'index.html'), pageHtml, 'utf8');
    }
  }

  // 2. Emit XML Sitemap
  const today = new Date().toISOString().slice(0, 10);
  const sitemapXml = `<?xml version="1.0" encoding="UTF-8"?>
<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">
${routes
  .map((route) => {
    const priority = route === '/' ? '1.0' : route.startsWith('/projects') ? '0.9' : '0.8';
    return `  <url>
    <loc>${SITE_URL}${route === '/' ? '' : route}</loc>
    <lastmod>${today}</lastmod>
    <changefreq>weekly</changefreq>
    <priority>${priority}</priority>
  </url>`;
  })
  .join('\n')}
</urlset>
`;
  await fs.writeFile(path.join(DIST_DIR, 'sitemap.xml'), sitemapXml, 'utf8');

  // 3. Emit robots.txt (explicitly blocks /admin and /api)
  const robotsTxt = `User-agent: *
Allow: /
Disallow: /admin
Disallow: /admin/
Disallow: /api/

Sitemap: ${SITE_URL}/sitemap.xml
`;
  await fs.writeFile(path.join(DIST_DIR, 'robots.txt'), robotsTxt, 'utf8');

  // Cleanup temporary SSR build folder
  await fs.rm(SSR_OUT_DIR, { recursive: true, force: true });

  console.info(`Prerendered ${routes.length} public routes + sitemap.xml + robots.txt`);
}

main().catch((err) => {
  console.error('Prerender failed:', err);
  process.exit(1);
});
