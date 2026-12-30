import 'dotenv/config';
import { z } from 'zod';

const envSchema = z.object({
  NODE_ENV: z.enum(['development', 'test', 'production']).default('development'),
  PORT: z.coerce.number().int().positive().default(4000),
  APP_NAME: z.string().default('RDS Group API'),
  CORS_ORIGIN: z.string().default('http://localhost:5173'),
  COOKIE_DOMAIN: z.string().optional().default(''),
  COOKIE_SECURE: z
    .string()
    .optional()
    .transform((v) => v === 'true'),
  MONGODB_URI: z.string().optional().default('mongodb://127.0.0.1:27017/rds_group'),
  JWT_ACCESS_SECRET: z
    .string()
    .min(16)
    .default('dev-only-rds-group-jwt-access-secret-key-change-in-prod'),
  JWT_REFRESH_SECRET: z
    .string()
    .min(16)
    .default('dev-only-rds-group-jwt-refresh-secret-key-change-in-prod'),
  JWT_ACCESS_TTL: z.string().default('15m'),
  JWT_REFRESH_TTL: z.string().default('7d'),
  CSRF_COOKIE_NAME: z.string().default('rds_csrf_token'),
  SEED_ADMIN_EMAIL: z.string().email().default('admin@rdsgroup.lk'),
  SEED_ADMIN_PASSWORD: z.string().min(10).default('ChangeMeNow#2026!'),
  SEED_ADMIN_NAME: z.string().default('RDS Super Admin'),
  CLOUDINARY_CLOUD_NAME: z.string().optional().default(''),
  CLOUDINARY_API_KEY: z.string().optional().default(''),
  CLOUDINARY_API_SECRET: z.string().optional().default(''),
  CLOUDINARY_BASE_FOLDER: z.string().default('rds-group'),
  SMTP_HOST: z.string().optional().default(''),
  SMTP_PORT: z.coerce.number().int().positive().default(587),
  SMTP_SECURE: z
    .string()
    .optional()
    .transform((v) => v === 'true'),
  SMTP_USER: z.string().optional().default(''),
  SMTP_PASS: z.string().optional().default(''),
  MAIL_FROM: z.string().default('RDS Group Website <no-reply@rdsgroup.lk>'),
  INQUIRY_NOTIFICATION_EMAIL: z.string().email().default('rdsconstructionpvt@gmail.com'),
  AVELORA_NOTIFICATION_EMAIL: z.string().email().default('rdsyashodha@gmail.com'),
});

const parsed = envSchema.safeParse(process.env);
if (!parsed.success) {
  console.error('Invalid environment configuration:', parsed.error.flatten().fieldErrors);
  process.exit(1);
}

const data = parsed.data;

if (data.NODE_ENV === 'production') {
  const weakSecrets =
    data.JWT_ACCESS_SECRET.includes('dev-only') || data.JWT_REFRESH_SECRET.includes('dev-only');
  if (weakSecrets) {
    throw new Error('Production deployment requires strong rotated JWT secrets.');
  }
}

export const env = Object.freeze({
  ...data,
  isProduction: data.NODE_ENV === 'production',
  isTest: data.NODE_ENV === 'test',
  corsOrigins: data.CORS_ORIGIN.split(',')
    .map((origin) => origin.trim())
    .filter(Boolean),
  cookieSecure: data.NODE_ENV === 'production' ? true : Boolean(data.COOKIE_SECURE),
  cloudinaryConfigured: Boolean(
    data.CLOUDINARY_CLOUD_NAME && data.CLOUDINARY_API_KEY && data.CLOUDINARY_API_SECRET
  ),
  smtpConfigured: Boolean(data.SMTP_HOST && data.SMTP_USER && data.SMTP_PASS),
});

export default env;
