/**
 * Every colour on the page comes from one of these palettes.
 * The active one is `siteConfig.theme`; any of them can be previewed with ?theme=<id>.
 *
 * Roles:
 * - brand 50–900: tints for chips, icons, links, the droplet and the water.
 *   700 must reach 4.5:1 on white (links, labels); 300 is used for text on dark.
 * - primary / primaryHover / onPrimary: solid buttons and active states, with the text colour that reads on them.
 * - night*: the dark backgrounds (hero sky, proof, form panel, final CTA); skyGlow is extra light in those skies.
 * - ink / body / muted / soft / border: neutrals, tinted to sit with the brand.
 * - leak: the "money being lost" colour, chosen so it never clashes with the brand.
 */
export type Palette = {
  label: string;
  brand: Record<50 | 100 | 200 | 300 | 400 | 500 | 600 | 700 | 800 | 900, string>;
  accent: string;
  primary: string;
  primaryHover: string;
  onPrimary: string;
  nightDeep: string;
  night: string;
  nightTint: string;
  skyGlow: string;
  ink900: string;
  ink700: string;
  body: string;
  muted: string;
  soft: string;
  border: string;
  leak: Record<100 | 300 | 500 | 700 | 800, string>;
};

const orangeLeak = { 100: "#ffedd5", 300: "#fdba74", 500: "#f97316", 700: "#c2410c", 800: "#9a3412" };

export const themes = {
  /** Midnight & Gold: revenue is gold; losses in red. */
  gold: {
    label: "Midnight & Gold",
    brand: {
      50: "#fffbeb", 100: "#fef3c7", 200: "#fde68a", 300: "#fcd34d", 400: "#f5b83d",
      500: "#e29a12", 600: "#b7780a", 700: "#8a5a00", 800: "#5e3d02", 900: "#3d2803",
    },
    accent: "#ffe7a3",
    primary: "#f5b83d",
    primaryHover: "#ffc857",
    onPrimary: "#120e05",
    nightDeep: "#04060b",
    night: "#0a0f1a",
    nightTint: "#2a2312",
    skyGlow: "rgb(245 184 61 / 0.16)",
    ink900: "#0e1422",
    ink700: "#2b3446",
    body: "#4a5163",
    muted: "#6b7182",
    soft: "#f7f6f2",
    border: "#e8e5dc",
    leak: { 100: "#fee2e2", 300: "#fca5a5", 500: "#ef4444", 700: "#c62828", 800: "#991b1b" },
  },

  /** Signal Blue: the credible data/performance look; orange leaks pop against blue. */
  signal: {
    label: "Signal Blue",
    brand: {
      50: "#f0f5ff", 100: "#dde8ff", 200: "#bcd0ff", 300: "#8fb1ff", 400: "#5b8cff",
      500: "#3370ff", 600: "#1f57e6", 700: "#1a45b8", 800: "#16378f", 900: "#112a6b",
    },
    accent: "#9ee7ff",
    primary: "#2563ff",
    primaryHover: "#1d4fe0",
    onPrimary: "#ffffff",
    nightDeep: "#02040c",
    night: "#060b1e",
    nightTint: "#10225a",
    skyGlow: "rgb(51 112 255 / 0.22)",
    ink900: "#0a1124",
    ink700: "#253150",
    body: "#485168",
    muted: "#697089",
    soft: "#f5f7fb",
    border: "#e3e7f0",
    leak: orangeLeak,
  },

  /** Deep Sea & Coral: the water metaphor made literal; warm coral actions; amber leaks. */
  ocean: {
    label: "Deep Sea & Coral",
    brand: {
      50: "#edfdff", 100: "#ccf7fe", 200: "#9beffb", 300: "#5fe0f2", 400: "#22c8e0",
      500: "#0ba8c2", 600: "#08869e", 700: "#0b6a7e", 800: "#0e5263", 900: "#0d3f4c",
    },
    accent: "#8af0e6",
    primary: "#e8492c",
    primaryHover: "#cc3b20",
    onPrimary: "#ffffff",
    nightDeep: "#010a10",
    night: "#04161f",
    nightTint: "#0a3442",
    skyGlow: "rgb(34 200 224 / 0.14)",
    ink900: "#08202a",
    ink700: "#23404b",
    body: "#46585f",
    muted: "#66777e",
    soft: "#f3f8f9",
    border: "#e0eaec",
    leak: { 100: "#fef3c7", 300: "#fcd34d", 500: "#f59e0b", 700: "#b45309", 800: "#92400e" },
  },

  /** Obsidian & Volt: near-black with electric lime; the boldest, most AI-native. */
  volt: {
    label: "Obsidian & Volt",
    brand: {
      50: "#faffe6", 100: "#f2fcc6", 200: "#e6f98f", 300: "#d8f552", 400: "#c8f02a",
      500: "#a9d10f", 600: "#7fa00a", 700: "#566e06", 800: "#3e5005", 900: "#2a3604",
    },
    accent: "#f4ffb8",
    primary: "#c8f02a",
    primaryHover: "#d6fa45",
    onPrimary: "#0a0c06",
    nightDeep: "#040503",
    night: "#0a0c08",
    nightTint: "#1c2410",
    skyGlow: "rgb(200 240 42 / 0.10)",
    ink900: "#0f110c",
    ink700: "#2e3229",
    body: "#4f5348",
    muted: "#6e7266",
    soft: "#f6f7f2",
    border: "#e5e7de",
    leak: orangeLeak,
  },

  /** NovaSphere purple (the parent company's colour). */
  nova: {
    label: "NovaSphere Purple",
    brand: {
      50: "#faf5fc", 100: "#f1e4f8", 200: "#ddbdf0", 300: "#c38be0", 400: "#a452c4",
      500: "#8a2ba8", 600: "#6a1b84", 700: "#4e0c62", 800: "#3a0a4a", 900: "#2c0838",
    },
    accent: "#e0a3f5",
    primary: "#4e0c62",
    primaryHover: "#3e0950",
    onPrimary: "#ffffff",
    nightDeep: "#050208",
    night: "#0f0716",
    nightTint: "#36124a",
    skyGlow: "rgb(110 22 138 / 0.55)",
    ink900: "#170c1f",
    ink700: "#3b2a48",
    body: "#4e4458",
    muted: "#6e6479",
    soft: "#f8f6fa",
    border: "#e9e4ee",
    leak: orangeLeak,
  },
} satisfies Record<string, Palette>;

export type ThemeId = keyof typeof themes;

export function isThemeId(value: string): value is ThemeId {
  return value in themes;
}

function vars(p: Palette): string {
  const entries: [string, string][] = [
    ...Object.entries(p.brand).map(([k, v]) => [`--brand-${k}`, v] as [string, string]),
    ["--accent-400", p.accent],
    ["--primary", p.primary],
    ["--primary-hover", p.primaryHover],
    ["--on-primary", p.onPrimary],
    ["--night-deep", p.nightDeep],
    ["--night", p.night],
    ["--night-tint", p.nightTint],
    ["--sky-glow", p.skyGlow],
    ["--ink-900", p.ink900],
    ["--ink-700", p.ink700],
    ["--text-body", p.body],
    ["--text-muted", p.muted],
    ["--bg-soft", p.soft],
    ["--border", p.border],
    ...Object.entries(p.leak).map(([k, v]) => [`--leak-${k}`, v] as [string, string]),
  ];
  return entries.map(([k, v]) => `${k}:${v}`).join(";");
}

/** CSS for the active theme on :root, plus a [data-theme] block per palette for previews. */
export function themeCss(active: ThemeId): string {
  const previews = Object.entries(themes)
    .map(([id, p]) => `[data-theme="${id}"]{${vars(p)}}`)
    .join("");
  return `:root{${vars(themes[active])}}${previews}`;
}

/** Runs before first paint: applies ?theme=<id> so any palette can be previewed on the live page. */
export const themePreviewScript = `(function(d){d.classList.add('js');try{var t=new URLSearchParams(location.search).get('theme');if(t&&${JSON.stringify(
  Object.keys(themes),
)}.indexOf(t)>-1)d.dataset.theme=t}catch(e){}})(document.documentElement)`;
