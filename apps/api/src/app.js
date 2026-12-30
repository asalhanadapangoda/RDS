import compression from 'compression';
import cookieParser from 'cookie-parser';
import cors from 'cors';
import express from 'express';
import helmet from 'helmet';
import swaggerUi from 'swagger-ui-express';
import env from './config/env.js';
import { isDatabaseConnected } from './config/database.js';
import { httpLogger } from './config/logger.js';
import openApiSpec from './config/openapi.js';
import { errorHandler, notFoundHandler } from './middleware/errorHandler.js';
import { apiLimiter } from './middleware/rateLimit.js';
import { requestIdMiddleware } from './middleware/requestId.js';
import { sanitizeRequestMiddleware } from './middleware/validate.js';
import auditLogsRouter from './modules/auditLogs/auditLogs.routes.js';
import authRouter from './modules/auth/auth.routes.js';
import certificationsRouter from './modules/certifications/certifications.routes.js';
import companiesRouter from './modules/companies/companies.routes.js';
import enquiriesRouter from './modules/enquiries/enquiries.routes.js';
import facilitiesRouter from './modules/facilities/facilities.routes.js';
import insightsRouter from './modules/insights/insights.routes.js';
import mediaRouter from './modules/media/media.routes.js';
import projectsRouter from './modules/projects/projects.routes.js';
import servicesRouter from './modules/services/services.routes.js';
import settingsRouter from './modules/settings/settings.routes.js';
import teamRouter from './modules/team/team.routes.js';
import testimonialsRouter from './modules/testimonials/testimonials.routes.js';
import usersRouter from './modules/users/users.routes.js';
import { AppError } from './utils/apiResponse.js';

export function createApp() {
  const app = express();

  app.set('trust proxy', 1);
  app.disable('x-powered-by');

  app.use(requestIdMiddleware);
  app.use(httpLogger);

  app.use(
    helmet({
      crossOriginResourcePolicy: { policy: 'cross-origin' },
      contentSecurityPolicy: env.isProduction ? undefined : false,
    })
  );

  app.use(
    cors({
      origin(origin, callback) {
        // Allow server-to-server / curl / same-origin requests without Origin header
        if (!origin) return callback(null, true);
        if (env.corsOrigins.includes(origin)) {
          return callback(null, true);
        }
        return callback(new AppError('Origin not allowed by CORS policy.', 403, 'CORS_FORBIDDEN'));
      },
      credentials: true,
      methods: ['GET', 'POST', 'PUT', 'PATCH', 'DELETE', 'OPTIONS'],
      allowedHeaders: ['Content-Type', 'Authorization', 'X-CSRF-Token', 'X-Request-Id'],
    })
  );

  app.use(compression());
  app.use(cookieParser());
  app.use(express.json({ limit: '2mb' }));
  app.use(express.urlencoded({ extended: true, limit: '2mb' }));
  app.use(sanitizeRequestMiddleware);

  // Health & Readiness probes
  app.get('/health', (req, res) => {
    res.status(200).json({
      status: 'ok',
      service: env.APP_NAME,
      timestamp: new Date().toISOString(),
      requestId: req.requestId,
    });
  });

  app.get('/ready', (req, res) => {
    const connected = isDatabaseConnected();
    res.status(connected ? 200 : 503).json({
      status: connected ? 'ready' : 'unavailable',
      database: connected ? 'connected' : 'disconnected',
      cloudinaryConfigured: env.cloudinaryConfigured,
      smtpConfigured: env.smtpConfigured,
      requestId: req.requestId,
    });
  });

  // OpenAPI documentation
  app.get('/api/docs.json', (_req, res) => res.json(openApiSpec));
  app.use('/api/docs', swaggerUi.serve, swaggerUi.setup(openApiSpec));

  // REST API v1 routes
  app.use('/api/v1', apiLimiter);
  app.use('/api/v1/auth', authRouter);
  app.use('/api/v1/companies', companiesRouter);
  app.use('/api/v1/services', servicesRouter);
  app.use('/api/v1/projects', projectsRouter);
  app.use('/api/v1/facilities', facilitiesRouter);
  app.use('/api/v1/media', mediaRouter);
  app.use('/api/v1/enquiries', enquiriesRouter);
  app.use('/api/v1/insights', insightsRouter);
  app.use('/api/v1/team', teamRouter);
  app.use('/api/v1/testimonials', testimonialsRouter);
  app.use('/api/v1/certifications', certificationsRouter);
  app.use('/api/v1/settings', settingsRouter);
  app.use('/api/v1/admin/users', usersRouter);
  app.use('/api/v1/audit-logs', auditLogsRouter);

  app.use(notFoundHandler);
  app.use(errorHandler);

  return app;
}

export default createApp;
