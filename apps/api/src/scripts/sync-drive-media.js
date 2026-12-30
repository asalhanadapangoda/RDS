/**
 * Syncs verified project photography and videos from data/rds-projects-drive.json
 * into Cloudinary (under rds-group/projects/<slug>) and links Media records to Projects.
 *
 * Usage:
 *   1. Download desired Drive assets locally into tmp/drive-media/<slug>/ using `gdrive readonly download <fileId>`
 *   2. Configure CLOUDINARY_* and MONGODB_URI in apps/api/.env
 *   3. Run: pnpm --filter @rds/api sync:media
 */
import fs from 'node:fs/promises';
import path from 'node:path';
import { fileURLToPath } from 'node:url';
import { connectDatabase, disconnectDatabase } from '../config/database.js';
import { uploadBufferToCloudinary } from '../config/cloudinary.js';
import env from '../config/env.js';
import { Media, Project } from '../models/index.js';

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);
const ROOT_DIR = path.resolve(__dirname, '../../../..');

async function run() {
  if (!env.cloudinaryConfigured) {
    console.error('Cloudinary credentials are not configured in apps/api/.env.');
    process.exit(1);
  }

  const catalogRaw = await fs.readFile(path.join(ROOT_DIR, 'data/rds-projects-drive.json'), 'utf8');
  const catalog = JSON.parse(catalogRaw);
  const localMediaRoot = path.join(ROOT_DIR, 'tmp/drive-media');

  await connectDatabase();

  let uploadedCount = 0;
  for (const driveProj of catalog.projects) {
    const folderPath = path.join(localMediaRoot, driveProj.slug);
    let files;
    try {
      files = await fs.readdir(folderPath);
    } catch {
      continue;
    }

    const project = await Project.findOne({ driveProjectSlugs: driveProj.slug });
    const galleryIds = [];
    const videoIds = [];

    for (const fileName of files) {
      const fullPath = path.join(folderPath, fileName);
      const buffer = await fs.readFile(fullPath);
      const isVideo = /\.(mp4|webm|mov)$/i.test(fileName);
      const uploaded = await uploadBufferToCloudinary(buffer, {
        folder: `projects/${driveProj.slug}`,
        resourceType: isVideo ? 'video' : 'image',
        filename: `${driveProj.slug}-${fileName.replace(/[^a-zA-Z0-9._-]/g, '-')}`,
      });

      const mediaDoc = await Media.findOneAndUpdate(
        { publicId: uploaded.public_id },
        {
          $set: {
            publicId: uploaded.public_id,
            secureUrl: uploaded.secure_url,
            resourceType: uploaded.resource_type === 'video' ? 'video' : 'image',
            folder: `rds-group/projects/${driveProj.slug}`,
            originalFilename: fileName,
            format: uploaded.format || '',
            width: uploaded.width || null,
            height: uploaded.height || null,
            bytes: uploaded.bytes || null,
            duration: uploaded.duration || null,
            altText: `${project?.title || driveProj.name} — site ${isVideo ? 'video' : 'photograph'}`,
            tags: [driveProj.slug, driveProj.status],
          },
        },
        { upsert: true, new: true }
      );

      if (isVideo) videoIds.push(mediaDoc._id);
      else galleryIds.push(mediaDoc._id);
      uploadedCount += 1;
    }

    if (project && (galleryIds.length || videoIds.length)) {
      project.coverMedia = project.coverMedia || galleryIds[0] || null;
      project.gallery = Array.from(new Set([...(project.gallery || []), ...galleryIds]));
      project.videos = Array.from(new Set([...(project.videos || []), ...videoIds]));
      await project.save();
    }
  }

  console.info(`Media sync complete. Uploaded & linked ${uploadedCount} assets.`);
  await disconnectDatabase();
}

run().catch((err) => {
  console.error('Media sync failed:', err);
  process.exit(1);
});
