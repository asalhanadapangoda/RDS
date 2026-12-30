import { ROLE_PERMISSIONS } from '@rds/shared';
import { REFRESH_COOKIE_NAME } from '../../middleware/auth.js';
import { sendSuccess } from '../../utils/apiResponse.js';
import {
  changeUserPassword,
  clearAuthCookies,
  loginUser,
  logoutUser,
  rotateRefreshToken,
  setAuthCookies,
} from './auth.service.js';

export async function loginController(req, res) {
  const { user, accessToken, refreshToken } = await loginUser({
    email: req.body.email,
    password: req.body.password,
    req,
  });
  const csrfToken = setAuthCookies(res, { accessToken, refreshToken });
  return sendSuccess(res, { user, csrfToken });
}

export async function refreshController(req, res) {
  const incomingRefreshToken = req.cookies?.[REFRESH_COOKIE_NAME];
  const { user, accessToken, refreshToken } = await rotateRefreshToken({
    incomingRefreshToken,
    req,
  });
  const csrfToken = setAuthCookies(res, { accessToken, refreshToken });
  return sendSuccess(res, { user, csrfToken });
}

export async function logoutController(req, res) {
  const incomingRefreshToken = req.cookies?.[REFRESH_COOKIE_NAME];
  await logoutUser({ incomingRefreshToken, req });
  clearAuthCookies(res);
  return sendSuccess(res, { loggedOut: true });
}

export async function meController(req, res) {
  return sendSuccess(res, {
    user: {
      ...req.user,
      permissions: ROLE_PERMISSIONS[req.user.role] || [],
    },
  });
}

export async function changePasswordController(req, res) {
  await changeUserPassword({
    userId: req.user.id,
    currentPassword: req.body.currentPassword,
    newPassword: req.body.newPassword,
    req,
  });
  clearAuthCookies(res);
  return sendSuccess(res, { changed: true });
}
