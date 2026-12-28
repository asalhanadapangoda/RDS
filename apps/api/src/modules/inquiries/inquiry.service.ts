import type { CreateInquiryInput } from "@rds/validation";
import { Resend } from "resend";
import { env } from "../../config/env.js";
import { logger } from "../../config/logger.js";
import { AppError } from "../../middleware/error-handler.js";
import { BusinessModel, CorePillarModel, InquiryModel } from "../../models/index.js";

async function verifyTurnstile(token: string | undefined, ip: string | undefined): Promise<void> {
  if (!env.TURNSTILE_SECRET_KEY) {
    return;
  }
  if (!token) {
    throw new AppError(400, "CAPTCHA_REQUIRED", "Spam protection verification is required");
  }

  const form = new URLSearchParams();
  form.set("secret", env.TURNSTILE_SECRET_KEY);
  form.set("response", token);
  if (ip) {
    form.set("remoteip", ip);
  }

  const res = await fetch("https://challenges.cloudflare.com/turnstile/v0/siteverify", {
    method: "POST",
    body: form,
  });
  const data = (await res.json()) as { success?: boolean };
  if (!data.success) {
    throw new AppError(400, "CAPTCHA_FAILED", "Spam verification failed. Please try again.");
  }
}

export async function createPublicInquiry(input: CreateInquiryInput, ip?: string) {
  await verifyTurnstile(input.turnstileToken, ip);

  const [pillar, business] = await Promise.all([
    input.corePillarSlug
      ? CorePillarModel.findOne({ slug: input.corePillarSlug }).select("_id name").lean()
      : null,
    input.businessSlug
      ? BusinessModel.findOne({ slug: input.businessSlug }).select("_id name slug").lean()
      : null,
  ]);

  const inquiry = await InquiryModel.create({
    fullName: input.fullName,
    companyName: input.companyName,
    email: input.email,
    phone: input.phone,
    corePillarId: pillar?._id,
    businessId: business?._id,
    projectType: input.projectType,
    projectLocation: input.projectLocation,
    estimatedBudget: input.estimatedBudget,
    expectedTimeline: input.expectedTimeline,
    projectDescription: input.projectDescription,
    privacyConsent: input.privacyConsent,
    status: "new",
  });

  if (env.RESEND_API_KEY) {
    try {
      const resend = new Resend(env.RESEND_API_KEY);
      const isAvelora =
        input.businessSlug === "avelora" || input.corePillarSlug === "interior-design";
      const recipient = isAvelora
        ? env.AVELORA_NOTIFICATION_EMAIL
        : env.INQUIRY_NOTIFICATION_EMAIL;

      await resend.emails.send({
        from: "RDS Group Website <noreply@rdsgroup.lk>",
        to: recipient,
        subject: `New Proposal Inquiry: ${input.projectType} (${input.projectLocation})`,
        text: [
          `Name: ${input.fullName}`,
          `Company: ${input.companyName ?? "N/A"}`,
          `Email: ${input.email}`,
          `Phone: ${input.phone}`,
          `Project Type: ${input.projectType}`,
          `Location: ${input.projectLocation}`,
          `Budget: ${input.estimatedBudget ?? "Not specified"}`,
          `Timeline: ${input.expectedTimeline ?? "Not specified"}`,
          "",
          input.projectDescription,
        ].join("\n"),
      });
    } catch (err) {
      logger.warn({ err, inquiryId: inquiry.id }, "Failed to send inquiry notification email");
    }
  }

  return {
    id: inquiry.id,
    status: inquiry.status,
    createdAt: inquiry.createdAt,
  };
}
