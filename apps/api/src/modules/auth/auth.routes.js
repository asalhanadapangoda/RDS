import { Router } from 'express';
import { z } from 'zod';
import { loginSchema } from '@rds/shared';
import { optionalAuth, requireAuth, verifyCsrf } from '../../middleware/auth.js';
import { authLimiter } from '../../middleware/rateLimit.js';
import { validate } from '../../middleware/validate.js';
import { asyncHandler } from '../../utils/apiResponse.js';
import {
  changePasswordController,
  loginController,
  logoutController,
  meController,
  refreshController,
} from './auth.controller.js';

const router = Router();

const changePasswordSchema = z.object({
  currentPassword: z.string().min(8).max(128),
  newPassword: z
    .string()
    .min(10, 'New password must be at least 10 characters')
    .max(128)
    .regex(/[A-Z]/, 'Must contain uppercase letter')
    .regex(/[a-z]/, 'Must contain lowercase letter')
    .regex(/[0-9]/, 'Must contain number'),
});

router.post('/login', authLimiter, validate({ body: loginSchema }), asyncHandler(loginController));
router.post('/refresh', authLimiter, asyncHandler(refreshController));
router.post('/logout', optionalAuth, asyncHandler(logoutController));
router.get('/me', requireAuth, asyncHandler(meController));
router.post(
  '/change-password',
  requireAuth,
  verifyCsrf,
  validate({ body: changePasswordSchema }),
  asyncHandler(changePasswordController)
);

export default router;
