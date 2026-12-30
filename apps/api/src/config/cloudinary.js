import { v2 as cloudinary } from 'cloudinary';
import env from './env.js';

if (env.cloudinaryConfigured) {
  cloudinary.config({
    cloud_name: env.CLOUDINARY_CLOUD_NAME,
    api_key: env.CLOUDINARY_API_KEY,
    api_secret: env.CLOUDINARY_API_SECRET,
    secure: true,
  });
}

export function sanitizeFolder(subFolder = 'general') {
  const clean = String(subFolder)
    .toLowerCase()
    .replace(/[^a-z0-9/_-]/g, '')
    .replace(/\.\./g, '')
    .replace(/^\/+|\/+$/g, '');
  return clean ? `${env.CLOUDINARY_BASE_FOLDER}/${clean}` : env.CLOUDINARY_BASE_FOLDER;
}

export function generateSignedUploadParams({
  folder = 'general',
  resourceType = 'image',
  publicId,
} = {}) {
  if (!env.cloudinaryConfigured) {
    return {
      configured: false,
      cloudName: env.CLOUDINARY_CLOUD_NAME || null,
      folder: sanitizeFolder(folder),
      resourceType,
    };
  }

  const timestamp = Math.round(Date.now() / 1000);
  const targetFolder = sanitizeFolder(folder);
  const paramsToSign = {
    folder: targetFolder,
    timestamp,
    ...(publicId ? { public_id: publicId } : {}),
  };

  const signature = cloudinary.utils.api_sign_request(paramsToSign, env.CLOUDINARY_API_SECRET);

  return {
    configured: true,
    cloudName: env.CLOUDINARY_CLOUD_NAME,
    apiKey: env.CLOUDINARY_API_KEY,
    timestamp,
    signature,
    folder: targetFolder,
    resourceType,
    uploadUrl: `https://api.cloudinary.com/v1_1/${env.CLOUDINARY_CLOUD_NAME}/${resourceType}/upload`,
  };
}

export async function uploadBufferToCloudinary(buffer, options = {}) {
  if (env.isTest || !env.cloudinaryConfigured) {
    return null;
  }

  const { folder = 'enquiries', resourceType = 'auto', filename } = options;

  return new Promise((resolve, reject) => {
    const stream = cloudinary.uploader.upload_stream(
      {
        folder: sanitizeFolder(folder),
        resource_type: resourceType,
        use_filename: Boolean(filename),
        unique_filename: true,
        filename_override: filename,
      },
      (error, result) => {
        if (error) return reject(error);
        return resolve(result);
      }
    );
    stream.end(buffer);
  });
}

export async function deleteCloudinaryAsset(publicId, resourceType = 'image') {
  if (env.isTest || !env.cloudinaryConfigured || !publicId) {
    return { skipped: true };
  }
  return cloudinary.uploader.destroy(publicId, { resource_type: resourceType });
}

export default cloudinary;
