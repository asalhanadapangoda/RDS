import { paginationQuerySchema, projectFilterQuerySchema, slugSchema } from "@rds/validation";
import { Router } from "express";
import { z } from "zod";
import { validateRequest } from "../../middleware/validate.js";
import {
  getArticleBySlugHandler,
  getArticlesHandler,
  getBusinessBySlugHandler,
  getBusinessesHandler,
  getCorePillarBySlugHandler,
  getCorePillarsHandler,
  getExperienceHandler,
  getIndustriesHandler,
  getPageBySlugHandler,
  getProjectBySlugHandler,
  getProjectsHandler,
  getProjectUpdatesHandler,
  getServicesHandler,
  searchHandler,
} from "./public.controller.js";

const slugParamSchema = z.object({ slug: slugSchema });
const searchQuerySchema = z.object({ q: z.string().trim().max(120).default("") });

export const publicRouter = Router();

publicRouter.get("/businesses", getBusinessesHandler);
publicRouter.get(
  "/businesses/:slug",
  validateRequest({ params: slugParamSchema }),
  getBusinessBySlugHandler
);

publicRouter.get("/core-pillars", getCorePillarsHandler);
publicRouter.get(
  "/core-pillars/:slug",
  validateRequest({ params: slugParamSchema }),
  getCorePillarBySlugHandler
);

publicRouter.get(
  "/projects",
  validateRequest({ query: projectFilterQuerySchema }),
  getProjectsHandler
);
publicRouter.get(
  "/projects/:slug",
  validateRequest({ params: slugParamSchema }),
  getProjectBySlugHandler
);
publicRouter.get(
  "/projects/:slug/updates",
  validateRequest({ params: slugParamSchema }),
  getProjectUpdatesHandler
);

publicRouter.get("/industries", getIndustriesHandler);
publicRouter.get("/services", getServicesHandler);
publicRouter.get("/experience", getExperienceHandler);

publicRouter.get(
  "/pages/:slug",
  validateRequest({ params: slugParamSchema }),
  getPageBySlugHandler
);

publicRouter.get(
  "/articles",
  validateRequest({ query: paginationQuerySchema }),
  getArticlesHandler
);
publicRouter.get(
  "/articles/:slug",
  validateRequest({ params: slugParamSchema }),
  getArticleBySlugHandler
);

publicRouter.get("/search", validateRequest({ query: searchQuerySchema }), searchHandler);
