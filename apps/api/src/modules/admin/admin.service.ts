import type { PublicationStatus } from "@rds/shared-types";
import type { Request } from "express";
import mongoose from "mongoose";
import { generateSignedUploadParams, isCloudinaryConfigured } from "../../config/cloudinary.js";
import type { AuthUser } from "../../middleware/auth.js";
import { AppError } from "../../middleware/error-handler.js";
import {
  AuditLogModel,
  BusinessModel,
  CorePillarModel,
  ExperienceStatModel,
  InquiryModel,
  MediaModel,
  PageModel,
  ProjectModel,
  ProjectUpdateModel,
  type IProject,
} from "../../models/index.js";
import { recordAuditLog } from "../../utils/audit.js";
import { triggerWebRevalidation } from "../../utils/revalidate.js";

function assertProjectScope(user: AuthUser, project: { id: string; businessId: { toString(): string } }) {
  if (user.role === "super_admin" || user.role === "group_admin") {
    return;
  }
  if (
    user.role === "business_manager" &&
    !user.assignedBusinessIds.includes(project.businessId.toString())
  ) {
    throw new AppError(403, "FORBIDDEN", "You can only manage projects in your assigned division");
  }
  if (user.role === "project_manager" && !user.assignedProjectIds.includes(project.id)) {
    throw new AppError(403, "FORBIDDEN", "You can only manage your assigned projects");
  }
}

async function revalidateProjectSurfaces(project: IProject): Promise<void> {
  const [pillars, business] = await Promise.all([
    CorePillarModel.find({ _id: mongoose.trusted({ $in: project.corePillarIds }) })
      .select("slug")
      .lean(),
    BusinessModel.findById(project.businessId).select("slug").lean(),
  ]);

  const paths = [
    "/",
    "/projects",
    "/projects/completed",
    "/projects/ongoing",
    `/projects/${project.slug}`,
    ...pillars.map((p) => `/core-pillars/${p.slug}`),
    ...(business ? [`/businesses/${business.slug}`] : []),
  ];

  await triggerWebRevalidation(paths);
}

export async function getAdminDashboardSummary() {
  const [
    totalProjects,
    publishedProjects,
    ongoingProjects,
    completedProjects,
    newInquiries,
    totalInquiries,
    totalMedia,
    recentAuditLogs,
  ] = await Promise.all([
    ProjectModel.countDocuments(),
    ProjectModel.countDocuments({ publicationStatus: "published" }),
    ProjectModel.countDocuments({ status: "ongoing" }),
    ProjectModel.countDocuments({ status: "completed" }),
    InquiryModel.countDocuments({ status: "new" }),
    InquiryModel.countDocuments(),
    MediaModel.countDocuments(),
    AuditLogModel.find().sort({ createdAt: -1 }).limit(15).lean(),
  ]);

  return {
    metrics: {
      totalProjects,
      publishedProjects,
      ongoingProjects,
      completedProjects,
      newInquiries,
      totalInquiries,
      totalMedia,
    },
    recentAuditLogs,
  };
}

export async function listAdminProjects(
  user: AuthUser,
  query: { page: number; limit: number; status?: string; publicationStatus?: PublicationStatus; search?: string }
) {
  const filter: Record<string, unknown> = {};
  if (user.role === "business_manager") {
    filter.businessId = mongoose.trusted({ $in: user.assignedBusinessIds });
  } else if (user.role === "project_manager") {
    filter._id = mongoose.trusted({ $in: user.assignedProjectIds });
  }
  if (query.status) {
    filter.status = query.status;
  }
  if (query.publicationStatus) {
    filter.publicationStatus = query.publicationStatus;
  }
  if (query.search) {
    const escaped = query.search.replace(/[.*+?^${}()|[\]\\]/g, "\\$&");
    filter.$or = [{ title: { $regex: escaped, $options: "i" } }, { location: { $regex: escaped, $options: "i" } }];
  }

  const skip = (query.page - 1) * query.limit;
  const [items, total] = await Promise.all([
    ProjectModel.find(filter)
      .sort({ updatedAt: -1 })
      .skip(skip)
      .limit(query.limit)
      .populate("businessId", "name slug")
      .populate("corePillarIds", "name slug pillarNumber")
      .lean(),
    ProjectModel.countDocuments(filter),
  ]);

  return { items, total };
}

export async function createAdminProject(req: Request, payload: Record<string, unknown>) {
  const user = req.authUser!;
  if (
    user.role === "business_manager" &&
    !user.assignedBusinessIds.includes(String(payload.businessId))
  ) {
    throw new AppError(403, "FORBIDDEN", "Cannot create project outside assigned business division");
  }
  if (payload.publicationStatus === "published" && user.role === "content_editor") {
    throw new AppError(403, "FORBIDDEN", "Content editors must submit drafts for review");
  }

  const project = await ProjectModel.create({
    ...payload,
    createdBy: user.id,
    updatedBy: user.id,
  });

  await recordAuditLog({
    req,
    action: "project.create",
    entityType: "project",
    entityId: project.id,
    metadata: { slug: project.slug, publicationStatus: project.publicationStatus },
  });

  if (project.publicationStatus === "published") {
    await revalidateProjectSurfaces(project);
  }

  return project;
}

export async function updateAdminProject(
  req: Request,
  projectId: string,
  payload: Record<string, unknown>
) {
  const user = req.authUser!;
  const project = await ProjectModel.findById(projectId);
  if (!project) {
    throw new AppError(404, "NOT_FOUND", "Project not found");
  }
  assertProjectScope(user, project);

  if (payload.publicationStatus === "published" && user.role === "content_editor") {
    throw new AppError(403, "FORBIDDEN", "Content editors cannot publish projects directly");
  }

  Object.assign(project, payload, { updatedBy: user.id });
  await project.save();

  await recordAuditLog({
    req,
    action: "project.update",
    entityType: "project",
    entityId: project.id,
    metadata: { slug: project.slug, publicationStatus: project.publicationStatus },
  });

  if (project.publicationStatus === "published") {
    await revalidateProjectSurfaces(project);
  }

  return project;
}

export async function updateProjectPublicationStatus(
  req: Request,
  projectId: string,
  publicationStatus: PublicationStatus
) {
  const user = req.authUser!;
  const project = await ProjectModel.findById(projectId);
  if (!project) {
    throw new AppError(404, "NOT_FOUND", "Project not found");
  }
  assertProjectScope(user, project);

  const previousStatus = project.publicationStatus;
  project.publicationStatus = publicationStatus;
  project.updatedBy = user.id as unknown as IProject["updatedBy"];
  if (publicationStatus === "published") {
    project.lastVerifiedAt = new Date();
  }
  await project.save();

  await recordAuditLog({
    req,
    action: "project.publication_change",
    entityType: "project",
    entityId: project.id,
    metadata: { from: previousStatus, to: publicationStatus, slug: project.slug },
  });

  await revalidateProjectSurfaces(project);
  return project;
}

export async function deleteAdminProject(req: Request, projectId: string) {
  const project = await ProjectModel.findById(projectId);
  if (!project) {
    throw new AppError(404, "NOT_FOUND", "Project not found");
  }

  await ProjectModel.deleteOne({ _id: project._id });
  await ProjectUpdateModel.deleteMany({ projectId: project._id });

  await recordAuditLog({
    req,
    action: "project.delete",
    entityType: "project",
    entityId: projectId,
    metadata: { slug: project.slug },
  });

  await revalidateProjectSurfaces(project);
}

export async function createAdminProjectUpdate(
  req: Request,
  projectId: string,
  payload: Record<string, unknown>
) {
  const user = req.authUser!;
  const project = await ProjectModel.findById(projectId);
  if (!project) {
    throw new AppError(404, "NOT_FOUND", "Project not found");
  }
  assertProjectScope(user, project);

  const update = await ProjectUpdateModel.create({
    ...payload,
    projectId: project._id,
    createdBy: user.id,
  });

  await recordAuditLog({
    req,
    action: "projectUpdate.create",
    entityType: "projectUpdate",
    entityId: update.id,
    metadata: { projectId: project.id, stage: update.constructionStage },
  });

  if (update.publicationStatus === "published") {
    await triggerWebRevalidation([`/projects/${project.slug}`, "/projects/ongoing"]);
  }

  return update;
}

export function signAdminMediaUpload(folder: string) {
  if (!isCloudinaryConfigured()) {
    throw new AppError(503, "MEDIA_UNAVAILABLE", "Cloudinary is not configured");
  }
  return generateSignedUploadParams(folder);
}

export async function listAdminMedia(page: number, limit: number) {
  const skip = (page - 1) * limit;
  const [items, total] = await Promise.all([
    MediaModel.find().sort({ createdAt: -1 }).skip(skip).limit(limit).lean(),
    MediaModel.countDocuments(),
  ]);
  return { items, total };
}

export async function registerAdminMedia(req: Request, payload: Record<string, unknown>) {
  const media = await MediaModel.create({
    ...payload,
    uploadedBy: req.authUser?.id,
  });

  await recordAuditLog({
    req,
    action: "media.register",
    entityType: "media",
    entityId: media.id,
    metadata: { publicId: media.publicId },
  });

  return media;
}

export async function deleteAdminMedia(req: Request, mediaId: string) {
  const [usedInProject, usedInPillar, usedInBusiness] = await Promise.all([
    ProjectModel.exists({
      publicationStatus: "published",
      $or: [{ coverImageId: mediaId }, { galleryIds: mediaId }, { videoIds: mediaId }],
    }),
    CorePillarModel.exists({
      publicationStatus: "published",
      $or: [{ heroImageId: mediaId }, { heroVideoId: mediaId }, { galleryIds: mediaId }],
    }),
    BusinessModel.exists({ publicationStatus: "published", logoId: mediaId }),
  ]);

  if (usedInProject || usedInPillar || usedInBusiness) {
    throw new AppError(
      409,
      "MEDIA_IN_USE",
      "Cannot delete media asset currently referenced by published content"
    );
  }

  const deleted = await MediaModel.findByIdAndDelete(mediaId);
  if (!deleted) {
    throw new AppError(404, "NOT_FOUND", "Media asset not found");
  }

  await recordAuditLog({
    req,
    action: "media.delete",
    entityType: "media",
    entityId: mediaId,
    metadata: { publicId: deleted.publicId },
  });
}

export async function listAdminInquiries(page: number, limit: number, status?: string) {
  const filter: Record<string, unknown> = status ? { status } : {};
  const skip = (page - 1) * limit;
  const [items, total] = await Promise.all([
    InquiryModel.find(filter)
      .sort({ createdAt: -1 })
      .skip(skip)
      .limit(limit)
      .populate("corePillarId", "name slug")
      .populate("businessId", "name slug")
      .lean(),
    InquiryModel.countDocuments(filter),
  ]);
  return { items, total };
}

export async function updateAdminInquiry(
  req: Request,
  inquiryId: string,
  payload: { status?: string; assignedTo?: string; note?: string }
) {
  const inquiry = await InquiryModel.findById(inquiryId);
  if (!inquiry) {
    throw new AppError(404, "NOT_FOUND", "Inquiry not found");
  }

  if (payload.status) {
    inquiry.status = payload.status as typeof inquiry.status;
  }
  if (payload.assignedTo) {
    inquiry.assignedTo = payload.assignedTo as unknown as typeof inquiry.assignedTo;
  }
  if (payload.note) {
    inquiry.internalNotes.push({
      note: payload.note,
      authorId: req.authUser?.id as unknown as typeof inquiry.assignedTo,
      createdAt: new Date(),
    });
  }

  await inquiry.save();

  await recordAuditLog({
    req,
    action: "inquiry.update",
    entityType: "inquiry",
    entityId: inquiry.id,
    metadata: { status: inquiry.status },
  });

  return inquiry;
}

export async function updateAdminExperienceStat(
  req: Request,
  statId: string,
  payload: Record<string, unknown>
) {
  const stat = await ExperienceStatModel.findByIdAndUpdate(statId, payload, {
    returnDocument: "after",
  });
  if (!stat) {
    throw new AppError(404, "NOT_FOUND", "Experience statistic not found");
  }

  await recordAuditLog({
    req,
    action: "experienceStat.update",
    entityType: "experienceStat",
    entityId: stat.id,
    metadata: { key: stat.key, value: stat.value },
  });

  await triggerWebRevalidation(["/", "/experience"]);
  return stat;
}

export async function upsertAdminPage(req: Request, payload: Record<string, unknown>) {
  const page = await PageModel.findOneAndUpdate(
    { slug: String(payload.slug) },
    { ...payload, updatedBy: req.authUser?.id },
    { upsert: true, returnDocument: "after", runValidators: true }
  );

  if (!page) {
    throw new AppError(500, "PAGE_UPSERT_FAILED", "Failed to save CMS page");
  }

  await recordAuditLog({
    req,
    action: "page.upsert",
    entityType: "page",
    entityId: page.id,
    metadata: { slug: page.slug, publicationStatus: page.publicationStatus },
  });

  if (page.publicationStatus === "published") {
    await triggerWebRevalidation([`/${page.slug === "home" ? "" : page.slug}`]);
  }

  return page;
}

export async function listAuditLogs(page: number, limit: number) {
  const skip = (page - 1) * limit;
  const [items, total] = await Promise.all([
    AuditLogModel.find().sort({ createdAt: -1 }).skip(skip).limit(limit).lean(),
    AuditLogModel.countDocuments(),
  ]);
  return { items, total };
}
