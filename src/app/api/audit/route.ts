import { ATTRIBUTION_KEYS } from "@/lib/attribution";
import { MAX_LENGTHS, normalizeWebsite, validateAll, type AuditFields } from "@/lib/audit-form";

const FIELD_KEYS = Object.keys(MAX_LENGTHS) as Array<keyof AuditFields>;

function str(value: unknown, max = 2000) {
  return typeof value === "string" ? value.trim().slice(0, max) : "";
}

/**
 * Receives audit requests from the page and forwards them as JSON to
 * AUDIT_WEBHOOK_URL (CRM, Google Sheet Apps Script, Zapier/Make, email service…).
 * Keeping the webhook server-side hides it from the browser and avoids CORS issues.
 */
export async function POST(request: Request) {
  let body: Record<string, unknown>;
  try {
    body = (await request.json()) as Record<string, unknown>;
  } catch {
    return Response.json({ ok: false, error: "invalid_json" }, { status: 400 });
  }

  // Honeypot filled in: pretend success so bots learn nothing.
  if (str(body.company_fax)) return Response.json({ ok: true });

  const fields = Object.fromEntries(
    FIELD_KEYS.map((k) => [k, str(body[k], MAX_LENGTHS[k] + 1)]),
  ) as AuditFields;

  const errors = validateAll(fields);
  if (Object.keys(errors).length > 0) {
    return Response.json({ ok: false, error: "validation", fields: errors }, { status: 422 });
  }

  const attribution = Object.fromEntries(ATTRIBUTION_KEYS.map((k) => [k, str(body[k], 1000)]));

  const lead = {
    ...fields,
    website: normalizeWebsite(fields.website),
    ...attribution,
    submitted_at: new Date().toISOString(),
  };

  const webhook = process.env.AUDIT_WEBHOOK_URL;
  if (!webhook) {
    if (process.env.NODE_ENV !== "production") {
      console.info("[audit] AUDIT_WEBHOOK_URL not set; lead not forwarded (dev only):", lead);
      return Response.json({ ok: true, forwarded: false });
    }
    console.error("[audit] AUDIT_WEBHOOK_URL is not set; cannot store the lead.");
    return Response.json({ ok: false, error: "not_configured" }, { status: 503 });
  }

  try {
    const res = await fetch(webhook, {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify(lead),
      signal: AbortSignal.timeout(10_000),
    });
    if (!res.ok) throw new Error(`Webhook responded ${res.status}`);
  } catch (error) {
    console.error("[audit] Forwarding failed:", error);
    return Response.json({ ok: false, error: "upstream" }, { status: 502 });
  }

  return Response.json({ ok: true });
}
