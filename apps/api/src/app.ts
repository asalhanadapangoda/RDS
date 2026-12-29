import compression from "compression";
import cookieParser from "cookie-parser";
import cors from "cors";
import express, { type Express } from "express";
import { rateLimit } from "express-rate-limit";
import helmet from "helmet";
import { pinoHttp } from "pino-http";
import swaggerUi from "swagger-ui-express";
import { isDatabaseReady } from "./config/database.js";
import { corsOrigins, env } from "./config/env.js";
import { logger } from "./config/logger.js";
import { openApiSpec } from "./config/openapi.js";
import { errorHandler, notFoundHandler } from "./middleware/error-handler.js";
import { requestIdMiddleware } from "./middleware/request-id.js";
import { adminRouter } from "./modules/admin/admin.routes.js";
import { authRouter } from "./modules/auth/auth.routes.js";
import { inquiryPublicRouter } from "./modules/inquiries/inquiry.routes.js";
import { publicRouter } from "./modules/public/public.routes.js";

export function createApp(): Express {
  const app = express();

  app.disable("x-powered-by");
  app.set("trust proxy", 1);

  app.use(requestIdMiddleware);
  app.use(
    pinoHttp({
      logger,
      genReqId: (req) => (req as express.Request).requestId,
    })
  );

  app.use(
    helmet({
      crossOriginResourcePolicy: { policy: "cross-origin" },
    })
  );

  app.use(
    cors({
      origin(origin, callback) {
        if (!origin || corsOrigins.includes(origin)) {
          callback(null, true);
          return;
        }
        callback(new Error("CORS origin not allowed"));
      },
      credentials: true,
      methods: ["GET", "POST", "PUT", "PATCH", "DELETE", "OPTIONS"],
      allowedHeaders: ["Content-Type", "Authorization", "x-request-id", "x-csrf-token"],
    })
  );

  app.use(compression());
  app.use(cookieParser());
  app.use(express.json({ limit: "1mb" }));
  app.use(express.urlencoded({ extended: false, limit: "1mb" }));

  const globalRateLimiter = rateLimit({
    windowMs: 15 * 60 * 1000,
    max: env.NODE_ENV === "test" ? 1000 : 300,
    standardHeaders: "draft-8",
    legacyHeaders: false,
    message: {
      success: false,
      error: {
        code: "RATE_LIMIT_EXCEEDED",
        message: "Too many requests. Please try again later.",
      },
    },
  });
  app.use("/api", globalRateLimiter);

  app.get("/health", (req, res) => {
    res.status(200).json({
      success: true,
      data: {
        status: "ok",
        service: "rds-group-api",
        timestamp: new Date().toISOString(),
      },
      requestId: req.requestId,
    });
  });

  app.get("/ready", (req, res) => {
    const dbReady = isDatabaseReady();
    res.status(dbReady ? 200 : 503).json({
      success: dbReady,
      data: {
        status: dbReady ? "ready" : "degraded",
        database: dbReady ? "connected" : "disconnected",
      },
      requestId: req.requestId,
    });
  });

  if (env.NODE_ENV !== "production") {
    app.use("/api/v1/docs", swaggerUi.serve, swaggerUi.setup(openApiSpec));
  }

  const v1Router = express.Router();
  v1Router.get("/", (req, res) => {
    res.status(200).json({
      success: true,
      data: {
        name: "RDS Group API",
        version: "v1",
      },
      requestId: req.requestId,
    });
  });

  v1Router.use("/auth", (_req, res, next) => {
    res.setHeader("Cache-Control", "private, no-store");
    next();
  }, authRouter);

  v1Router.use("/admin", (req, res, next) => {
    res.setHeader("Cache-Control", "private, no-store");
    const method = req.method.toUpperCase();
    if (["POST", "PUT", "PATCH", "DELETE"].includes(method)) {
      const origin = req.header("origin");
      if (origin && !corsOrigins.includes(origin)) {
        res.status(403).json({
          success: false,
          error: { code: "CSRF_ORIGIN_MISMATCH", message: "Cross-origin state-changing request blocked" },
          requestId: req.requestId,
        });
        return;
      }
    }
    next();
  }, adminRouter);

  v1Router.use((req, res, next) => {
    if (req.method === "GET") {
      res.setHeader("Cache-Control", "public, max-age=60, stale-while-revalidate=300");
    }
    next();
  }, publicRouter);

  v1Router.use(inquiryPublicRouter);

  app.use("/api/v1", v1Router);

  app.use(notFoundHandler);
  app.use(errorHandler);

  return app;
}
