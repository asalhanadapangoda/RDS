import { useQuery } from '@tanstack/react-query';
import apiClient from './apiClient.js';
import {
  FALLBACK_COMPANIES,
  FALLBACK_FACILITIES,
  FALLBACK_INSIGHTS,
  FALLBACK_PILLARS,
  FALLBACK_PROJECTS,
  FALLBACK_SITE_SETTINGS,
  FALLBACK_STAGES,
  FALLBACK_TEAM,
} from './fallbackData.js';

async function fetchWithFallback(url, params, fallback) {
  try {
    const res = await apiClient.get(url, { params });
    if (res?.data?.success) {
      return {
        data: res.data.data,
        meta: res.data.meta || null,
        source: 'api',
      };
    }
  } catch {
    // Graceful fallback when running standalone frontend or during offline prerender
  }
  return {
    data: typeof fallback === 'function' ? fallback() : fallback,
    meta: null,
    source: 'fallback',
  };
}

export function useSiteSettings() {
  return useQuery({
    queryKey: ['public', 'settings'],
    queryFn: async () => {
      const res = await fetchWithFallback('/settings', undefined, FALLBACK_SITE_SETTINGS);
      return res.data && Object.keys(res.data).length ? res.data : FALLBACK_SITE_SETTINGS;
    },
    staleTime: 5 * 60 * 1000,
    placeholderData: FALLBACK_SITE_SETTINGS,
  });
}

function cleanRdsName(str) {
  return typeof str === 'string'
    ? str.replace(/RDS Building Constructors\s*\(Pvt\)\s*Ltd\.?/gi, 'RDS Building Constructors')
    : str;
}

const UNIT_FEATURED_PROJECT_SLUGS = {
  'rds-roofing': [
    'dpmc-lanka-storage-ranna',
    'rg-brothers-warehouse-hunupitiya',
    'rg-brothers-food-storage-elakanda',
  ],
  'rds-heavy-solutions': [
    'colombo-hotel-project-colombo-01',
    'magna-wealth-steel-building-nugegoda',
    'amagi-hotel-tangalle',
  ],
};

function getFallbackProjectsForCompany(slug) {
  const curatedSlugs = UNIT_FEATURED_PROJECT_SLUGS[slug];
  if (curatedSlugs) {
    return curatedSlugs
      .map((s) => FALLBACK_PROJECTS.find((p) => p.slug === s))
      .filter(Boolean);
  }
  return FALLBACK_PROJECTS.filter((p) => p.companyId?.slug === slug).slice(0, 6);
}

function normalizeCompany(company) {
  if (!company) return company;
  const fallbackMatch = FALLBACK_COMPANIES.find((c) => c.slug === company.slug);
  let normalizedServices = company.services;

  if (company.slug === 'rds-roofing') {
    const roofingService = FALLBACK_PILLARS.find((s) => s.slug === 'roofing-and-wall-cladding');
    const existing = Array.isArray(company.services) ? company.services : [];
    const hasRoofing = existing.some((s) => s.slug === 'roofing-and-wall-cladding');
    if (roofingService && !hasRoofing) {
      normalizedServices = [roofingService, ...existing];
    }
  } else if (company.slug === 'rds-heavy-solutions') {
    const heavyService = FALLBACK_PILLARS.find((s) => s.slug === 'crane-erection-and-logistics');
    const existing = Array.isArray(company.services) ? company.services : [];
    const hasHeavy = existing.some((s) => s.slug === 'crane-erection-and-logistics');
    if (heavyService && !hasHeavy) {
      normalizedServices = [heavyService, ...existing];
    }
  } else if (company.slug === 'avelora') {
    const aveloraService = FALLBACK_PILLARS.find((s) => s.slug === 'avelora-interior-solutions');
    const existing = Array.isArray(company.services) ? company.services : [];
    const hasAvelora = existing.some((s) => s.slug === 'avelora-interior-solutions');
    if (aveloraService && !hasAvelora) {
      normalizedServices = [aveloraService, ...existing];
    }
  }

  let normalizedFeaturedProjects = company.featuredProjects;
  if (
    Array.isArray(company.featuredProjects) &&
    company.featuredProjects.length === 0 &&
    UNIT_FEATURED_PROJECT_SLUGS[company.slug]
  ) {
    normalizedFeaturedProjects = getFallbackProjectsForCompany(company.slug);
  }

  return {
    ...company,
    name: cleanRdsName(company.name),
    legalName: cleanRdsName(company.legalName),
    overview: cleanRdsName(company.overview),
    ...(normalizedServices !== undefined ? { services: normalizedServices } : {}),
    ...(normalizedFeaturedProjects !== undefined
      ? { featuredProjects: normalizedFeaturedProjects }
      : {}),
    heroMedia:
      company.heroMedia?.secureUrl || company.heroMedia?.url
        ? company.heroMedia
        : fallbackMatch?.heroMedia || company.heroMedia,
  };
}

function cleanLocation(loc) {
  if (typeof loc !== 'string') return loc;
  if (/jayasinghe/i.test(loc) || /colombo 05/i.test(loc)) return 'Nugegoda, Colombo 05';
  if (/mudalige/i.test(loc)) return 'Fort, Colombo 01';
  return loc;
}

function normalizeProject(project) {
  if (!project) return project;
  const fallbackMatch = FALLBACK_PROJECTS.find((p) => p.slug === project.slug);
  return {
    ...project,
    location: cleanLocation(project.location),
    companyId: project.companyId ? normalizeCompany(project.companyId) : project.companyId,
    coverMedia:
      project.coverMedia?.secureUrl || project.coverMedia?.url
        ? project.coverMedia
        : fallbackMatch?.coverMedia || project.coverMedia,
    gallery: project.gallery?.length ? project.gallery : fallbackMatch?.gallery || project.gallery,
  };
}

export function useCompanies() {
  return useQuery({
    queryKey: ['public', 'companies'],
    queryFn: async () => {
      const res = await fetchWithFallback('/companies', undefined, FALLBACK_COMPANIES);
      const list = res.data?.length ? res.data : FALLBACK_COMPANIES;
      return list.map(normalizeCompany);
    },
    staleTime: 5 * 60 * 1000,
    placeholderData: FALLBACK_COMPANIES,
  });
}

export function useCompany(slug) {
  return useQuery({
    queryKey: ['public', 'company', slug],
    enabled: Boolean(slug),
    queryFn: async () => {
      const res = await fetchWithFallback(`/companies/${slug}`, undefined, () => {
        const company = FALLBACK_COMPANIES.find((c) => c.slug === slug) || null;
        if (!company) return null;
        return {
          ...company,
          services:
            slug === 'rds-building-constructors'
              ? FALLBACK_PILLARS
              : slug === 'rds-roofing'
                ? FALLBACK_PILLARS.filter((s) => s.slug === 'roofing-and-wall-cladding')
                : slug === 'rds-heavy-solutions'
                  ? FALLBACK_PILLARS.filter((s) => s.slug === 'crane-erection-and-logistics')
                  : slug === 'avelora'
                    ? FALLBACK_PILLARS.filter((s) => s.slug === 'avelora-interior-solutions')
                    : [],
          featuredProjects: getFallbackProjectsForCompany(slug),
        };
      });
      return normalizeCompany(res.data);
    },
    staleTime: 5 * 60 * 1000,
  });
}

function normalizeService(service) {
  if (!service) return service;
  const fallbackMatch = FALLBACK_PILLARS.find((p) => p.slug === service.slug);
  return {
    ...service,
    coverMedia:
      service.coverMedia?.secureUrl || service.coverMedia?.url
        ? service.coverMedia
        : fallbackMatch?.coverMedia || service.coverMedia,
  };
}

export function useServices(params = {}) {
  return useQuery({
    queryKey: ['public', 'services', params],
    queryFn: async () => {
      const res = await fetchWithFallback('/services', params, () => FALLBACK_PILLARS);
      const rawList = res.data?.length ? res.data : FALLBACK_PILLARS;
      const list = rawList.map(normalizeService);
      if (params.pillarsOnly && !list.some((s) => s.slug === 'avelora-interior-solutions')) {
        const aveloraPillar = FALLBACK_PILLARS.find((s) => s.slug === 'avelora-interior-solutions');
        if (aveloraPillar) return [...list, aveloraPillar];
      }
      return list;
    },
    staleTime: 5 * 60 * 1000,
    placeholderData: FALLBACK_PILLARS,
  });
}

export function useService(slug) {
  return useQuery({
    queryKey: ['public', 'service', slug],
    enabled: Boolean(slug),
    queryFn: async () => {
      const res = await fetchWithFallback(
        `/services/${slug}`,
        undefined,
        () => FALLBACK_PILLARS.find((s) => s.slug === slug) || null
      );
      return normalizeService(res.data);
    },
    staleTime: 5 * 60 * 1000,
  });
}

function filterFallbackProjects(params = {}) {
  let list = [...FALLBACK_PROJECTS];
  if (params.category) {
    list = list.filter((p) => p.categoryIds?.some((c) => c.slug === params.category));
  }
  if (params.company) {
    list = list.filter((p) => p.companyId?.slug === params.company);
  }
  if (params.projectState) {
    list = list.filter((p) => p.projectState === params.projectState);
  }
  if (params.location) {
    const loc = params.location.toLowerCase();
    list = list.filter((p) => p.location.toLowerCase().includes(loc));
  }
  if (params.featured === 'true') {
    list = list.filter((p) => p.featured);
  }
  if (params.search) {
    const q = params.search.toLowerCase();
    list = list.filter(
      (p) =>
        p.title.toLowerCase().includes(q) ||
        p.clientName?.toLowerCase().includes(q) ||
        p.location.toLowerCase().includes(q) ||
        p.overview.toLowerCase().includes(q)
    );
  }
  if (params.sort === 'area_desc') {
    list.sort((a, b) => (b.buildingAreaSqFt || 0) - (a.buildingAreaSqFt || 0));
  } else if (params.sort === 'title_asc') {
    list.sort((a, b) => a.title.localeCompare(b.title));
  }
  const page = Number(params.page || 1);
  const limit = Number(params.limit || 12);
  const total = list.length;
  const start = (page - 1) * limit;
  return {
    items: list.slice(start, start + limit),
    meta: {
      page,
      limit,
      total,
      totalPages: Math.max(1, Math.ceil(total / limit)),
      hasNext: start + limit < total,
      hasPrev: page > 1,
    },
  };
}

export function useProjects(params = {}) {
  return useQuery({
    queryKey: ['public', 'projects', params],
    queryFn: async () => {
      try {
        const res = await apiClient.get('/projects', { params });
        if (res?.data?.success) {
          let items = (res.data.data || []).map(normalizeProject);
          const hasUserFilter = Boolean(
            params.search || params.category || params.company || params.location || params.projectState
          );
          if (!hasUserFilter && !params.featured && Number(params.page || 1) === 1) {
            const existingSlugs = new Set(items.map((p) => p.slug));
            const missing = FALLBACK_PROJECTS.filter((p) => !existingSlugs.has(p.slug));
            if (missing.length > 0) {
              items = [...items, ...missing];
            }
          }
          if (items.length > 0 || hasUserFilter) {
            return {
              items,
              meta: res.data.meta
                ? { ...res.data.meta, total: Math.max(res.data.meta.total || 0, items.length) }
                : { page: 1, limit: items.length, total: items.length, totalPages: 1 },
            };
          }
        }
      } catch {
        // Fallback filter
      }
      return filterFallbackProjects(params);
    },
    staleTime: 2 * 60 * 1000,
    placeholderData: () => filterFallbackProjects(params),
  });
}

export function useProjectFilters() {
  return useQuery({
    queryKey: ['public', 'project-filters'],
    queryFn: async () => {
      const res = await fetchWithFallback('/projects/filters', undefined, () => {
        const catMap = new Map();
        const locSet = new Set();
        for (const p of FALLBACK_PROJECTS) {
          for (const c of p.categoryIds || []) catMap.set(c.slug, c);
          if (p.location) locSet.add(p.location);
        }
        return {
          categories: Array.from(catMap.values()),
          companies: FALLBACK_COMPANIES.map((c) => ({ name: c.name, slug: c.slug, themeKey: c.themeKey })),
          locations: Array.from(locSet).sort(),
          states: ['completed', 'ongoing'],
        };
      });
      const data = res.data;
      if (data) {
        return {
          ...data,
          companies: data.companies ? data.companies.map(normalizeCompany) : data.companies,
          locations: data.locations
            ? Array.from(new Set(data.locations.map(cleanLocation))).sort()
            : data.locations,
        };
      }
      return data;
    },
    staleTime: 5 * 60 * 1000,
  });
}

export function useProject(slug) {
  return useQuery({
    queryKey: ['public', 'project', slug],
    enabled: Boolean(slug),
    queryFn: async () => {
      const res = await fetchWithFallback(`/projects/${slug}`, undefined, () => {
        const project = FALLBACK_PROJECTS.find((p) => p.slug === slug) || null;
        if (!project) return null;
        const relatedProjects = FALLBACK_PROJECTS.filter((p) => p.slug !== slug).slice(0, 3);
        return { project, relatedProjects };
      });
      const data = res.data;
      if (!data) return data;
      return {
        ...data,
        project: normalizeProject(data.project),
        relatedProjects: (data.relatedProjects || []).map(normalizeProject),
      };
    },
    staleTime: 5 * 60 * 1000,
  });
}

export function useFacilities() {
  return useQuery({
    queryKey: ['public', 'facilities'],
    queryFn: async () => {
      const res = await fetchWithFallback('/facilities', undefined, FALLBACK_FACILITIES);
      const list = res.data?.length ? res.data : FALLBACK_FACILITIES;
      return list.map((fac) => {
        const fb = FALLBACK_FACILITIES.find((f) => f.slug === fac.slug || f.type === fac.type);
        return {
          ...fac,
          gallery: fb?.gallery?.length ? fb.gallery : fac.gallery,
        };
      });
    },
    staleTime: 5 * 60 * 1000,
    placeholderData: FALLBACK_FACILITIES,
  });
}

export function useProjectStages() {
  return useQuery({
    queryKey: ['public', 'stages'],
    queryFn: async () => {
      const res = await fetchWithFallback('/facilities/stages', undefined, FALLBACK_STAGES);
      return res.data?.length ? res.data : FALLBACK_STAGES;
    },
    staleTime: 5 * 60 * 1000,
    placeholderData: FALLBACK_STAGES,
  });
}

export function useTeam() {
  return useQuery({
    queryKey: ['public', 'team'],
    queryFn: async () => {
      const res = await fetchWithFallback('/team', undefined, FALLBACK_TEAM);
      return res.data?.length ? res.data : FALLBACK_TEAM;
    },
    staleTime: 5 * 60 * 1000,
    placeholderData: FALLBACK_TEAM,
  });
}

export function useInsights(params = {}) {
  return useQuery({
    queryKey: ['public', 'insights', params],
    queryFn: async () => {
      const res = await fetchWithFallback('/insights', params, FALLBACK_INSIGHTS);
      return res.data?.length ? res.data : FALLBACK_INSIGHTS;
    },
    staleTime: 5 * 60 * 1000,
    placeholderData: FALLBACK_INSIGHTS,
  });
}

export function useInsight(slug) {
  return useQuery({
    queryKey: ['public', 'insight', slug],
    enabled: Boolean(slug),
    queryFn: async () => {
      const res = await fetchWithFallback(
        `/insights/${slug}`,
        undefined,
        () => FALLBACK_INSIGHTS.find((i) => i.slug === slug) || null
      );
      return res.data;
    },
    staleTime: 5 * 60 * 1000,
  });
}

export function useCertifications() {
  return useQuery({
    queryKey: ['public', 'certifications'],
    queryFn: async () => {
      const res = await fetchWithFallback('/certifications', undefined, [
        {
          _id: 'cert-1',
          title: 'Workshop & Site Quality Assurance Protocol',
          type: 'quality',
          identifier: 'RDS-QA-STD',
          issuingBody: 'RDS Engineering Quality Assurance',
          description:
            'Material verification, dimensional checks, welding inspections, coating checks and final inspections as specified.',
        },
        {
          _id: 'cert-2',
          title: 'Site Safety & Lifting Management Framework',
          type: 'safety',
          identifier: 'RDS-HSE-STD',
          issuingBody: 'RDS Site Safety Supervision',
          description:
            'Site risk assessments, PPE, lifting plans, safe work procedures and supervision appropriate to each project.',
        },
        {
          _id: 'cert-3',
          title: 'Engineering & Technical Coordination',
          type: 'quality',
          identifier: 'RDS-ENG-STD',
          issuingBody: 'RDS Technical Office',
          description:
            'Structural design coordination, shop drawings, quantity take-offs, drawing approvals, and consultant alignment.',
        },
        {
          _id: 'cert-4',
          title: 'Controlled In-House Fabrication Checks',
          type: 'quality',
          identifier: 'RDS-FAB-STD',
          issuingBody: 'Thalagala 14,000 sq.ft Workshop',
          description:
            'Pre-dispatch dimensional verification, welding integrity checks, surface preparation, and protective coating inspections.',
        },
      ]);
      return res.data;
    },
    staleTime: 5 * 60 * 1000,
  });
}

export function useTestimonials() {
  return useQuery({
    queryKey: ['public', 'testimonials'],
    queryFn: async () => {
      const res = await fetchWithFallback('/testimonials', undefined, []);
      return res.data || [];
    },
    staleTime: 5 * 60 * 1000,
  });
}
