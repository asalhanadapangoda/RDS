import { env } from "../config/env.js";
import { logger } from "../config/logger.js";

export async function triggerWebRevalidation(paths: string[]): Promise<void> {
  if (!env.WEB_REVALIDATE_URL || !env.WEB_REVALIDATE_SECRET || paths.length === 0) {
    return;
  }

  try {
    const controller = new AbortController();
    const timeout = setTimeout(() => controller.abort(), 4000);
    const response = await fetch(env.WEB_REVALIDATE_URL, {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
        "x-revalidate-secret": env.WEB_REVALIDATE_SECRET,
      },
      body: JSON.stringify({ paths }),
      signal: controller.signal,
    });
    clearTimeout(timeout);

    if (!response.ok) {
      logger.warn({ status: response.status, paths }, "Web revalidation returned non-2xx");
    }
  } catch (err) {
    logger.warn({ err, paths }, "Web revalidation request failed (non-fatal)");
  }
}
