"use client";

import { CalendarDays } from "lucide-react";
import { useEffect, useRef, useState } from "react";
import { isConfigured, siteConfig } from "@/config/site";

declare global {
  interface Window {
    Calendly?: {
      initInlineWidget: (options: {
        url: string;
        parentElement: HTMLElement;
        prefill?: { name?: string; email?: string };
      }) => void;
    };
  }
}

const SCRIPT_SRC = "https://assets.calendly.com/assets/external/widget.js";

/** Loads Calendly's script only after a successful submit, then renders the inline widget. */
function loadCalendly(): Promise<void> {
  if (window.Calendly) return Promise.resolve();
  return new Promise((resolve, reject) => {
    const existing = document.querySelector<HTMLScriptElement>(`script[src="${SCRIPT_SRC}"]`);
    const script = existing ?? document.createElement("script");
    script.addEventListener("load", () => resolve(), { once: true });
    script.addEventListener("error", () => reject(new Error("Calendly failed to load")), { once: true });
    if (!existing) {
      script.src = SCRIPT_SRC;
      script.async = true;
      document.body.appendChild(script);
    }
  });
}

export function CalendlyEmbed({ name, email }: { name: string; email: string }) {
  const ref = useRef<HTMLDivElement>(null);
  const [failed, setFailed] = useState(false);
  const url = siteConfig.calendlyUrl;
  const configured = isConfigured(url);

  useEffect(() => {
    if (!configured || !ref.current) return;
    const el = ref.current;
    let cancelled = false;
    loadCalendly()
      .then(() => {
        if (cancelled || !window.Calendly) return;
        el.innerHTML = "";
        window.Calendly.initInlineWidget({ url, parentElement: el, prefill: { name, email } });
      })
      .catch(() => !cancelled && setFailed(true));
    return () => {
      cancelled = true;
    };
  }, [configured, url, name, email]);

  if (!configured) {
    return (
      <div
        data-url={url}
        className="mt-8 flex min-h-[220px] flex-col items-center justify-center gap-2 rounded-2xl border-2 border-dashed border-line bg-soft p-6 text-sm text-muted"
      >
        <CalendarDays className="size-7" strokeWidth={1.5} aria-hidden="true" />
        <p>
          Calendly booking calendar appears here once <code className="text-ink-700">calendlyUrl</code> is set.
        </p>
      </div>
    );
  }

  if (failed) {
    return (
      <p className="mt-8 text-sm">
        <a href={url} target="_blank" rel="noopener noreferrer" className="font-semibold text-emerald-700 underline underline-offset-2">
          Open the booking calendar
        </a>
      </p>
    );
  }

  return (
    <div
      ref={ref}
      data-url={url}
      className="mt-8 h-[660px] min-w-[280px] overflow-hidden rounded-2xl border border-line"
      aria-label="Book your audit call"
    />
  );
}
