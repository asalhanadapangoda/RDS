# Performance and Speed Engineering Standard

## MERN Stack | Frontend, API, Database, Infrastructure

**Purpose:** Build fast, responsive, reliable software and keep performance measurable throughout development.

## 1. Performance principles

- Measure before optimizing. Establish a baseline and define performance budgets.
- Optimize the complete user journey, not only isolated Lighthouse scores.
- Prefer simple, maintainable solutions over premature complexity.
- Test on realistic devices, network conditions, data volumes, and production-like infrastructure.
- Track performance continuously in CI and production.

## 2. Core Web Vitals and user experience

Use Google's current Core Web Vitals guidance and field data. Common good thresholds are:

- **LCP:** 2.5 seconds or less.
- **INP:** 200 milliseconds or less.
- **CLS:** 0.1 or less.

Targets should be evaluated at the 75th percentile of real-user page loads, segmented by mobile and desktop. Also monitor TTFB, FCP, navigation timing, JavaScript errors, and route-level performance.

## 3. React frontend performance

- Use production builds for performance measurements; development mode is not representative.
- Split code by route and feature using dynamic imports where appropriate.
- Lazy-load below-the-fold components and non-critical features.
- Avoid unnecessary re-renders; use component composition and state colocation first, then memoization when profiling proves it helps.
- Use stable keys and avoid expensive work during render.
- Virtualize long lists and tables.
- Debounce search inputs where appropriate; cancel stale requests.
- Avoid oversized state objects and unnecessary global state.
- Load only required libraries; inspect bundle composition and remove duplicate or unused dependencies.
- Use skeletons or progressive loading where they improve perceived speed without causing layout shifts.
- Reserve image/video dimensions to prevent CLS.
- Respect reduced-motion preferences and avoid expensive animations on low-end devices.

## 4. Images, fonts, and static assets

- Serve correctly sized responsive images with `srcset`/`sizes`.
- Prefer AVIF or WebP when supported, with suitable fallbacks.
- Compress images and avoid shipping huge originals to small screens.
- Lazy-load offscreen images; prioritize the actual LCP image.
- Set width and height or aspect ratio for media.
- Subset fonts, use WOFF2, limit font weights, and use `font-display: swap`.
- Preload only genuinely critical assets; avoid excessive preloads.
- Minify and compress text assets with Brotli or gzip.
- Use immutable caching for fingerprinted assets.

## 5. Node.js and Express API performance

- Keep handlers non-blocking; avoid synchronous filesystem, crypto, and CPU-heavy operations on the event loop.
- Profile event-loop delay, CPU, memory, and garbage collection.
- Add request timeouts, body-size limits, and pagination.
- Return only required fields; avoid over-fetching and excessively large JSON.
- Use compression where beneficial and supported by the deployment stack.
- Cache safe, frequently requested data with explicit TTL and invalidation rules.
- Use connection pooling and reuse database/client connections.
- Parallelize independent I/O safely; avoid unbounded `Promise.all` on large inputs.
- Move long-running tasks to background workers/queues.
- Apply backpressure and concurrency limits to expensive tasks.
- Add request IDs and measure latency by route and status code.

## 6. MongoDB performance

- Design indexes around actual query patterns and validate with `explain("executionStats")`.
- Avoid collection scans for high-volume endpoints.
- Use compound indexes with appropriate field order.
- Return only needed fields using projections.
- Paginate large result sets; prefer cursor/range pagination for deep pagination.
- Avoid unbounded arrays and documents that grow indefinitely.
- Avoid N+1 query patterns and unnecessary `$lookup` stages.
- Review aggregation pipelines and place selective filters early where appropriate.
- Set query and operation timeouts where supported.
- Monitor slow queries, index size, connection pool saturation, and replication health.
- Load-test with realistic data volume; indexes should be justified by query patterns.

## 7. Caching strategy

Define a cache policy for each data type:

- Browser cache for fingerprinted static assets.
- CDN cache for public static assets and safe public pages.
- Server-side cache for expensive, frequently reused computations.
- Redis or equivalent for shared distributed caching when required.
- Use explicit TTLs, invalidation, and cache versioning.
- Never cache private user-specific responses in a shared cache.
- Set correct `Cache-Control`, `ETag`, and `Vary` headers.
- Prevent cache stampedes with request coalescing or controlled refresh strategies.

## 8. Network and infrastructure

- Use HTTP/2 or HTTP/3 where supported by the platform.
- Enable TLS and modern compression.
- Serve static assets from a CDN close to users.
- Choose hosting regions based on actual user geography and backend dependencies.
- Reuse keep-alive connections.
- Minimize redirects and third-party scripts.
- Set health checks, graceful shutdown, and autoscaling rules where available.
- Monitor CPU, memory, disk, network, container restarts, and database connections.
- Keep development, staging, and production environments separate.

## 9. Performance budgets

Set budgets with the product team and enforce them in CI. Suggested starting points (adjust based on application complexity):

- Initial route JavaScript: aim for under 200 KB compressed where practical.
- Initial CSS: aim for under 50 KB compressed where practical.
- Avoid a single unoptimized hero image larger than necessary; use responsive formats and dimensions.
- No unbounded API response payloads.
- Establish route-specific API latency targets, such as p95 under 300--500 ms for ordinary database-backed reads, after measuring the infrastructure.
- Keep third-party scripts to the minimum needed.

These are starting targets, not universal guarantees. Record exceptions and rationale.

## 10. Testing and monitoring

- Lighthouse / PageSpeed Insights for lab diagnostics.
- Chrome DevTools Performance and Network panels.
- Web Vitals real-user monitoring (RUM).
- API load testing with k6, Artillery, or an equivalent tool.
- Node.js profiling and event-loop monitoring.
- MongoDB slow-query and query-plan analysis.
- APM and centralized logs/traces/metrics.
- Test mobile, slow network, cold cache, warm cache, and realistic concurrency.

## 11. Performance review checklist

- [ ] Core Web Vitals are measured and route-level budgets are defined.
- [ ] Images, fonts, scripts, and styles are optimized.
- [ ] Code splitting and lazy loading are applied where useful.
- [ ] React re-render and bundle costs have been profiled.
- [ ] API responses are paginated, bounded, and minimal.
- [ ] Database queries use justified indexes and have been inspected.
- [ ] Caching rules are correct and do not leak private data.
- [ ] Long-running tasks are moved out of request handlers.
- [ ] Load tests cover expected and peak traffic.
- [ ] Production monitoring and alerts are enabled.

## 12. Definition of done

A feature is not complete until its performance impact is considered, measurements are recorded for material changes, regressions are addressed, and any budget exception is documented.
