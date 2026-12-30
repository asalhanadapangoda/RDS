/**
 * Pure JS Shared Utilities — Slug, Formatting, Cloudinary Transforms & Schema.org JSON-LD
 */

export function slugify(input = '') {
  return String(input)
    .toLowerCase()
    .normalize('NFKD')
    .replace(/[\u0300-\u036f]/g, '')
    .replace(/[^a-z0-9]+/g, '-')
    .replace(/^-+|-+$/g, '')
    .slice(0, 160);
}

export function formatAreaSqFt(sqFt) {
  if (sqFt === null || sqFt === undefined || Number.isNaN(Number(sqFt))) return '';
  return `${Number(sqFt).toLocaleString('en-US')} sq.ft`;
}

export function buildCloudinaryImageUrl(secureUrl, options = {}) {
  if (!secureUrl || typeof secureUrl !== 'string') return '';
  if (!secureUrl.includes('res.cloudinary.com') || !secureUrl.includes('/upload/')) {
    return secureUrl;
  }
  const { width, height, crop = 'fill', quality = 'auto', format = 'auto', gravity } = options;
  const transforms = [`f_${format}`, `q_${quality}`];
  if (width) transforms.push(`w_${width}`);
  if (height) transforms.push(`h_${height}`);
  if (width || height) transforms.push(`c_${crop}`);
  if (gravity) transforms.push(`g_${gravity}`);
  return secureUrl.replace('/upload/', `/upload/${transforms.join(',')}/`);
}

export function buildOrganizationJsonLd(siteUrl, settings = {}) {
  return {
    '@context': 'https://schema.org',
    '@type': 'Organization',
    name: settings.siteName || 'RDS Group of Companies',
    legalName: 'RDS Building Constructors (Pvt) Ltd',
    url: siteUrl,
    telephone: settings.phoneE164 || '+94772177729',
    email: settings.email || 'rdsconstructionpvt@gmail.com',
    address: {
      '@type': 'PostalAddress',
      streetAddress: 'No. 494/1/D, 10th Mile Post Road, Werahera',
      addressLocality: 'Boralesgamuwa',
      addressCountry: 'LK',
    },
    subOrganization: [
      { '@type': 'Organization', name: 'RDS Building Constructors (Pvt) Ltd' },
      { '@type': 'Organization', name: 'RDS Roofing' },
      { '@type': 'Organization', name: 'RDS Heavy Solutions' },
      { '@type': 'Organization', name: 'Avelora Interior Solutions' },
    ],
  };
}

export function buildBreadcrumbJsonLd(siteUrl, items = []) {
  return {
    '@context': 'https://schema.org',
    '@type': 'BreadcrumbList',
    itemListElement: items.map((item, index) => ({
      '@type': 'ListItem',
      position: index + 1,
      name: item.name,
      item: item.path.startsWith('http') ? item.path : `${siteUrl.replace(/\/$/, '')}${item.path}`,
    })),
  };
}

export function buildFaqJsonLd(faqs = []) {
  const valid = faqs.filter((item) => item?.question && item?.answer);
  if (!valid.length) return null;
  return {
    '@context': 'https://schema.org',
    '@type': 'FAQPage',
    mainEntity: valid.map((item) => ({
      '@type': 'Question',
      name: item.question,
      acceptedAnswer: {
        '@type': 'Answer',
        text: item.answer,
      },
    })),
  };
}

export function buildProjectJsonLd(siteUrl, project = {}) {
  return {
    '@context': 'https://schema.org',
    '@type': 'CreativeWork',
    name: project.title,
    description: project.overview,
    url: `${siteUrl.replace(/\/$/, '')}/projects/${project.slug}`,
    locationCreated: project.location
      ? {
          '@type': 'Place',
          name: `${project.location}${project.country ? `, ${project.country}` : ''}`,
        }
      : undefined,
    creator: {
      '@type': 'Organization',
      name: project.company?.name || 'RDS Building Constructors (Pvt) Ltd',
    },
    image: project.coverMedia?.secureUrl || undefined,
  };
}
