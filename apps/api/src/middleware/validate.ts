import type { NextFunction, Request, Response } from "express";
import type { ZodType } from "zod";

interface ValidationSchemas {
  body?: ZodType;
  query?: ZodType;
  params?: ZodType;
}

function stripMongoOperators(value: unknown): unknown {
  if (Array.isArray(value)) {
    return value.map(stripMongoOperators);
  }
  if (value !== null && typeof value === "object") {
    const clean: Record<string, unknown> = {};
    for (const [key, val] of Object.entries(value)) {
      if (key.startsWith("$") || key.includes(".")) {
        continue;
      }
      clean[key] = stripMongoOperators(val);
    }
    return clean;
  }
  return value;
}

export function validateRequest(schemas: ValidationSchemas) {
  return (req: Request, res: Response, next: NextFunction): void => {
    try {
      if (schemas.body) {
        req.body = schemas.body.parse(stripMongoOperators(req.body));
      }
      if (schemas.params) {
        const parsedParams = schemas.params.parse(req.params);
        res.locals.params = parsedParams;
      }
      if (schemas.query) {
        const parsedQuery = schemas.query.parse(req.query);
        res.locals.query = parsedQuery;
      }
      next();
    } catch (error) {
      next(error);
    }
  };
}
