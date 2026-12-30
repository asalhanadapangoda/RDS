import { CONTENT_STATUSES, slugify } from '@rds/shared';
import { Company, Project, ProjectCategory } from '../../models/index.js';
import { AppError } from '../../utils/apiResponse.js';
import { buildPaginationMeta, parsePagination, parseSort } from '../../utils/pagination.js';
import { escapeRegex } from '../../utils/sanitize.js';

const PROJECT_SORT_MAP = {
  featured: { featured: -1, displayOrder: 1, createdAt: -1 },
  newest: { createdAt: -1 },
  area_desc: { buildingAreaSqFt: -1, displayOrder: 1 },
  area_asc: { buildingAreaSqFt: 1, displayOrder: 1 },
  title_asc: { title: 1 },
};

function sanitizePublicProject(project) {
  if (!project) return project;
  const result = { ...project };
  if (!result.showContractValue) {
    delete result.contractValueLKR;
  }
  if (!result.showClientName) {
    result.clientName = 'Confidential Client';
  }
  return result;
}

export async function listProjects({ query = {}, isAdminView = false }) {
  const { page, limit, skip } = parsePagination(query, 12, 100);
  const filter = {};

  if (!isAdminView) {
    filter.status = CONTENT_STATUSES.PUBLISHED;
  } else if (query.status) {
    filter.status = String(query.status);
  }

  if (query.projectState) {
    filter.projectState = String(query.projectState);
  }

  if (query.featured === 'true') {
    filter.featured = true;
  }

  if (query.company || query.businessUnit) {
    const slug = String(query.company || query.businessUnit);
    const company = await Company.findOne({ slug }).select('_id');
    if (!company) {
      return { items: [], meta: buildPaginationMeta({ page, limit, total: 0 }) };
    }
    filter.companyId = company._id;
  }

  if (query.category) {
    const cat = await ProjectCategory.findOne({ slug: String(query.category) }).select('_id');
    if (!cat) {
      return { items: [], meta: buildPaginationMeta({ page, limit, total: 0 }) };
    }
    filter.categoryIds = cat._id;
  }

  if (query.location) {
    filter.location = new RegExp(escapeRegex(String(query.location)), 'i');
  }

  if (query.search) {
    const rx = new RegExp(escapeRegex(String(query.search)), 'i');
    filter.$or = [{ title: rx }, { clientName: rx }, { location: rx }, { overview: rx }];
  }

  const sort = parseSort(query.sort, PROJECT_SORT_MAP, PROJECT_SORT_MAP.featured);

  const [rows, total] = await Promise.all([
    Project.find(filter)
      .populate('companyId', 'name slug themeKey')
      .populate('categoryIds', 'name slug')
      .populate('coverMedia')
      .sort(sort)
      .skip(skip)
      .limit(limit)
      .lean(),
    Project.countDocuments(filter),
  ]);

  const items = isAdminView ? rows : rows.map(sanitizePublicProject);
  return { items, meta: buildPaginationMeta({ page, limit, total }) };
}

export async function getProjectFiltersMeta() {
  const publishedProjects = await Project.find({ status: CONTENT_STATUSES.PUBLISHED })
    .select('categoryIds companyId location projectState')
    .lean();

  const usedCategoryIds = new Set();
  const usedCompanyIds = new Set();
  const locationsSet = new Set();

  for (const p of publishedProjects) {
    for (const cid of p.categoryIds || []) usedCategoryIds.add(String(cid));
    if (p.companyId) usedCompanyIds.add(String(p.companyId));
    if (p.location) locationsSet.add(p.location);
  }

  const [categories, companies] = await Promise.all([
    ProjectCategory.find({ _id: { $in: Array.from(usedCategoryIds) }, isActive: true })
      .sort({ displayOrder: 1 })
      .lean(),
    Company.find({ _id: { $in: Array.from(usedCompanyIds) }, status: CONTENT_STATUSES.PUBLISHED })
      .select('name slug themeKey')
      .sort({ displayOrder: 1 })
      .lean(),
  ]);

  return {
    categories,
    companies,
    locations: Array.from(locationsSet).sort(),
    states: ['completed', 'ongoing'],
  };
}

export async function getProjectBySlug({ slug, isAdminView = false }) {
  const project = await Project.findOne({
    slug,
    ...(isAdminView ? {} : { status: CONTENT_STATUSES.PUBLISHED }),
  })
    .populate('companyId', 'name slug themeKey contact')
    .populate('categoryIds', 'name slug')
    .populate('coverMedia gallery videos')
    .populate('beforeAfterPairs.beforeMedia beforeAfterPairs.afterMedia')
    .lean();

  if (!project) {
    throw new AppError('Project not found.', 404, 'PROJECT_NOT_FOUND');
  }

  const related = await Project.find({
    _id: { $ne: project._id },
    status: CONTENT_STATUSES.PUBLISHED,
    companyId: project.companyId?._id || project.companyId,
  })
    .populate('companyId', 'name slug themeKey')
    .populate('categoryIds', 'name slug')
    .populate('coverMedia')
    .sort({ featured: -1, displayOrder: 1 })
    .limit(3)
    .lean();

  return {
    project: isAdminView ? project : sanitizePublicProject(project),
    relatedProjects: related.map(sanitizePublicProject),
  };
}

export async function createProject({ payload, userId }) {
  const finalSlug = payload.slug || slugify(payload.title);
  const exists = await Project.exists({ slug: finalSlug });
  if (exists) {
    throw new AppError(`Project slug "${finalSlug}" is already in use.`, 409, 'SLUG_EXISTS');
  }

  return Project.create({
    ...payload,
    slug: finalSlug,
    createdBy: userId,
    updatedBy: userId,
  });
}

export async function updateProject({ id, payload, userId }) {
  const existing = await Project.findById(id);
  if (!existing) throw new AppError('Project not found.', 404, 'PROJECT_NOT_FOUND');

  if (payload.slug && payload.slug !== existing.slug) {
    const conflict = await Project.exists({ slug: payload.slug, _id: { $ne: id } });
    if (conflict) {
      throw new AppError(`Project slug "${payload.slug}" is already in use.`, 409, 'SLUG_EXISTS');
    }
  }

  Object.assign(existing, payload, { updatedBy: userId });
  await existing.save();
  return existing;
}
