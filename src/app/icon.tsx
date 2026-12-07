import { siteConfig } from "@/config/site";
import { themes } from "@/config/themes";

export const contentType = "image/svg+xml";

/** Favicon: the droplet mark in the active palette (config/themes.ts). */
export default function Icon() {
  const p = themes[siteConfig.theme];
  const svg = `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 32 32"><defs><linearGradient id="g" x1="0" y1="0" x2="1" y2="1"><stop offset="0" stop-color="${p.brand[300]}"/><stop offset="1" stop-color="${p.brand[600]}"/></linearGradient></defs><path d="M16 2.5c-.4 0-.8.2-1 .5C11.6 7.6 6 14.3 6 19.6 6 25.3 10.5 29.5 16 29.5s10-4.2 10-9.9C26 14.3 20.4 7.6 17 3c-.2-.3-.6-.5-1-.5Z" fill="url(#g)"/><path d="m11.2 19.4 3.3 3.2 6.4-6.6" fill="none" stroke="#fff" stroke-width="2.6" stroke-linecap="round" stroke-linejoin="round"/></svg>`;
  return new Response(svg, { headers: { "Content-Type": contentType } });
}
