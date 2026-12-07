import { isConfigured, siteConfig } from "@/config/site";

type GtagParams = Record<string, string | number | boolean | undefined>;

declare global {
  interface Window {
    dataLayer?: unknown[];
    gtag?: (command: "event" | "config" | "js", target: string | Date, params?: GtagParams) => void;
    lintrk?: (action: "track", params: { conversion_id: number | string }) => void;
  }
}

export type CtaLocation = "hero" | "how_it_works" | "faq" | "final_cta" | "header" | "sticky_mobile";

function gaEvent(name: string, params: GtagParams) {
  if (typeof window === "undefined" || typeof window.gtag !== "function") return;
  window.gtag("event", name, params);
}

export function trackCtaClick(location: CtaLocation) {
  gaEvent("cta_click", { location });
}

export function trackLead(params: {
  role: string;
  team_size: string;
  ad_spend: string;
  headache: string;
  utm_source: string;
}) {
  gaEvent("generate_lead", params);

  if (
    typeof window !== "undefined" &&
    typeof window.lintrk === "function" &&
    isConfigured(siteConfig.linkedInConversionId)
  ) {
    window.lintrk("track", { conversion_id: siteConfig.linkedInConversionId });
  }
}
