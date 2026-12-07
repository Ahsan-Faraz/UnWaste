import type { Metadata, Viewport } from "next";
import { Instrument_Serif, Inter, Plus_Jakarta_Sans } from "next/font/google";
import { Analytics } from "@/components/Analytics";
import { siteConfig } from "@/config/site";
import { themeCss, themePreviewScript, themes } from "@/config/themes";
import "./globals.css";

const inter = Inter({
  variable: "--font-inter",
  subsets: ["latin"],
  display: "swap",
});

const jakarta = Plus_Jakarta_Sans({
  variable: "--font-jakarta",
  subsets: ["latin"],
  weight: ["600", "700", "800"],
  display: "swap",
});

// Editorial serif, used for one accent phrase in the hero headline.
const instrument = Instrument_Serif({
  variable: "--font-instrument",
  subsets: ["latin"],
  weight: "400",
  style: "italic",
  display: "swap",
});

const title = "Unwaste for Marketing | Find & Fix Revenue Leaks in Your Agency with AI";
const description =
  "Free Revenue Leak Audit for marketing agencies. We find wasted ad spend, missed leads and manual work, then fix them with AI. Results in 72 hours.";

export const metadata: Metadata = {
  metadataBase: new URL(siteConfig.siteUrl),
  title,
  description,
  alternates: { canonical: "/" },
  openGraph: {
    type: "website",
    url: "/",
    siteName: siteConfig.name,
    title,
    description,
    locale: "en_US",
  },
  twitter: {
    card: "summary_large_image",
    title,
    description,
  },
};

export const viewport: Viewport = {
  width: "device-width",
  initialScale: 1,
  themeColor: themes[siteConfig.theme].nightDeep,
};

export default function RootLayout({ children }: LayoutProps<"/">) {
  return (
    <html
      lang="en"
      className={`${inter.variable} ${jakarta.variable} ${instrument.variable} antialiased`}
      suppressHydrationWarning
    >
      <head>
        {/* Turns on scroll-in animations (only when JS runs) and applies a ?theme= preview before first paint. */}
        <script dangerouslySetInnerHTML={{ __html: themePreviewScript }} />
        {/* Palette colours as CSS variables (config/themes.ts) */}
        <style dangerouslySetInnerHTML={{ __html: themeCss(siteConfig.theme) }} />
      </head>
      <body>
        {children}
        <Analytics />
      </body>
    </html>
  );
}
