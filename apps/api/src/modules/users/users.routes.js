import { Router } from 'express';
import bcrypt from 'bcryptjs';
import { USER_ROLES, createUserSchema, updateUserSchema } from '@rds/shared';
import { User } from '../../models/index.js';
import { requireAuth, requireRoles, verifyCsrf } from '../../middleware/auth.js';
import { validate } from '../../middleware/validate.js';
import { AppError, asyncHandler, sendCreated, sendSuccess } from '../../utils/apiResponse.js';
import { recordAuditLog } from '../../utils/audit.js';

const router = Router();

router.use(requireAuth, requireRoles(USER_ROLES.SUPER_ADMIN));

router.get(
  '/',
  asyncHandler(async (_req, res) => {
    const users = await User.find({}).sort({ createdAt: -1 }).lean();
    return sendSuccess(res, users);
  })
);

router.post(
  '/',
  verifyCsrf,
  validate({ body: createUserSchema }),
  asyncHandler(async (req, res) => {
    const exists = await User.exists({ email: req.body.email.toLowerCase() });
    if (exists) {
      throw new AppError('A user with this email already exists.', 409, 'EMAIL_EXISTS');
    }

    const passwordHash = await bcrypt.hash(req.body.password, 12);
    const created = await User.create({
      name: req.body.name,
      email: req.body.email.toLowerCase(),
      passwordHash,
      role: req.body.role,
      isActive: req.body.isActive,
    });

    await recordAuditLog({
      req,
      action: 'user.create',
      resourceType: 'User',
      resourceId: created._id,
      summary: `Created admin user ${created.email} (${created.role})`,
    });

    return sendCreated(res, created.toJSON());
  })
);

router.put(
  '/:id',
  verifyCsrf,
  validate({ body: updateUserSchema }),
  asyncHandler(async (req, res) => {
    const user = await User.findById(req.params.id).select('+refreshTokens');
    if (!user) throw new AppError('User not found.', 404, 'NOT_FOUND');

    if (user._id.toString() === req.user.id && req.body.isActive === false) {
      throw new AppError('You cannot deactivate your own active account.', 400, 'SELF_DEACTIVATE');
    }

    if (req.body.name !== undefined) user.name = req.body.name;
    if (req.body.role !== undefined) user.role = req.body.role;
    if (req.body.isActive !== undefined) {
      user.isActive = req.body.isActive;
      if (!req.body.isActive) user.refreshTokens = [];
    }
    if (req.body.password) {
      user.passwordHash = await bcrypt.hash(req.body.password, 12);
      user.refreshTokens = [];
    }
    await user.save();

    await recordAuditLog({
      req,
      action: 'user.update',
      resourceType: 'User',
      resourceId: user._id,
      summary: `Updated admin user ${user.email} (${user.role}, active=${user.isActive})`,
    });

    return sendSuccess(res, user.toJSON());
  })
);

export default router;
