/** Shared by the browser form and the API route so both validate the same way. */

export const ROLE_OPTIONS = ["Founder/CEO", "COO/Operations", "Head of Paid Media", "Other"] as const;
export const TEAM_SIZE_OPTIONS = ["1–9", "10–25", "26–50", "51–75", "75+"] as const;
export const AD_SPEND_OPTIONS = ["Under $50K", "$50K–$250K", "$250K–$1M", "$1M+"] as const;
export const HEADACHE_OPTIONS = [
  "Wasted ad spend",
  "Missed leads",
  "Manual reporting",
  "Client churn",
  "Other",
] as const;

export type AuditFields = {
  full_name: string;
  email: string;
  agency_name: string;
  website: string;
  role: string;
  team_size: string;
  ad_spend: string;
  headache: string;
  notes: string;
};

export type RequiredField = "full_name" | "email" | "agency_name" | "website";
export type FieldErrors = Partial<Record<keyof AuditFields, string>>;

const EMAIL_RE = /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/;
const DOMAIN_RE = /^(?:https?:\/\/)?(?:[a-z0-9](?:[a-z0-9-]{0,61}[a-z0-9])?\.)+[a-z]{2,}(?::\d+)?(?:[/?#]\S*)?$/i;

const FREE_EMAIL_DOMAINS = new Set([
  "gmail.com",
  "googlemail.com",
  "yahoo.com",
  "ymail.com",
  "hotmail.com",
  "outlook.com",
  "live.com",
  "msn.com",
  "aol.com",
  "icloud.com",
  "me.com",
  "proton.me",
  "protonmail.com",
]);

export const MAX_LENGTHS: Record<keyof AuditFields, number> = {
  full_name: 120,
  email: 254,
  agency_name: 160,
  website: 300,
  role: 60,
  team_size: 20,
  ad_spend: 30,
  headache: 60,
  notes: 2000,
};

export function isFreeEmail(email: string) {
  const domain = email.trim().toLowerCase().split("@")[1];
  return Boolean(domain && FREE_EMAIL_DOMAINS.has(domain));
}

export function normalizeWebsite(value: string) {
  const v = value.trim();
  if (!v) return v;
  return /^https?:\/\//i.test(v) ? v : `https://${v}`;
}

export function validateField(name: keyof AuditFields, raw: string): string | undefined {
  const value = raw.trim();
  if (value.length > MAX_LENGTHS[name]) return "This is a bit long. Please shorten it.";

  switch (name) {
    case "full_name":
      return value ? undefined : "Please enter your full name.";
    case "email":
      if (!value) return "Please enter your work email.";
      return EMAIL_RE.test(value) ? undefined : "Please enter a valid email, like name@agency.com.";
    case "agency_name":
      return value ? undefined : "Please enter your agency name.";
    case "website":
      if (!value) return "Please enter your agency website.";
      return DOMAIN_RE.test(value) ? undefined : "Please enter a valid website, like agency.com.";
    case "role":
      return !value || (ROLE_OPTIONS as readonly string[]).includes(value) ? undefined : "Please pick an option.";
    case "team_size":
      return !value || (TEAM_SIZE_OPTIONS as readonly string[]).includes(value) ? undefined : "Please pick an option.";
    case "ad_spend":
      return !value || (AD_SPEND_OPTIONS as readonly string[]).includes(value) ? undefined : "Please pick an option.";
    case "headache":
      return !value || (HEADACHE_OPTIONS as readonly string[]).includes(value) ? undefined : "Please pick an option.";
    default:
      return undefined;
  }
}

export function validateAll(fields: AuditFields): FieldErrors {
  const errors: FieldErrors = {};
  for (const key of Object.keys(fields) as Array<keyof AuditFields>) {
    const error = validateField(key, fields[key]);
    if (error) errors[key] = error;
  }
  return errors;
}
