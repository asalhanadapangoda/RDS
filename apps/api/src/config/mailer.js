import nodemailer from 'nodemailer';
import env from './env.js';
import logger from './logger.js';
import { escapeHtml } from '../utils/sanitize.js';

let transporter = null;

function getTransporter() {
  if (!env.smtpConfigured) return null;
  if (!transporter) {
    transporter = nodemailer.createTransport({
      host: env.SMTP_HOST,
      port: env.SMTP_PORT,
      secure: env.SMTP_SECURE,
      auth: {
        user: env.SMTP_USER,
        pass: env.SMTP_PASS,
      },
    });
  }
  return transporter;
}

export async function sendEnquiryNotification(enquiry) {
  const isAvelora = enquiry.businessUnitSlug === 'avelora';
  const recipient = isAvelora ? env.AVELORA_NOTIFICATION_EMAIL : env.INQUIRY_NOTIFICATION_EMAIL;
  const subject = `[${enquiry.referenceCode}] New ${isAvelora ? 'Avelora' : 'RDS Group'} Enquiry — ${enquiry.serviceCategory}`;

  const html = `
    <div style="font-family: Inter, Arial, sans-serif; color: #17191D; max-width: 640px;">
      <h2 style="margin: 0 0 12px; color: #253B55;">New Website Enquiry (${escapeHtml(enquiry.referenceCode)})</h2>
      <table style="width: 100%; border-collapse: collapse; font-size: 14px;">
        <tr><td style="padding: 6px 0; font-weight: 600;">Full Name</td><td>${escapeHtml(enquiry.fullName)}</td></tr>
        <tr><td style="padding: 6px 0; font-weight: 600;">Company</td><td>${escapeHtml(enquiry.companyName || 'N/A')}</td></tr>
        <tr><td style="padding: 6px 0; font-weight: 600;">Email</td><td>${escapeHtml(enquiry.email)}</td></tr>
        <tr><td style="padding: 6px 0; font-weight: 600;">Phone</td><td>${escapeHtml(enquiry.phone)}</td></tr>
        <tr><td style="padding: 6px 0; font-weight: 600;">Country</td><td>${escapeHtml(enquiry.country)}</td></tr>
        <tr><td style="padding: 6px 0; font-weight: 600;">Business Unit</td><td>${escapeHtml(enquiry.businessUnitSlug)}</td></tr>
        <tr><td style="padding: 6px 0; font-weight: 600;">Service Category</td><td>${escapeHtml(enquiry.serviceCategory)}</td></tr>
        <tr><td style="padding: 6px 0; font-weight: 600;">Project Location</td><td>${escapeHtml(enquiry.projectLocation)}</td></tr>
        <tr><td style="padding: 6px 0; font-weight: 600;">Estimated Size</td><td>${escapeHtml(enquiry.estimatedSize || 'Not specified')}</td></tr>
      </table>
      <h3 style="margin: 16px 0 6px; font-size: 14px;">Project Description</h3>
      <p style="white-space: pre-wrap; background: #F4F3EF; padding: 12px; border-left: 3px solid #253B55;">${escapeHtml(enquiry.projectDescription)}</p>
      <p style="font-size: 12px; color: #5B6470;">Attachments: ${enquiry.attachments?.length || 0}</p>
    </div>
  `;

  const mailClient = getTransporter();
  if (!mailClient) {
    logger.info(
      { recipient, subject, referenceCode: enquiry.referenceCode },
      'SMTP not configured — enquiry notification logged only'
    );
    return { delivered: false, reason: 'smtp_unconfigured' };
  }

  const info = await mailClient.sendMail({
    from: env.MAIL_FROM,
    to: recipient,
    replyTo: enquiry.email,
    subject,
    html,
  });

  logger.info({ messageId: info.messageId, recipient }, 'Enquiry notification email sent');
  return { delivered: true, messageId: info.messageId };
}
