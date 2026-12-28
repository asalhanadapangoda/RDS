import type { ProjectFilterQuery } from "@rds/validation";
import type { NextFunction, Request, Response } from "express";
import {
  getExperienceBundle,
  getPublishedArticleBySlug,
  getPublishedBusinessBySlug,
  getPublishedCorePillarBySlug,
  getPublishedPageBySlug,
  getPublishedProjectBySlug,
  getPublishedProjectUpdates,
  globalPublicSearch,
  listPublishedArticles,
  listPublishedBusinesses,
  listPublishedCorePillars,
  listPublishedIndustries,
  listPublishedProjects,
  listPublishedServices,
} from "./public.service.js";

export async function getBusinessesHandler(req: Request, res: Response, next: NextFunction) {
  try {
    const data = await listPublishedBusinesses();
    res.status(200).json({ success: true, data, requestId: req.requestId });
  } catch (err) {
    next(err);
  }
}

export async function getBusinessBySlugHandler(req: Request, res: Response, next: NextFunction) {
  try {
    const { slug } = res.locals.params as { slug: string };
    const data = await getPublishedBusinessBySlug(slug);
    res.status(200).json({ success: true, data, requestId: req.requestId });
  } catch (err) {
    next(err);
  }
}

export async function getCorePillarsHandler(req: Request, res: Response, next: NextFunction) {
  try {
    const data = await listPublishedCorePillars();
    res.status(200).json({ success: true, data, requestId: req.requestId });
  } catch (err) {
    next(err);
  }
}

export async function getCorePillarBySlugHandler(req: Request, res: Response, next: NextFunction) {
  try {
    const { slug } = res.locals.params as { slug: string };
    const data = await getPublishedCorePillarBySlug(slug);
    res.status(200).json({ success: true, data, requestId: req.requestId });
  } catch (err) {
    next(err);
  }
}

export async function getProjectsHandler(req: Request, res: Response, next: NextFunction) {
  try {
    const query = res.locals.query as ProjectFilterQuery;
    const { items, total } = await listPublishedProjects(query);
    res.status(200).json({
      success: true,
      data: items,
      pagination: {
        page: query.page,
        limit: query.limit,
        total,
        totalPages: Math.max(1, Math.ceil(total / query.limit)),
      },
      requestId: req.requestId,
    });
  } catch (err) {
    next(err);
  }
}

export async function getProjectBySlugHandler(req: Request, res: Response, next: NextFunction) {
  try {
    const { slug } = res.locals.params as { slug: string };
    const data = await getPublishedProjectBySlug(slug);
    res.status(200).json({ success: true, data, requestId: req.requestId });
  } catch (err) {
    next(err);
  }
}

export async function getProjectUpdatesHandler(req: Request, res: Response, next: NextFunction) {
  try {
    const { slug } = res.locals.params as { slug: string };
    const data = await getPublishedProjectUpdates(slug);
    res.status(200).json({ success: true, data, requestId: req.requestId });
  } catch (err) {
    next(err);
  }
}

export async function getIndustriesHandler(req: Request, res: Response, next: NextFunction) {
  try {
    const data = await listPublishedIndustries();
    res.status(200).json({ success: true, data, requestId: req.requestId });
  } catch (err) {
    next(err);
  }
}

export async function getServicesHandler(req: Request, res: Response, next: NextFunction) {
  try {
    const data = await listPublishedServices();
    res.status(200).json({ success: true, data, requestId: req.requestId });
  } catch (err) {
    next(err);
  }
}

export async function getExperienceHandler(req: Request, res: Response, next: NextFunction) {
  try {
    const data = await getExperienceBundle();
    res.status(200).json({ success: true, data, requestId: req.requestId });
  } catch (err) {
    next(err);
  }
}

export async function getPageBySlugHandler(req: Request, res: Response, next: NextFunction) {
  try {
    const { slug } = res.locals.params as { slug: string };
    const data = await getPublishedPageBySlug(slug);
    res.status(200).json({ success: true, data, requestId: req.requestId });
  } catch (err) {
    next(err);
  }
}

export async function getArticlesHandler(req: Request, res: Response, next: NextFunction) {
  try {
    const { page, limit } = res.locals.query as { page: number; limit: number };
    const { items, total } = await listPublishedArticles(page, limit);
    res.status(200).json({
      success: true,
      data: items,
      pagination: {
        page,
        limit,
        total,
        totalPages: Math.max(1, Math.ceil(total / limit)),
      },
      requestId: req.requestId,
    });
  } catch (err) {
    next(err);
  }
}

export async function getArticleBySlugHandler(req: Request, res: Response, next: NextFunction) {
  try {
    const { slug } = res.locals.params as { slug: string };
    const data = await getPublishedArticleBySlug(slug);
    res.status(200).json({ success: true, data, requestId: req.requestId });
  } catch (err) {
    next(err);
  }
}

export async function searchHandler(req: Request, res: Response, next: NextFunction) {
  try {
    const { q } = res.locals.query as { q: string };
    const data = await globalPublicSearch(q);
    res.status(200).json({ success: true, data, requestId: req.requestId });
  } catch (err) {
    next(err);
  }
}
