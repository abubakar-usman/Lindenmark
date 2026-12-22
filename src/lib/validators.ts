import { z } from "zod";

export const ALLOWED_ATTACHMENT_EXTENSIONS = [
  ".pdf",
  ".doc",
  ".docx",
  ".xlsx",
  ".pptx",
] as const;

export const ALLOWED_ATTACHMENT_MIMES = new Set([
  "application/pdf",
  "application/msword",
  "application/vnd.openxmlformats-officedocument.wordprocessingml.document",
  "application/vnd.openxmlformats-officedocument.spreadsheetml.sheet",
  "application/vnd.openxmlformats-officedocument.presentationml.presentation",
]);

export const MAX_ATTACHMENT_BYTES = 10 * 1024 * 1024; // 10 MB

export const inquirySchema = z.object({
  inquiryType: z.enum(["GENERAL", "RFP", "BOARD_SPEAKING"]).default("GENERAL"),
  fullName: z.string().trim().min(2, "Full name is required").max(120),
  businessEmail: z.string().trim().email("Valid business email is required").max(160),
  phone: z.string().trim().max(40).optional().or(z.literal("")),
  organization: z.string().trim().min(2, "Organization is required").max(160),
  roleTitle: z.string().trim().max(120).optional().or(z.literal("")),
  countryRegion: z.string().trim().min(2, "Country / Region is required").max(100),
  practiceSlug: z.string().trim().max(100).optional().or(z.literal("")),
  urgency: z.string().trim().max(80).default("Standard (2-4 weeks)"),
  messageBrief: z
    .string()
    .trim()
    .min(15, "Please provide a brief summary (at least 15 characters)")
    .max(5000),
  privacyConsent: z.literal(true, {
    errorMap: () => ({
      message: "You must accept the Privacy & Confidentiality Notice to submit.",
    }),
  }),
  marketingOptIn: z.boolean().optional().default(false),
  websiteHoneypot: z.string().optional().default(""),
});

export type InquiryInput = z.infer<typeof inquirySchema>;

export const newsletterSchema = z.object({
  email: z.string().trim().email("Please enter a valid email address").max(160),
  fullName: z.string().trim().max(120).optional().or(z.literal("")),
  source: z.string().trim().max(60).optional().default("homepage"),
  websiteHoneypot: z.string().optional().default(""),
});

export type NewsletterInput = z.infer<typeof newsletterSchema>;

export const insightWriteSchema = z.object({
  title: z.string().trim().min(5).max(200),
  slug: z
    .string()
    .trim()
    .min(3)
    .max(160)
    .regex(/^[a-z0-9-]+$/, "Slug must contain lowercase letters, numbers, and hyphens only"),
  excerpt: z.string().trim().min(10).max(500),
  contentMd: z.string().trim().min(20),
  category: z.string().trim().min(2).max(80),
  practiceSlug: z.string().trim().max(100).optional().nullable(),
  coverImage: z.string().trim().min(1).default("/insights/cash-governance.webp"),
  readTimeMin: z.coerce.number().int().min(1).max(60).default(6),
  trendingRank: z.coerce.number().int().min(1).max(4).optional().nullable(),
  status: z.enum(["DRAFT", "PUBLISHED"]).default("DRAFT"),
  authorName: z.string().trim().min(2).max(120).default("Rizwan Ahmad Malik"),
});

export const caseStudyWriteSchema = z.object({
  title: z.string().trim().min(5).max(200),
  slug: z
    .string()
    .trim()
    .min(3)
    .max(160)
    .regex(/^[a-z0-9-]+$/),
  sector: z.string().trim().min(2).max(140),
  practiceSlug: z.string().trim().min(2).max(100),
  confidentialFlag: z.boolean().default(true),
  challenge: z.string().trim().min(15),
  intervention: z.string().trim().min(15),
  metrics: z.array(z.string().trim().min(2)).min(1),
  status: z.enum(["DRAFT", "PUBLISHED"]).default("DRAFT"),
});
