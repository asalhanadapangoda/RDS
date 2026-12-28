import type { CookieOptions, NextFunction, Request, Response } from "express";
import { env } from "../../config/env.js";
import { AppError } from "../../middleware/error-handler.js";
import { UserModel } from "../../models/index.js";
import {
  confirmPasswordReset,
  loginWithEmailPassword,
  requestPasswordReset,
  revokeRefreshToken,
  rotateRefreshToken,
} from "./auth.service.js";

function getCookieOptions(maxAgeMs: number): CookieOptions {
  return {
    httpOnly: true,
    secure: env.NODE_ENV === "production",
    sameSite: "lax",
    path: "/",
    maxAge: maxAgeMs,
  };
}

export async function loginHandler(
  req: Request,
  res: Response,
  next: NextFunction
): Promise<void> {
  try {
    const { email, password } = req.body as { email: string; password: string };
    const { accessToken, refreshToken, user } = await loginWithEmailPassword(email, password, req);

    res.cookie("rds_access_token", accessToken, getCookieOptions(15 * 60 * 1000));
    res.cookie("rds_refresh_token", refreshToken, getCookieOptions(7 * 24 * 60 * 60 * 1000));

    res.status(200).json({
      success: true,
      data: { user },
      requestId: req.requestId,
    });
  } catch (err) {
    next(err);
  }
}

export async function refreshHandler(
  req: Request,
  res: Response,
  next: NextFunction
): Promise<void> {
  try {
    const rawRefreshToken = req.cookies?.rds_refresh_token as string | undefined;
    if (!rawRefreshToken) {
      throw new AppError(401, "UNAUTHORIZED", "Refresh token missing");
    }

    const { accessToken, refreshToken, user } = await rotateRefreshToken(rawRefreshToken, req);
    res.cookie("rds_access_token", accessToken, getCookieOptions(15 * 60 * 1000));
    res.cookie("rds_refresh_token", refreshToken, getCookieOptions(7 * 24 * 60 * 60 * 1000));

    res.status(200).json({
      success: true,
      data: { user },
      requestId: req.requestId,
    });
  } catch (err) {
    next(err);
  }
}

export async function logoutHandler(
  req: Request,
  res: Response,
  next: NextFunction
): Promise<void> {
  try {
    const rawRefreshToken = req.cookies?.rds_refresh_token as string | undefined;
    await revokeRefreshToken(rawRefreshToken, req);

    res.clearCookie("rds_access_token", { path: "/" });
    res.clearCookie("rds_refresh_token", { path: "/" });

    res.status(200).json({
      success: true,
      data: { message: "Logged out successfully" },
      requestId: req.requestId,
    });
  } catch (err) {
    next(err);
  }
}

export async function meHandler(req: Request, res: Response, next: NextFunction): Promise<void> {
  try {
    if (!req.authUser) {
      throw new AppError(401, "UNAUTHORIZED", "Authentication required");
    }

    const user = await UserModel.findById(req.authUser.id).lean();
    if (!user) {
      throw new AppError(404, "NOT_FOUND", "User not found");
    }

    res.status(200).json({
      success: true,
      data: {
        id: user._id.toString(),
        email: user.email,
        fullName: user.fullName,
        role: user.role,
        assignedBusinessIds: user.assignedBusinessIds,
        assignedProjectIds: user.assignedProjectIds,
        mfaEnabled: user.mfaEnabled,
      },
      requestId: req.requestId,
    });
  } catch (err) {
    next(err);
  }
}

export async function forgotPasswordHandler(
  req: Request,
  res: Response,
  next: NextFunction
): Promise<void> {
  try {
    const { email } = req.body as { email: string };
    await requestPasswordReset(email, req);
    res.status(200).json({
      success: true,
      data: { message: "If an account exists for that email, a reset link has been sent." },
      requestId: req.requestId,
    });
  } catch (err) {
    next(err);
  }
}

export async function resetPasswordHandler(
  req: Request,
  res: Response,
  next: NextFunction
): Promise<void> {
  try {
    const { token, newPassword } = req.body as { token: string; newPassword: string };
    await confirmPasswordReset(token, newPassword, req);
    res.status(200).json({
      success: true,
      data: { message: "Password updated successfully. Please sign in again." },
      requestId: req.requestId,
    });
  } catch (err) {
    next(err);
  }
}
