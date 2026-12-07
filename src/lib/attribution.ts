export const ATTRIBUTION_KEYS = [
  "utm_source",
  "utm_medium",
  "utm_campaign",
  "utm_content",
  "utm_term",
  "referrer",
  "landing_page_url",
] as const;

export type AttributionKey = (typeof ATTRIBUTION_KEYS)[number];
export type Attribution = Record<AttributionKey, string>;

const STORAGE_KEY = "unwaste_attribution";

const empty = (): Attribution =>
  Object.fromEntries(ATTRIBUTION_KEYS.map((k) => [k, ""])) as Attribution;

/**
 * Reads UTM parameters from the current URL, merges them with anything saved
 * earlier in this session, and saves the result. First touch wins: a later
 * visit without UTMs never wipes the original source.
 */
export function captureAttribution(): Attribution {
  const result = empty();

  let stored: Partial<Attribution> = {};
  try {
    const raw = window.sessionStorage.getItem(STORAGE_KEY);
    if (raw) stored = JSON.parse(raw) as Partial<Attribution>;
  } catch {
    // Storage blocked (private mode, strict settings): fall back to the URL only.
  }

  const params = new URLSearchParams(window.location.search);
  for (const key of ATTRIBUTION_KEYS) {
    const fromUrl = key.startsWith("utm_") ? params.get(key)?.trim() ?? "" : "";
    result[key] = stored[key] || fromUrl;
  }
  result.referrer ||= document.referrer;
  result.landing_page_url ||= window.location.href;

  try {
    window.sessionStorage.setItem(STORAGE_KEY, JSON.stringify(result));
  } catch {
    // Ignore: attribution still works for this page view.
  }

  return result;
}
