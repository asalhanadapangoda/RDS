import { useContext, useEffect, useMemo } from 'react';
import { HeadCollectorContext, SITE_URL } from './headContext.js';

function upsertMeta(selector, attrs) {
  let el = document.head.querySelector(selector);
  if (!el) {
    el = document.createElement('meta');
    document.head.appendChild(el);
  }
  for (const [k, v] of Object.entries(attrs)) {
    el.setAttribute(k, v);
  }
}

function upsertLink(rel, href) {
  let el = document.head.querySelector(`link[rel="${rel}"]`);
  if (!el) {
    el = document.createElement('link');
    el.setAttribute('rel', rel);
    document.head.appendChild(el);
  }
  el.setAttribute('href', href);
}

export default function SeoHead({
  title,
  description,
  path = '/',
  ogImage = '',
  ogType = 'website',
  noIndex = false,
  jsonLd = null,
}) {
  const onCollectHead = useContext(HeadCollectorContext);
  const fullTitle = title
    ? title.includes('RDS') || title.includes('Avelora')
      ? title
      : `${title} | RDS Group`
    : 'RDS Group | Engineering Strength. Building Excellence.';
  const canonical = path.startsWith('http')
    ? path
    : `${SITE_URL.replace(/\/$/, '')}${path.startsWith('/') ? path : `/${path}`}`;
  const schemas = useMemo(
    () => (Array.isArray(jsonLd) ? jsonLd.filter(Boolean) : jsonLd ? [jsonLd] : []),
    [jsonLd]
  );

  // Notify SSR prerender collector cleanly via callback function
  if (typeof onCollectHead === 'function') {
    onCollectHead({
      title: fullTitle,
      description: description || '',
      canonical,
      ogImage,
      ogType,
      noIndex,
      schemas,
    });
  }

  useEffect(() => {
    if (typeof document === 'undefined') return;
    document.title = fullTitle;
    if (description) {
      upsertMeta('meta[name="description"]', { name: 'description', content: description });
      upsertMeta('meta[property="og:description"]', {
        property: 'og:description',
        content: description,
      });
      upsertMeta('meta[name="twitter:description"]', {
        name: 'twitter:description',
        content: description,
      });
    }
    upsertMeta('meta[property="og:title"]', { property: 'og:title', content: fullTitle });
    upsertMeta('meta[property="og:type"]', { property: 'og:type', content: ogType });
    upsertMeta('meta[property="og:url"]', { property: 'og:url', content: canonical });
    upsertMeta('meta[name="twitter:card"]', {
      name: 'twitter:card',
      content: ogImage ? 'summary_large_image' : 'summary',
    });
    upsertMeta('meta[name="twitter:title"]', { name: 'twitter:title', content: fullTitle });
    if (ogImage) {
      upsertMeta('meta[property="og:image"]', { property: 'og:image', content: ogImage });
      upsertMeta('meta[name="twitter:image"]', { name: 'twitter:image', content: ogImage });
    }
    upsertMeta('meta[name="robots"]', {
      name: 'robots',
      content: noIndex ? 'noindex, nofollow' : 'index, follow',
    });
    upsertLink('canonical', canonical);

    const prevScripts = document.head.querySelectorAll('script[data-rds-jsonld="true"]');
    prevScripts.forEach((node) => node.remove());

    for (const schema of schemas) {
      const script = document.createElement('script');
      script.type = 'application/ld+json';
      script.setAttribute('data-rds-jsonld', 'true');
      script.textContent = JSON.stringify(schema);
      document.head.appendChild(script);
    }
  }, [fullTitle, description, canonical, ogImage, ogType, noIndex, schemas]);

  return null;
}
