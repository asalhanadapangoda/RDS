import { v2 as cloudinary } from "cloudinary";
import { env } from "./env.js";

const configured = Boolean(
  env.CLOUDINARY_CLOUD_NAME && env.CLOUDINARY_API_KEY && env.CLOUDINARY_API_SECRET
);

if (configured) {
  cloudinary.config({
    cloud_name: env.CLOUDINARY_CLOUD_NAME,
    api_key: env.CLOUDINARY_API_KEY,
    api_secret: env.CLOUDINARY_API_SECRET,
    secure: true,
  });
}

export function isCloudinaryConfigured(): boolean {
  return configured;
}

export function generateSignedUploadParams(folder: string): {
  timestamp: number;
  signature: string;
  folder: string;
  cloudName: string;
  apiKey: string;
} {
  if (!configured || !env.CLOUDINARY_CLOUD_NAME || !env.CLOUDINARY_API_KEY || !env.CLOUDINARY_API_SECRET) {
    throw new Error("Cloudinary is not configured");
  }

  const timestamp = Math.round(Date.now() / 1000);
  const safeFolder = `rds-group/${folder.replace(/[^a-zA-Z0-9/_-]/g, "")}`;
  const signature = cloudinary.utils.api_sign_request(
    { timestamp, folder: safeFolder },
    env.CLOUDINARY_API_SECRET
  );

  return {
    timestamp,
    signature,
    folder: safeFolder,
    cloudName: env.CLOUDINARY_CLOUD_NAME,
    apiKey: env.CLOUDINARY_API_KEY,
  };
}

export function buildOptimizedUrl(
  publicId: string,
  options?: { width?: number; height?: number; crop?: string }
): string {
  return cloudinary.url(publicId, {
    secure: true,
    fetch_format: "auto",
    quality: "auto",
    ...(options?.width ? { width: options.width } : {}),
    ...(options?.height ? { height: options.height } : {}),
    ...(options?.crop ? { crop: options.crop } : {}),
  });
}

export { cloudinary };
