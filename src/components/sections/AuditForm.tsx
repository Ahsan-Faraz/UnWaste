"use client";

import { CalendarClock, ChevronDown, CircleCheck, FileText, LoaderCircle, MessageCircle } from "lucide-react";
import { useEffect, useRef, useState, type FormEvent, type InputHTMLAttributes, type ReactNode } from "react";
import { isConfigured, siteConfig } from "@/config/site";
import { trackLead } from "@/lib/analytics";
import { ATTRIBUTION_KEYS, captureAttribution, type Attribution } from "@/lib/attribution";
import {
  AD_SPEND_OPTIONS,
  HEADACHE_OPTIONS,
  MAX_LENGTHS,
  ROLE_OPTIONS,
  TEAM_SIZE_OPTIONS,
  isFreeEmail,
  normalizeWebsite,
  validateAll,
  validateField,
  type AuditFields,
  type FieldErrors,
} from "@/lib/audit-form";
import { Container, cn } from "../ui";
import { CalendlyEmbed } from "../CalendlyEmbed";

type Status = "idle" | "submitting" | "error" | "success";

const EMPTY: AuditFields = {
  full_name: "",
  email: "",
  agency_name: "",
  website: "",
  role: "",
  team_size: "",
  ad_spend: "",
  headache: "",
  notes: "",
};

const inputBase =
  "block w-full rounded-xl border bg-white px-4 text-base text-ink-900 placeholder:text-muted/80 transition-[border-color,box-shadow] duration-150 outline-none focus:border-brand-600 focus:ring-4 focus:ring-brand-500/20";

function Field({
  id,
  label,
  required,
  optional,
  error,
  hint,
  className,
  children,
}: {
  id: string;
  label: string;
  required?: boolean;
  /** Show "(optional)" after the label. Only used where the field's purpose isn't obvious. */
  optional?: boolean;
  error?: string;
  hint?: string;
  className?: string;
  children: ReactNode;
}) {
  return (
    <div className={className}>
      <label htmlFor={id} className="mb-1.5 block text-sm font-medium text-ink-900">
        {label}
        {required && (
          <span className="text-coral-600" aria-hidden="true">
            {" "}
            *
          </span>
        )}
        {optional && <span className="font-normal text-muted"> (optional)</span>}
      </label>
      {children}
      {error ? (
        <p id={`${id}-error`} className="mt-1.5 text-sm text-coral-600">
          {error}
        </p>
      ) : hint ? (
        <p id={`${id}-hint`} className="mt-1.5 text-sm text-leak-800">
          {hint}
        </p>
      ) : null}
    </div>
  );
}

function SelectField({
  name,
  label,
  options,
  value,
  error,
  onChange,
}: {
  name: keyof AuditFields;
  label: string;
  options: readonly string[];
  value: string;
  error?: string;
  onChange: (name: keyof AuditFields, value: string) => void;
}) {
  const id = `audit-${name}`;
  return (
    <Field id={id} label={label} error={error}>
      <div className="relative">
        <select
          id={id}
          name={name}
          value={value}
          onChange={(e) => onChange(name, e.target.value)}
          aria-invalid={error ? true : undefined}
          aria-describedby={error ? `${id}-error` : undefined}
          className={cn(
            inputBase,
            "h-12 appearance-none pr-10",
            value ? "text-ink-900" : "text-muted",
            error ? "border-coral-600" : "border-line",
          )}
        >
          <option value="">Select&hellip;</option>
          {options.map((o) => (
            <option key={o} value={o} className="text-ink-900">
              {o}
            </option>
          ))}
        </select>
        <ChevronDown
          className="pointer-events-none absolute top-1/2 right-3.5 size-4 -translate-y-1/2 text-muted"
          strokeWidth={2}
          aria-hidden="true"
        />
      </div>
    </Field>
  );
}


const nextSteps = [
  { icon: MessageCircle, title: "We reply within 1 business day", text: "To book your audit call." },
  { icon: CalendarClock, title: "A 20–30 minute call", text: "About how your agency runs. We don’t need logins to start." },
  { icon: FileText, title: "Your leak report in 72 hours", text: "Yours to keep whether or not you work with us." },
];

/** Left panel: what happens after you submit. */
function NextSteps() {
  return (
    <aside className="relative isolate overflow-hidden bg-night p-6 text-white sm:p-8 md:p-10">
      <div
        aria-hidden="true"
        className="absolute -bottom-32 -left-20 -z-10 size-[420px] bg-[radial-gradient(closest-side,color-mix(in_srgb,var(--primary)_35%,transparent),transparent)]"
      />
      <p className="text-[11px] font-semibold tracking-[0.08em] text-brand-300 uppercase">What happens next</p>
      <ol className="relative mt-6 space-y-6">
        <span aria-hidden="true" className="absolute top-2 bottom-2 left-[19px] w-px bg-white/15" />
        {nextSteps.map((s) => (
          <li key={s.title} className="relative flex gap-4">
            <span className="relative z-10 inline-flex size-10 shrink-0 items-center justify-center rounded-full bg-ink-900 text-brand-300 ring-1 ring-white/20">
              <s.icon className="size-[18px]" strokeWidth={1.75} aria-hidden="true" />
            </span>
            <div>
              <p className="font-semibold text-white">{s.title}</p>
              <p className="mt-0.5 text-sm text-white/65">{s.text}</p>
            </div>
          </li>
        ))}
      </ol>
      <ul className="mt-8 flex flex-wrap gap-2 border-t border-white/10 pt-6 lg:mt-12">
        {["Free", "No commitment", "No sales pitch"].map((t) => (
          <li key={t} className="rounded-full bg-white/10 px-3 py-1 text-xs font-medium text-white/80">
            {t}
          </li>
        ))}
      </ul>
    </aside>
  );
}

export function AuditForm() {
  const [fields, setFields] = useState<AuditFields>(EMPTY);
  const [errors, setErrors] = useState<FieldErrors>({});
  const [touched, setTouched] = useState<Partial<Record<keyof AuditFields, boolean>>>({});
  const [status, setStatus] = useState<Status>("idle");
  const attributionRef = useRef<Attribution | null>(null);
  const [submitted, setSubmitted] = useState<{ firstName: string; name: string; email: string } | null>(null);
  const formRef = useRef<HTMLFormElement>(null);
  const thanksRef = useRef<HTMLHeadingElement>(null);

  // Capture UTMs once on load and mirror them into the hidden inputs.
  useEffect(() => {
    const attribution = captureAttribution();
    attributionRef.current = attribution;
    const form = formRef.current;
    if (!form) return;
    for (const key of ATTRIBUTION_KEYS) {
      const input = form.elements.namedItem(key);
      if (input instanceof HTMLInputElement) input.value = attribution[key];
    }
  }, []);

  useEffect(() => {
    if (status === "success") thanksRef.current?.focus();
  }, [status]);

  const update = (name: keyof AuditFields, value: string) => {
    setFields((f) => ({ ...f, [name]: value }));
    // Re-validate live only after the field was visited, so errors never shout mid-typing.
    if (touched[name] || errors[name]) {
      setErrors((e) => ({ ...e, [name]: validateField(name, value) }));
    }
  };

  const blur = (name: keyof AuditFields) => {
    setTouched((t) => ({ ...t, [name]: true }));
    setErrors((e) => ({ ...e, [name]: validateField(name, fields[name]) }));
  };

  const onSubmit = async (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    if (status === "submitting") return;

    const nextErrors = validateAll(fields);
    setErrors(nextErrors);
    setTouched({ full_name: true, email: true, agency_name: true, website: true });

    const firstInvalid = (Object.keys(nextErrors) as Array<keyof AuditFields>)[0];
    if (firstInvalid) {
      formRef.current?.querySelector<HTMLElement>(`[name="${firstInvalid}"]`)?.focus();
      return;
    }

    const honeypot = (formRef.current?.elements.namedItem("company_fax") as HTMLInputElement | null)?.value ?? "";
    const payload = {
      ...fields,
      full_name: fields.full_name.trim(),
      email: fields.email.trim(),
      agency_name: fields.agency_name.trim(),
      website: normalizeWebsite(fields.website),
      notes: fields.notes.trim(),
      ...(attributionRef.current ?? captureAttribution()),
      company_fax: honeypot,
    };

    setStatus("submitting");
    try {
      const res = await fetch(siteConfig.formEndpoint, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(payload),
      });
      if (!res.ok) throw new Error(`Request failed: ${res.status}`);

      trackLead({
        role: payload.role,
        team_size: payload.team_size,
        ad_spend: payload.ad_spend,
        headache: payload.headache,
        utm_source: payload.utm_source,
      });

      setSubmitted({
        firstName: payload.full_name.split(/\s+/)[0] ?? "",
        name: payload.full_name,
        email: payload.email,
      });
      setStatus("success");
    } catch {
      setStatus("error");
    }
  };

  const describedBy = (name: keyof AuditFields, hint?: boolean) =>
    errors[name] ? `audit-${name}-error` : hint ? `audit-${name}-hint` : undefined;

  const emailHint =
    !errors.email && touched.email && isFreeEmail(fields.email)
      ? "A work email helps us prepare your audit."
      : undefined;

  const textInput = (
    name: "full_name" | "email" | "agency_name" | "website",
    props: InputHTMLAttributes<HTMLInputElement>,
    hint?: string,
  ) => (
    <input
      id={`audit-${name}`}
      name={name}
      value={fields[name]}
      onChange={(e) => update(name, e.target.value)}
      onBlur={() => blur(name)}
      required
      aria-required="true"
      aria-invalid={errors[name] ? true : undefined}
      aria-describedby={describedBy(name, Boolean(hint))}
      maxLength={MAX_LENGTHS[name]}
      className={cn(inputBase, "h-12", errors[name] ? "border-coral-600" : "border-line")}
      {...props}
    />
  );

  return (
    <section id="audit-form" aria-labelledby="audit-form-heading" className="relative bg-soft py-16 md:py-24">
      <Container>
        <div className="mx-auto grid max-w-[1080px] overflow-hidden rounded-[28px] border border-line bg-white shadow-window lg:grid-cols-[minmax(0,5fr)_minmax(0,7fr)]">
          <NextSteps />
          <div className="p-6 sm:p-8 md:p-10">
          {status === "success" && submitted ? (
            <div className="text-center" role="status">
              <CircleCheck className="mx-auto size-16 text-brand-600" strokeWidth={1.5} aria-hidden="true" />
              <h2
                id="audit-form-heading"
                ref={thanksRef}
                tabIndex={-1}
                className="mt-5 text-[26px] leading-tight font-bold outline-none md:text-[32px]"
              >
                Thanks{submitted.firstName ? `, ${submitted.firstName}` : ""}! We&rsquo;ve got your request.
              </h2>
              <p className="mx-auto mt-3 max-w-md">
                You&rsquo;ll hear from us within 1 business day. If you&rsquo;d rather book now, pick a time
                below.
              </p>
              <CalendlyEmbed name={submitted.name} email={submitted.email} />
            </div>
          ) : (
            <>
              <h2 id="audit-form-heading" className="text-[26px] leading-tight font-bold md:text-[32px]">
                Request your free Revenue Leak Audit
              </h2>
              <p className="mt-2 text-sm text-muted">
                Fields marked <span className="text-coral-600">*</span> are required.
              </p>

              <form ref={formRef} onSubmit={onSubmit} noValidate className="mt-8">
                <div className="grid gap-5 sm:grid-cols-2">
                  <Field id="audit-full_name" label="Full name" required error={errors.full_name}>
                    {textInput("full_name", { type: "text", autoComplete: "name" })}
                  </Field>
                  <Field id="audit-email" label="Work email" required error={errors.email} hint={emailHint}>
                    {textInput(
                      "email",
                      { type: "email", autoComplete: "email", inputMode: "email", spellCheck: false },
                      emailHint,
                    )}
                  </Field>
                  <Field id="audit-agency_name" label="Agency name" required error={errors.agency_name}>
                    {textInput("agency_name", { type: "text", autoComplete: "organization" })}
                  </Field>
                  <Field id="audit-website" label="Agency website" required error={errors.website}>
                    {textInput("website", {
                      type: "text",
                      inputMode: "url",
                      autoComplete: "url",
                      autoCapitalize: "none",
                      spellCheck: false,
                      placeholder: "agency.com",
                    })}
                  </Field>

                  <SelectField name="role" label="Your role" options={ROLE_OPTIONS} value={fields.role} error={errors.role} onChange={update} />
                  <SelectField name="team_size" label="Team size" options={TEAM_SIZE_OPTIONS} value={fields.team_size} error={errors.team_size} onChange={update} />
                  <SelectField name="ad_spend" label="Monthly ad spend you manage" options={AD_SPEND_OPTIONS} value={fields.ad_spend} error={errors.ad_spend} onChange={update} />
                  <SelectField name="headache" label="Biggest headache right now" options={HEADACHE_OPTIONS} value={fields.headache} error={errors.headache} onChange={update} />

                  <Field id="audit-notes" label="Anything else we should know?" optional error={errors.notes} className="sm:col-span-2">
                    <textarea
                      id="audit-notes"
                      name="notes"
                      rows={4}
                      value={fields.notes}
                      maxLength={MAX_LENGTHS.notes}
                      onChange={(e) => update("notes", e.target.value)}
                      aria-invalid={errors.notes ? true : undefined}
                      aria-describedby={describedBy("notes")}
                      className={cn(inputBase, "resize-y py-3", errors.notes ? "border-coral-600" : "border-line")}
                    />
                  </Field>
                </div>

                {/* Attribution: lets us see which outreach (and which person) a lead came from. */}
                {ATTRIBUTION_KEYS.map((key) => (
                  <input key={key} type="hidden" name={key} defaultValue="" />
                ))}

                {/* Honeypot: hidden from people, bots tend to fill it in. */}
                <div aria-hidden="true" className="absolute -left-[9999px] h-px w-px overflow-hidden">
                  <label htmlFor="audit-company_fax">Company fax</label>
                  <input id="audit-company_fax" name="company_fax" type="text" tabIndex={-1} autoComplete="off" />
                </div>

                {status === "error" && (
                  <div role="alert" className="mt-6 rounded-xl border border-coral-500/30 bg-coral-500/5 p-4 text-sm text-ink-700">
                    Sorry, something went wrong sending your request. Please try again
                    {isConfigured(siteConfig.contactEmail) ? (
                      <>
                        , or email us at{" "}
                        <a
                          className="font-semibold text-brand-700 underline underline-offset-2"
                          href={`mailto:${siteConfig.contactEmail}?subject=${encodeURIComponent("Revenue Leak Audit request")}`}
                        >
                          {siteConfig.contactEmail}
                        </a>
                        .
                      </>
                    ) : (
                      " in a moment."
                    )}
                  </div>
                )}

                <button
                  type="submit"
                  disabled={status === "submitting"}
                  aria-busy={status === "submitting"}
                  className="mt-7 inline-flex h-14 w-full items-center justify-center gap-2 rounded-full bg-primary text-base font-semibold text-on-primary transition-[background-color,box-shadow] duration-200 hover:bg-primary-hover hover:shadow-[0_0_0_4px_color-mix(in_srgb,var(--primary)_18%,transparent),0_10px_28px_-6px_color-mix(in_srgb,var(--primary)_55%,transparent)] disabled:cursor-wait disabled:opacity-80"
                >
                  {status === "submitting" ? (
                    <>
                      <LoaderCircle className="size-5 animate-spin" strokeWidth={2} aria-hidden="true" />
                      Sending&hellip;
                    </>
                  ) : (
                    "Request My Audit"
                  )}
                </button>
                <p className="mt-3 text-center text-sm text-muted">
                  We&rsquo;ll reply within 1 business day to book your audit call.
                </p>
              </form>
            </>
          )}
          </div>
        </div>
      </Container>
    </section>
  );
}
