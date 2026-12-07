/**
 * Every ID, URL and on/off switch for the landing page lives here.
 * Replace the bracketed placeholders before going live.
 *
 * A value still wrapped in [brackets] counts as "not configured":
 * the matching script or embed is skipped instead of loading with a fake ID.
 */
import type { ThemeId } from "./themes";

export const siteConfig = {
  /** Public URL of the deployed page (used for Open Graph / canonical URLs). */
  siteUrl: process.env.NEXT_PUBLIC_SITE_URL ?? "http://localhost:3000",

  name: "Unwaste for Marketing",

  /**
   * Colour palette (see config/themes.ts): "gold" | "signal" | "ocean" | "volt" | "nova".
   * Any palette can be previewed on the page with ?theme=<id>, e.g. /?theme=gold.
   */
  theme: "signal" as ThemeId,
  company: "NovaSphere",
  companyUrl: "https://nova-sphere.co",
  companyDomain: "nova-sphere.co",

  /** Contact email shown in the footer and used for the form error fallback. */
  contactEmail: "[hello@...]",

  /** Google Analytics 4 measurement ID, e.g. "G-ABC123XYZ". */
  ga4Id: "G-XXXXXXX",

  /** LinkedIn Insight Tag partner ID and the conversion ID for audit requests. */
  linkedInPartnerId: "[LINKEDIN_PARTNER_ID]",
  linkedInConversionId: "[LINKEDIN_CONVERSION_ID]",

  /**
   * Where the browser POSTs the audit form (JSON).
   * The built-in route forwards submissions to the AUDIT_WEBHOOK_URL
   * environment variable (CRM / Google Sheet webhook / email service URL).
   */
  formEndpoint: "/api/audit",

  /** Calendly scheduling page shown on the thank-you state. */
  calendlyUrl: "[CALENDLY_URL]",

  /** Footer legal links. */
  privacyUrl: "/privacy",
  termsUrl: "/terms",

  /** Optional blocks. */
  showTestimonial: false,
  showStatsBar: true,
  faqPricingNote: '[Optional: "Projects start from $3,500."]',
} as const;

/** True when a config value has been filled in (not a [bracketed] or XXXX placeholder). */
export function isConfigured(value: string | null | undefined): value is string {
  if (!value) return false;
  const v = value.trim();
  return v.length > 0 && !v.startsWith("[") && !/X{4,}/.test(v);
}
