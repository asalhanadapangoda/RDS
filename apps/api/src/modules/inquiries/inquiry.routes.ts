import { createInquirySchema, type CreateInquiryInput } from "@rds/validation";
import { Router, type NextFunction, type Request, type Response } from "express";
import { rateLimit } from "express-rate-limit";
import { env } from "../../config/env.js";
import { validateRequest } from "../../middleware/validate.js";
import { createPublicInquiry } from "./inquiry.service.js";

const inquiryRateLimiter = rateLimit({
  windowMs: 60 * 60 * 1000,
  max: env.NODE_ENV === "test" ? 100 : 10,
  standardHeaders: "draft-8",
  legacyHeaders: false,
  message: {
    success: false,
    error: {
      code: "RATE_LIMIT_EXCEEDED",
      message: "Too many inquiry submissions. Please try again later.",
    },
  },
});

export const inquiryPublicRouter = Router();

inquiryPublicRouter.post(
  "/inquiries",
  inquiryRateLimiter,
  validateRequest({ body: createInquirySchema }),
  async (req: Request, res: Response, next: NextFunction) => {
    try {
      const data = await createPublicInquiry(req.body as CreateInquiryInput, req.ip);
      res.status(201).json({
        success: true,
        data,
        requestId: req.requestId,
      });
    } catch (err) {
      next(err);
    }
  }
);
