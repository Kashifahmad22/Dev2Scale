"use client";

import { useEffect, useRef, useState } from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { AlertCircle, CheckCircle2, ChevronDown, Loader2, MessageCircle } from "lucide-react";
import { GapPicker } from "@/components/sections/home/GapPicker";
import { Button } from "@/components/ui/Button";
import { getWhatsAppUrl, siteConfig } from "@/config/site";
import { budgetOptions, consultationOptions, timelineOptions } from "@/data/agency";
import { NEED_TO_SERVICE, PREFILL_EVENT, type FormPrefill } from "@/lib/prefill";
import {
  HONEYPOT_FIELD,
  LIMITS,
  formatEnquiryMessage,
  normaliseEnquiry,
  validateEnquiry,
  type Enquiry,
  type EnquiryField,
  type EnquiryResponse,
  type FieldErrors,
} from "@/lib/enquiry";
import { cn } from "@/lib/utils";

interface DirectChannel {
  label: string;
  href: string;
}

interface ContactFormProps {
  /** Other ways to reach us, shown beside the confirmation. */
  channels: DirectChannel[];
  /** Quick launcher (homepage): name, one contact detail and the challenge only. */
  compact?: boolean;
  className?: string;
}

type Status = "idle" | "submitting" | "success" | "handoff" | "error";

/**
 * Enquiry form. One flow, whatever is configured on the server:
 *
 * 1. Validate, then POST to /api/contact.
 * 2. `delivered: true`: the brief is in our inbox; say so.
 * 3. `fallback: "handoff"` (no channel configured, or a provider outage, or we
 *    couldn't reach the server): hand the same brief to WhatsApp or email,
 *    already typed. We say it reaches us when they tap Send, never that it was
 *    delivered.
 *
 * The page never knows or mentions which case applies, so adding
 * RESEND_API_KEY switches on direct delivery with no change here.
 */
export function ContactForm({ channels, compact = false, className }: ContactFormProps) {
  const pathname = usePathname();
  const [status, setStatus] = useState<Status>("idle");
  const [errors, setErrors] = useState<FieldErrors>({});
  const [serverMessage, setServerMessage] = useState("");
  /** Last enquiry handed over; restored if the visitor goes back to edit it. */
  const [draft, setDraft] = useState<Enquiry | null>(null);
  const [links, setLinks] = useState<{ whatsapp: string; email: string }>({ whatsapp: "", email: "" });
  const [opened, setOpened] = useState(false);
  const startedAt = useRef<number>(0);
  const formRef = useRef<HTMLFormElement>(null);
  const statusRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    startedAt.current = Date.now();
  }, []);

  // Context pre-fill: ?need=<key> on load, and the homepage gap picker's event.
  // A message the visitor has typed, or a service they picked, is never overwritten.
  useEffect(() => {
    const apply = ({ service, message }: FormPrefill) => {
      const form = formRef.current;
      if (!form) return;
      const field = form.elements.namedItem("service") as HTMLSelectElement | HTMLInputElement | null;
      if (field && service && (!field.value || field.dataset.prefilled === "true")) {
        field.value = service;
        field.dataset.prefilled = "true";
      }
      const text = form.elements.namedItem("message") as HTMLTextAreaElement | null;
      if (text && message !== undefined && (!text.value.trim() || text.dataset.prefilled === "true")) {
        text.value = message;
        text.dataset.prefilled = "true";
      }
    };
    const need = new URLSearchParams(window.location.search).get("need");
    if (need && NEED_TO_SERVICE[need]) apply({ service: NEED_TO_SERVICE[need] });
    const onPrefill = (e: Event) => apply((e as CustomEvent<FormPrefill>).detail);
    window.addEventListener(PREFILL_EVENT, onPrefill);
    return () => window.removeEventListener(PREFILL_EVENT, onPrefill);
  }, []);

  useEffect(() => {
    if (status === "success" || status === "error" || status === "handoff") statusRef.current?.focus();
  }, [status]);

  function handOff(enquiry: Enquiry) {
    const pageUrl = `${siteConfig.url}${pathname}`;
    const whatsapp = getWhatsAppUrl(formatEnquiryMessage(enquiry, pageUrl)) ?? "";
    const subject = `Enquiry from ${enquiry.name}`;
    const email = siteConfig.contact.email
      ? `mailto:${siteConfig.contact.email}?subject=${encodeURIComponent(subject)}&body=${encodeURIComponent(formatEnquiryMessage(enquiry, pageUrl, "plain"))}`
      : "";
    // Usually still inside the tap's activation window; if a browser blocks it, the button below does the same.
    const win = whatsapp ? window.open(whatsapp, "_blank") : null;
    if (win) win.opener = null;
    setOpened(Boolean(win));
    setLinks({ whatsapp, email });
    setStatus("handoff");
  }

  async function handleSubmit(event: React.FormEvent<HTMLFormElement>) {
    event.preventDefault();
    if (status === "submitting") return;

    const raw = Object.fromEntries(new FormData(event.currentTarget).entries());
    // Compact form: one "email or phone" box fills whichever field it looks like.
    if (compact) {
      const reach = String(raw.reach ?? "").trim();
      if (reach.includes("@")) raw.email = reach;
      else raw.phone = reach;
    }
    const enquiry = normaliseEnquiry(raw);
    const clientErrors = validateEnquiry(enquiry);
    setErrors(clientErrors);
    setServerMessage("");
    const firstError = Object.keys(clientErrors)[0] as EnquiryField | undefined;
    if (firstError) {
      const name = compact && (firstError === "email" || firstError === "phone") ? "reach" : firstError;
      formRef.current?.querySelector<HTMLElement>(`[name="${name}"]`)?.focus();
      return;
    }

    setDraft(enquiry);
    setStatus("submitting");
    let data: EnquiryResponse | null = null;
    try {
      const res = await fetch("/api/contact", {
        method: "POST",
        headers: { "content-type": "application/json" },
        body: JSON.stringify({
          ...enquiry,
          [HONEYPOT_FIELD]: String(raw[HONEYPOT_FIELD] ?? ""),
          startedAt: startedAt.current,
          page: pathname,
        }),
      });
      data = (await res.json()) as EnquiryResponse;
    } catch {
      // Offline, or the server didn't answer: the handoff still gets the brief to us.
    }

    if (!data || (data.ok && !data.delivered)) {
      handOff(enquiry);
      return;
    }
    if (data.ok) {
      setDraft(null);
      setStatus("success");
      return;
    }
    if (data.errors) setErrors(data.errors);
    setServerMessage(data.message);
    setStatus("error");
  }

  const surface = cn(
    compact ? "theme-dark min-w-0 bg-[#0A1020] p-5 sm:p-8 lg:p-10" : "rounded-xl border bg-card p-6 sm:p-8",
    className,
  );

  if (status === "success") {
    return (
      <div className={surface}>
        <div ref={statusRef} tabIndex={-1} role="status" className="focus:outline-none">
          <CheckCircle2 size={28} className="text-success" aria-hidden />
          <h2 className="mt-4 text-2xl font-semibold text-ink">Thanks. Your message is in our inbox.</h2>
          <p className="mt-3 text-ink-soft">
            We’ll read it properly and reply by email or WhatsApp with questions or a time to talk.
          </p>
          <Button variant="secondary" className="mt-6" onClick={() => setStatus("idle")}>
            Send another message
          </Button>
        </div>
      </div>
    );
  }

  if (status === "handoff") {
    return (
      <div className={surface}>
        <div ref={statusRef} tabIndex={-1} role="status" className="focus:outline-none">
          <MessageCircle size={28} className="text-success" aria-hidden />
          <h2 className="mt-4 text-2xl font-semibold text-ink">Your brief is ready. One tap to send it.</h2>
          <p className="mt-3 text-ink-soft">
            {links.whatsapp
              ? opened
                ? `We’ve opened a WhatsApp chat with Dev2Scale (${siteConfig.contact.phone}) with everything typed out. Tap Send there and we’ll reply in the same chat.`
                : `Everything you wrote is typed out for our WhatsApp (${siteConfig.contact.phone}). Open the chat, tap Send, and we’ll reply there.`
              : "Everything you wrote is typed out in an email to us. Open it and tap Send, and we’ll reply there."}
          </p>
          <div className="mt-6 flex flex-wrap items-center gap-3">
            {links.whatsapp ? (
              <Button href={links.whatsapp} arrow="external">
                {opened ? "Open WhatsApp again" : "Send on WhatsApp"}
              </Button>
            ) : null}
            {links.email ? (
              <Button href={links.email} variant={links.whatsapp ? "secondary" : "primary"} arrow={false}>
                Send by email instead
              </Button>
            ) : null}
          </div>
          <p className="mt-5 flex flex-wrap items-center gap-x-5 gap-y-2 text-sm text-ink-soft">
            <button
              type="button"
              onClick={() => setStatus("idle")}
              className="min-h-11 font-medium text-accent underline-offset-2 hover:underline"
            >
              Edit my message
            </button>
            {channels
              .filter((c) => c.href.includes("calendly"))
              .map((c) => (
                <a key={c.href} href={c.href} target="_blank" rel="noopener noreferrer" className="font-medium text-accent underline-offset-2 hover:underline">
                  {c.label}
                </a>
              ))}
          </p>
        </div>
      </div>
    );
  }

  const busy = status === "submitting";
  return (
    <form ref={formRef} onSubmit={handleSubmit} noValidate className={surface} aria-describedby="form-note">
      <div className="flex items-baseline justify-between gap-4">
        <h2 className="text-xl font-semibold text-ink sm:text-2xl">{compact ? "Send us a message" : "Tell us where you’re stuck"}</h2>
        <span className="label hidden text-ink-muted sm:inline">{compact ? "1 minute" : "2 minutes"}</span>
      </div>
      <p id="form-note" className={cn("mt-2 text-sm text-ink-soft", compact && "max-sm:sr-only")}>
        {compact
          ? "Three lines are enough. We’ll come back with questions or a time to talk."
          : "Add an email or a phone number, whichever you’d like us to reply on."}
      </p>

      <fieldset disabled={busy} className={cn("grid sm:grid-cols-2", compact ? "mt-4 gap-4" : "mt-6 gap-5")}>
        <legend className="sr-only">Your details</legend>
        <Field name="name" index={compact ? "01" : undefined} label="Your name" required autoComplete="name" maxLength={LIMITS.name} error={errors.name} defaultValue={draft?.name} />
        {compact ? (
          <div>
            <FieldLabel htmlFor="field-reach" index="02" required>
              Email or WhatsApp number
            </FieldLabel>
            <input
              id="field-reach"
              name="reach"
              required
              maxLength={LIMITS.email}
              defaultValue={draft?.email || draft?.phone}
              aria-invalid={errors.email || errors.phone ? true : undefined}
              aria-describedby={errors.email || errors.phone ? "error-reach" : undefined}
              className="field field-line h-12"
            />
            <FieldError id="error-reach" message={errors.email ?? errors.phone} />
            <input type="hidden" name="service" defaultValue={draft?.service} />
          </div>
        ) : (
          <>
            <Field name="business" label="Business name" autoComplete="organization" maxLength={LIMITS.business} error={errors.business} defaultValue={draft?.business} />
            <Field name="email" label="Email" type="email" autoComplete="email" inputMode="email" maxLength={LIMITS.email} error={errors.email} defaultValue={draft?.email} />
            <Field name="phone" label="Phone / WhatsApp" type="tel" autoComplete="tel" inputMode="tel" maxLength={LIMITS.phone} error={errors.phone} defaultValue={draft?.phone} />
          </>
        )}
        {compact ? <GapPicker index="03" className="sm:col-span-2" /> : null}
        <div className="sm:col-span-2">
          <FieldLabel htmlFor="field-message" index={compact ? "04" : undefined} required>
            What’s the challenge right now?
          </FieldLabel>
          <textarea
            id="field-message"
            name="message"
            rows={compact ? 3 : 5}
            required
            maxLength={LIMITS.message}
            defaultValue={draft?.message}
            aria-invalid={errors.message ? true : undefined}
            aria-describedby={errors.message ? "error-message" : undefined}
            onInput={(e) => {
              e.currentTarget.dataset.prefilled = "false";
            }}
            placeholder="E.g. Enquiries come in on WhatsApp and Instagram, but nobody follows up after the first reply…"
            className={cn("field py-3", compact ? "field-line min-h-[5.5rem]" : "min-h-[8.5rem]")}
          />
          <FieldError id="error-message" message={errors.message} />
        </div>
        {compact ? null : (
          <div className="grid gap-5 sm:col-span-2 sm:grid-cols-3">
            <SelectField name="service" label="Kind of help" options={consultationOptions} error={errors.service} value={draft?.service} />
            <SelectField name="timeline" label="Timeline" options={timelineOptions} error={errors.timeline} value={draft?.timeline} />
            <SelectField name="budget" label="Budget & scope" options={budgetOptions} error={errors.budget} value={draft?.budget} />
          </div>
        )}
        {/* Honeypot: hidden from people and assistive tech. */}
        <div aria-hidden className="absolute -left-[9999px] h-0 w-0 overflow-hidden">
          <label>
            Leave this empty
            <input type="text" name={HONEYPOT_FIELD} tabIndex={-1} autoComplete="off" />
          </label>
        </div>
      </fieldset>

      <div aria-live="polite">
        {status === "error" ? (
          <div
            ref={statusRef}
            tabIndex={-1}
            role="alert"
            className="mt-5 flex gap-3 rounded-lg border border-danger/25 bg-danger-soft p-4 text-sm focus:outline-none"
          >
            <AlertCircle size={18} className="mt-0.5 flex-none text-danger" aria-hidden />
            <div>
              <p className="font-medium text-ink">{serverMessage}</p>
              <p className="mt-1 text-ink-soft">Your details are still filled in. You can also reach us directly:</p>
              <ChannelLinks channels={channels} className="mt-2" />
            </div>
          </div>
        ) : null}
      </div>

      <div className="mt-5 flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between">
        <Button type="submit" size="lg" variant={compact ? "inverse" : "primary"} disabled={busy} arrow={busy ? false : "right"}>
          {busy ? (
            <>
              <Loader2 size={18} className="animate-spin" aria-hidden /> Sending…
            </>
          ) : (
            "Send enquiry"
          )}
        </Button>
        <p className="text-xs leading-relaxed text-ink-muted sm:max-w-[16rem]">
          We use your details only to reply. See our{" "}
          <Link href="/privacy" className="underline underline-offset-2 hover:text-accent">
            privacy policy
          </Link>
          .
        </p>
      </div>
    </form>
  );
}

function ChannelLinks({ channels, className }: { channels: DirectChannel[]; className?: string }) {
  return (
    <ul className={cn("flex flex-wrap gap-x-5 gap-y-2", className)}>
      {channels.map((c) => {
        const web = c.href.startsWith("http");
        return (
          <li key={c.href}>
            <a
              href={c.href}
              {...(web ? { target: "_blank", rel: "noopener noreferrer" } : {})}
              className="font-medium text-accent underline-offset-2 hover:underline"
            >
              {c.label}
            </a>
          </li>
        );
      })}
    </ul>
  );
}

function FieldLabel({ htmlFor, children, required, index }: { htmlFor: string; children: React.ReactNode; required?: boolean; index?: string }) {
  return (
    <label htmlFor={htmlFor} className={cn("block text-sm font-medium text-ink", index ? "mb-0" : "mb-2")}>
      {index ? <span aria-hidden className="mr-2 font-mono text-xs text-brand-orange">[{index}]</span> : null}
      {children}
      {required ? (
        <span aria-hidden className="text-accent">
          {" "}
          *
        </span>
      ) : (
        <span className="font-normal text-ink-muted"> (optional)</span>
      )}
    </label>
  );
}

function FieldError({ id, message }: { id: string; message?: string }) {
  if (!message) return null;
  return (
    <p id={id} className="mt-1.5 flex items-center gap-1.5 text-sm text-danger">
      <AlertCircle size={14} aria-hidden /> {message}
    </p>
  );
}

function Field({
  name,
  label,
  error,
  required,
  type = "text",
  index,
  ...rest
}: {
  /** Numbered hairline style (homepage). */
  index?: string;
  name: EnquiryField;
  label: string;
  error?: string;
  required?: boolean;
  type?: string;
} & Omit<React.InputHTMLAttributes<HTMLInputElement>, "name" | "type">) {
  const id = `field-${name}`;
  // Email and phone are each optional, but one of them is needed.
  const contactField = name === "email" || name === "phone";
  const optionalLabel = contactField ? undefined : required;
  return (
    <div>
      {contactField ? (
        <label htmlFor={id} className="mb-2 block text-sm font-medium text-ink">
          {label}
          <span className="font-normal text-ink-muted"> {name === "email" ? "(or phone)" : "(or email)"}</span>
        </label>
      ) : (
        <FieldLabel htmlFor={id} index={index} required={optionalLabel}>
          {label}
        </FieldLabel>
      )}
      <input
        id={id}
        name={name}
        type={type}
        required={required}
        aria-invalid={error ? true : undefined}
        aria-describedby={error ? `error-${name}` : undefined}
        className={cn("field h-12", index && "field-line")}
        {...rest}
      />
      <FieldError id={`error-${name}`} message={error} />
    </div>
  );
}

function SelectField({
  name,
  label,
  options,
  error,
  value,
}: {
  name: EnquiryField;
  label: string;
  options: readonly string[];
  error?: string;
  /** Initial choice (restored draft). */
  value?: string;
}) {
  const id = `field-${name}`;
  return (
    <div>
      <FieldLabel htmlFor={id}>{label}</FieldLabel>
      <div className="relative">
        <select
          id={id}
          name={name}
          defaultValue={value ?? ""}
          // A visitor's own choice is never replaced by a later pre-fill.
          onChange={(e) => {
            e.currentTarget.dataset.prefilled = "false";
          }}
          aria-invalid={error ? true : undefined}
          aria-describedby={error ? `error-${name}` : undefined}
          className="field h-12 appearance-none pr-10"
        >
          <option value="">Select…</option>
          {options.map((o) => (
            <option key={o} value={o}>
              {o}
            </option>
          ))}
        </select>
        <ChevronDown
          size={16}
          aria-hidden
          className="pointer-events-none absolute right-3.5 top-1/2 -translate-y-1/2 text-ink-muted"
        />
      </div>
      <FieldError id={`error-${name}`} message={error} />
    </div>
  );
}
