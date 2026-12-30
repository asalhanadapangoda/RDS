import { AppError } from '../utils/apiResponse.js';
import { sanitizeMongoPayload } from '../utils/sanitize.js';

export function sanitizeRequestMiddleware(req, _res, next) {
  if (req.body && typeof req.body === 'object') {
    req.body = sanitizeMongoPayload(req.body);
  }
  if (req.params && typeof req.params === 'object') {
    const cleanParams = sanitizeMongoPayload(req.params);
    for (const key of Object.keys(req.params)) {
      if (!(key in cleanParams)) delete req.params[key];
      else req.params[key] = cleanParams[key];
    }
  }
  next();
}

export function validate({ body, query, params } = {}) {
  return (req, _res, next) => {
    try {
      if (body) {
        const result = body.safeParse(req.body);
        if (!result.success) {
          throw new AppError(
            'Validation failed for request body.',
            400,
            'VALIDATION_ERROR',
            result.error.flatten().fieldErrors
          );
        }
        req.body = result.data;
      }
      if (query) {
        const result = query.safeParse(req.query);
        if (!result.success) {
          throw new AppError(
            'Validation failed for query parameters.',
            400,
            'VALIDATION_ERROR',
            result.error.flatten().fieldErrors
          );
        }
        req.validatedQuery = result.data;
      }
      if (params) {
        const result = params.safeParse(req.params);
        if (!result.success) {
          throw new AppError(
            'Validation failed for URL parameters.',
            400,
            'VALIDATION_ERROR',
            result.error.flatten().fieldErrors
          );
        }
        req.params = result.data;
      }
      next();
    } catch (err) {
      next(err);
    }
  };
}
