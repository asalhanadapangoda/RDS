import type { ProjectFilterQuery } from "@rds/validation";
import type { FilterQuery, SortOrder } from "mongoose";
import { AppError } from "../../middleware/error-handler.js";
import {
  ArticleModel,
  BusinessModel,
  ClientModel,
  CorePillarModel,
  CoreValueModel,
  DownloadModel,
  EquipmentModel,
  ExperienceStatModel,
  FacilityModel,
  IndustryModel,
  NavigationModel,
  PageModel,
  ProjectModel,
  ProjectUpdateModel,
  ServiceModel,
  SiteSettingsModel,
  TeamMemberModel,
  type IProject,
} from "../../models/index.js";

function sanitizePublicProject(project: Record<string, unknown>): Record<string, unknown> {
  const {
    contractValueLKR,
    showContractValue,
    sourceReferences: _sourceReferences,
    createdBy: _createdBy,
    updatedBy: _updatedBy,
    ...rest
  } = project;

  return {
    ...rest,
    ...(showContractValue ? { contractValueLKR } : {}),
  };
}

export async function listPublishedBusinesses() {
  return BusinessModel.find({ publicationStatus: "published" })
    .sort({ displayOrder: 1, name: 1 })
    .populate("corePillarIds", "name slug pillarNumber shortDescription")
    .lean();
}

export async function getPublishedBusinessBySlug(slug: string) {
  const business = await BusinessModel.findOne({
    slug,
    publicationStatus: "published",
  })
    .populate("corePillarIds", "name slug pillarNumber shortDescription themeVariant")
    .lean();

  if (!business) {
    throw new AppError(404, "NOT_FOUND", "Business division not found");
  }

  const projects = await ProjectModel.find({
    businessId: business._id,
    publicationStatus: "published",
  })
    .sort({ featured: -1, displayOrder: 1 })
    .limit(12)
    .populate("corePillarIds", "name slug pillarNumber")
    .populate("coverImageId", "secureUrl alt width height")
    .lean();

  return {
    ...business,
    projects: projects.map((p) => sanitizePublicProject(p as Record<string, unknown>)),
  };
}

export async function listPublishedCorePillars() {
  return CorePillarModel.find({ publicationStatus: "published" })
    .sort({ displayOrder: 1 })
    .populate("businessIds", "name slug brandTheme")
    .populate("heroImageId", "secureUrl alt width height")
    .lean();
}

export async function getPublishedCorePillarBySlug(slug: string) {
  const pillar = await CorePillarModel.findOne({
    slug,
    publicationStatus: "published",
  })
    .populate("businessIds", "name slug description brandTheme")
    .populate("serviceIds", "name slug category summary scope applications")
    .populate("industryIds", "name slug description")
    .populate("heroImageId", "secureUrl alt width height")
    .populate("galleryIds", "secureUrl alt width height caption")
    .lean();

  if (!pillar) {
    throw new AppError(404, "NOT_FOUND", "Core pillar not found");
  }

  const [completedProjects, ongoingProjects] = await Promise.all([
    ProjectModel.find({
      corePillarIds: pillar._id,
      status: "completed",
      publicationStatus: "published",
    })
      .sort({ featured: -1, displayOrder: 1 })
      .limit(12)
      .populate("businessId", "name slug")
      .populate("coverImageId", "secureUrl alt width height")
      .lean(),
    ProjectModel.find({
      corePillarIds: pillar._id,
      status: "ongoing",
      publicationStatus: "published",
    })
      .sort({ featured: -1, displayOrder: 1 })
      .limit(12)
      .populate("businessId", "name slug")
      .populate("coverImageId", "secureUrl alt width height")
      .lean(),
  ]);

  return {
    ...pillar,
    completedProjects: completedProjects.map((p) =>
      sanitizePublicProject(p as Record<string, unknown>)
    ),
    ongoingProjects: ongoingProjects.map((p) =>
      sanitizePublicProject(p as Record<string, unknown>)
    ),
  };
}

export async function listPublishedProjects(query: ProjectFilterQuery) {
  const filter: FilterQuery<IProject> = { publicationStatus: "published" };

  if (query.status) {
    filter.status = query.status;
  }
  if (query.featured === "true") {
    filter.featured = true;
  }
  if (query.location) {
    filter.location = { $regex: query.location.replace(/[.*+?^${}()|[\]\\]/g, "\\$&"), $options: "i" };
  }
  if (query.search) {
    const escaped = query.search.replace(/[.*+?^${}()|[\]\\]/g, "\\$&");
    filter.$or = [
      { title: { $regex: escaped, $options: "i" } },
      { summary: { $regex: escaped, $options: "i" } },
      { location: { $regex: escaped, $options: "i" } },
    ];
  }

  if (query.pillar) {
    const pillar = await CorePillarModel.findOne({ slug: query.pillar }).select("_id").lean();
    if (!pillar) {
      return { items: [], total: 0 };
    }
    filter.corePillarIds = pillar._id;
  }

  if (query.business) {
    const business = await BusinessModel.findOne({ slug: query.business }).select("_id").lean();
    if (!business) {
      return { items: [], total: 0 };
    }
    filter.businessId = business._id;
  }

  if (query.industry) {
    const industry = await IndustryModel.findOne({ slug: query.industry }).select("_id").lean();
    if (!industry) {
      return { items: [], total: 0 };
    }
    filter.industryIds = industry._id;
  }

  if (query.year) {
    const startOfYear = new Date(Date.UTC(query.year, 0, 1));
    const endOfYear = new Date(Date.UTC(query.year + 1, 0, 1));
    filter.$or = [
      { completedAt: { $gte: startOfYear, $lt: endOfYear } },
      { expectedCompletionAt: { $gte: startOfYear, $lt: endOfYear } },
    ];
  }

  const sortMap: Record<ProjectFilterQuery["sort"], Record<string, SortOrder>> = {
    displayOrder: { featured: -1, displayOrder: 1, createdAt: -1 },
    newest: { createdAt: -1 },
    oldest: { createdAt: 1 },
    title: { title: 1 },
  };

  const skip = (query.page - 1) * query.limit;
  const [items, total] = await Promise.all([
    ProjectModel.find(filter)
      .sort(sortMap[query.sort])
      .skip(skip)
      .limit(query.limit)
      .populate("businessId", "name slug")
      .populate("corePillarIds", "name slug pillarNumber")
      .populate("industryIds", "name slug")
      .populate("clientId", "name slug approvedForPublicDisplay")
      .populate("coverImageId", "secureUrl alt width height")
      .lean(),
    ProjectModel.countDocuments(filter),
  ]);

  return {
    items: items.map((p) => sanitizePublicProject(p as Record<string, unknown>)),
    total,
  };
}

export async function getPublishedProjectBySlug(slug: string) {
  const project = await ProjectModel.findOne({
    slug,
    publicationStatus: "published",
  })
    .populate("businessId", "name slug brandTheme")
    .populate("corePillarIds", "name slug pillarNumber themeVariant")
    .populate("industryIds", "name slug")
    .populate("serviceIds", "name slug category")
    .populate("clientId", "name slug sector approvedForPublicDisplay")
    .populate("coverImageId", "secureUrl alt width height caption")
    .populate("galleryIds", "secureUrl alt width height caption")
    .populate("videoIds", "secureUrl alt caption mimeType")
    .lean();

  if (!project) {
    throw new AppError(404, "NOT_FOUND", "Project not found");
  }

  const related = await ProjectModel.find({
    _id: { $ne: project._id },
    publicationStatus: "published",
    corePillarIds: { $in: project.corePillarIds },
  })
    .sort({ featured: -1, displayOrder: 1 })
    .limit(4)
    .populate("coverImageId", "secureUrl alt width height")
    .lean();

  return {
    ...sanitizePublicProject(project as Record<string, unknown>),
    relatedProjects: related.map((p) => sanitizePublicProject(p as Record<string, unknown>)),
  };
}

export async function getPublishedProjectUpdates(slug: string) {
  const project = await ProjectModel.findOne({
    slug,
    publicationStatus: "published",
  })
    .select("_id title slug status")
    .lean();

  if (!project) {
    throw new AppError(404, "NOT_FOUND", "Project not found");
  }

  const updates = await ProjectUpdateModel.find({
    projectId: project._id,
    publicationStatus: "published",
  })
    .sort({ date: -1 })
    .populate("photoIds", "secureUrl alt width height caption")
    .populate("videoIds", "secureUrl alt caption mimeType")
    .lean();

  return { project, updates };
}

export async function listPublishedIndustries() {
  return IndustryModel.find({ publicationStatus: "published" })
    .sort({ displayOrder: 1, name: 1 })
    .lean();
}

export async function listPublishedServices() {
  return ServiceModel.find({ publicationStatus: "published" })
    .sort({ displayOrder: 1, name: 1 })
    .populate("corePillarId", "name slug pillarNumber")
    .populate("businessId", "name slug")
    .lean();
}

export async function getExperienceBundle() {
  const [stats, coreValues, leadership, facilities, equipment, clients, downloads, settings, navigation] =
    await Promise.all([
      ExperienceStatModel.find({ approvedForPublicDisplay: true }).sort({ displayOrder: 1 }).lean(),
      CoreValueModel.find({ publicationStatus: "published" }).sort({ displayOrder: 1 }).lean(),
      TeamMemberModel.find({ publicationStatus: "published" }).sort({ displayOrder: 1 }).lean(),
      FacilityModel.find({ publicationStatus: "published" }).lean(),
      EquipmentModel.find({ publicationStatus: "published" }).lean(),
      ClientModel.find({ approvedForPublicDisplay: true }).sort({ displayOrder: 1 }).lean(),
      DownloadModel.find({ publicationStatus: "published" }).lean(),
      SiteSettingsModel.findOne({ key: "global" }).lean(),
      NavigationModel.find().lean(),
    ]);

  return {
    stats,
    coreValues,
    leadership,
    facilities,
    equipment,
    clients,
    downloads,
    settings,
    navigation,
  };
}

export async function getPublishedPageBySlug(slug: string) {
  const page = await PageModel.findOne({
    slug,
    publicationStatus: "published",
  }).lean();

  if (!page) {
    throw new AppError(404, "NOT_FOUND", "Page not found");
  }

  return page;
}

export async function listPublishedArticles(page: number, limit: number) {
  const skip = (page - 1) * limit;
  const [items, total] = await Promise.all([
    ArticleModel.find({ publicationStatus: "published" })
      .sort({ publishedAt: -1, createdAt: -1 })
      .skip(skip)
      .limit(limit)
      .populate("coverImageId", "secureUrl alt width height")
      .lean(),
    ArticleModel.countDocuments({ publicationStatus: "published" }),
  ]);

  return { items, total };
}

export async function getPublishedArticleBySlug(slug: string) {
  const article = await ArticleModel.findOne({
    slug,
    publicationStatus: "published",
  })
    .populate("coverImageId", "secureUrl alt width height")
    .lean();

  if (!article) {
    throw new AppError(404, "NOT_FOUND", "Article not found");
  }

  return article;
}

export async function globalPublicSearch(q: string) {
  const escaped = q.trim().replace(/[.*+?^${}()|[\]\\]/g, "\\$&");
  if (!escaped) {
    return { projects: [], corePillars: [], businesses: [], services: [], articles: [] };
  }
  const regex = { $regex: escaped, $options: "i" };

  const [projects, corePillars, businesses, services, articles] = await Promise.all([
    ProjectModel.find({
      publicationStatus: "published",
      $or: [{ title: regex }, { summary: regex }, { location: regex }],
    })
      .select("title slug summary location status")
      .limit(8)
      .lean(),
    CorePillarModel.find({
      publicationStatus: "published",
      $or: [{ name: regex }, { shortDescription: regex }],
    })
      .select("name slug pillarNumber shortDescription")
      .limit(7)
      .lean(),
    BusinessModel.find({
      publicationStatus: "published",
      $or: [{ name: regex }, { description: regex }],
    })
      .select("name slug description")
      .limit(4)
      .lean(),
    ServiceModel.find({
      publicationStatus: "published",
      $or: [{ name: regex }, { summary: regex }],
    })
      .select("name slug category summary")
      .limit(8)
      .lean(),
    ArticleModel.find({
      publicationStatus: "published",
      $or: [{ title: regex }, { excerpt: regex }],
    })
      .select("title slug excerpt category publishedAt")
      .limit(6)
      .lean(),
  ]);

  return { projects, corePillars, businesses, services, articles };
}
