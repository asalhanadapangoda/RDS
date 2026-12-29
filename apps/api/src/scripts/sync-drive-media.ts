import { execFileSync } from "node:child_process";
import fs from "node:fs";
import os from "node:os";
import path from "node:path";
import { cloudinary, isCloudinaryConfigured } from "../config/cloudinary.js";
import { connectDatabase, disconnectDatabase } from "../config/database.js";
import { logger } from "../config/logger.js";
import { MediaModel, ProjectModel } from "../models/index.js";

interface DriveCatalog {
  projects: Array<{
    slug: string;
    name: string;
    media: Array<{ id: string; name: string; mimeType: string; mediaType: string }>;
  }>;
}

async function syncDriveCovers(): Promise<void> {
  if (!isCloudinaryConfigured()) {
    throw new Error("Cloudinary is not configured in apps/api/.env");
  }

  const catalogPath = path.resolve(import.meta.dirname, "../../../../data/rds-projects-drive.json");
  const catalog = JSON.parse(fs.readFileSync(catalogPath, "utf8")) as DriveCatalog;

  await connectDatabase();

  const tempDir = fs.mkdtempSync(path.join(os.tmpdir(), "rds-drive-sync-"));
  let synced = 0;

  try {
    const projects = await ProjectModel.find({ driveProjectSlug: { $exists: true, $ne: null } });

    for (const proj of projects) {
      if (!proj.driveProjectSlug) continue;
      const driveEntry = catalog.projects.find((d) => d.slug === proj.driveProjectSlug);
      const firstImage = driveEntry?.media.find((m) => m.mediaType === "image");
      if (!firstImage) continue;

      const publicId = `rds-group/projects/${proj.slug}-cover`;
      const existingMedia = await MediaModel.findOne({ publicId });
      if (existingMedia) {
        if (!proj.coverImageId) {
          proj.coverImageId = existingMedia._id;
          await proj.save();
        }
        synced += 1;
        continue;
      }

      const localFile = path.join(tempDir, `${proj.slug}.jpg`);
      execFileSync("gdrive", ["readonly", "download", firstImage.id, "--out", localFile], {
        stdio: "pipe",
      });

      const uploaded = await cloudinary.uploader.upload(localFile, {
        public_id: `${proj.slug}-cover`,
        folder: "rds-group/projects",
        overwrite: true,
        resource_type: "image",
      });

      const mediaDoc = await MediaModel.findOneAndUpdate(
        { publicId: uploaded.public_id },
        {
          publicId: uploaded.public_id,
          url: uploaded.url,
          secureUrl: uploaded.secure_url,
          resourceType: "image",
          format: uploaded.format,
          mimeType: firstImage.mimeType,
          bytes: uploaded.bytes,
          width: uploaded.width,
          height: uploaded.height,
          folder: "rds-group/projects",
          category: "project-cover",
          alt: `${proj.title} — ${proj.location} steel construction project by RDS Group`,
          driveFileId: firstImage.id,
        },
        { upsert: true, returnDocument: "after" }
      );

      if (mediaDoc) {
        proj.coverImageId = mediaDoc._id;
        await proj.save();
        synced += 1;
        logger.info({ project: proj.slug, secureUrl: uploaded.secure_url }, "Synced project cover");
      }
    }
  } finally {
    fs.rmSync(tempDir, { recursive: true, force: true });
    await disconnectDatabase();
  }

  logger.info({ synced }, "Drive-to-Cloudinary cover sync finished");
}

syncDriveCovers().catch(async (err) => {
  logger.error({ err }, "Drive media sync failed");
  await disconnectDatabase();
  process.exit(1);
});
