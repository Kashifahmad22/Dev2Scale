"use client";

import { useEffect, useRef, useState } from "react";
import { usePathname } from "next/navigation";
import { AlertCircle, CheckCircle2, ChevronDown, Loader2, MessageCircle } from "lucide-react";
import { Button } from "@/components/ui/Button";
import { getWhatsAppUrl, siteConfig } from "@/config/site";
import { budgetOptions, consultationOptions, timelineOptions } from "@/content/agency";
import { NEED_TO_SERVICE, PREFILL_EVENT, type FormPrefill } from "@/lib/prefill";
import {
  HONEYPOT_FIELD,
  LIMITS,
  formatEnquiryForWhatsApp,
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
  /** Server-computed: is at least one delivery channel configured? */
  configured: boolean;
  /** Alternatives shown when the form is unavailable or fails. */
  channels: DirectChannel[];
  tone?: "light" | "dark";
  className?: string;
}

type Status = "idle" | "submitting" | "success" | "handoff" | "error";
/** Did the background copy to our inbox/webhook go through? */
type InboxCopy = "none" | "pending" | "sent" | "failed";

/** The business WhatsApp chat, if a valid number is configured (site.ts). */
const WHATSAPP_BASE = getWhatsAppUrl();

/**
 * Enquiry form.
 *
 * Primary path — WhatsApp handoff: after validation the visitor's WhatsApp
 * opens (app on phones, WhatsApp Web on desktop) in a chat with our number,
 * with the whole enquiry already typed; they tap Send. We never claim it was
 * delivered — the confirmation says the message is waiting for their Send.
 * If an email/webhook channel is configured too, a copy goes there in the
 * background, so the enquiry isn't lost if they don't send.
 *
 * Without WhatsApp: success is shown only after /api/contact confirms that a
 * delivery channel accepted the message. With neither, the form is disabled
 * and says so (see production-readiness skill).
 */
export function ContactForm({ configured, channels, tone = "light", className }: ContactFormProps) {
  const pathname = usePathname();
  const [status, setStatus] = useState<Status>("idle");
  const [errors, setErrors] = useState<FieldErrors>({});
  const [serverMessage, setServerMessage] = useState("");
  /** Last enquiry sent to WhatsApp — restored if the visitor goes back to edit it. */
  const [draft, setDraft] = useState<Enquiry | null>(null);
  const [waLink, setWaLink] = useState("");
  const [waBlocked, setWaBlocked] = useState(false);
  const [inboxCopy, setInboxCopy] = useState<InboxCopy>("none");
  const viaWhatsApp = Boolean(WHATSAPP_BASE);
  const canSend = viaWhatsApp || configured;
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
      const select = form.elements.namedItem("service") as HTMLSelectElement | null;
      if (select && service && (!select.value || select.dataset.prefilled === "true")) {
        select.value = service;
        select.dataset.prefilled = "true";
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

  const dark = tone === "dark";

  /** Background copy to the configured inbox/webhook. Never blocks or replaces the WhatsApp handoff. */
  async function sendCopy(enquiry: Enquiry, honeypot: string) {
    setInboxCopy("pending");
    try {
      const res = await fetch("/api/contact", {
        method: "POST",
        headers: { "content-type": "application/json" },
        keepalive: true, // survives the tab switching to WhatsApp
        body: JSON.stringify({ ...enquiry, [HONEYPOT_FIELD]: honeypot, startedAt: startedAt.current, page: pathname }),
      });
      const data = (await res.json().catch(() => null)) as EnquiryResponse | null;
      setInboxCopy(res.ok && data?.ok ? "sent" : "failed");
    } catch {
      setInboxCopy("failed");
    }
  }

  function handleSubmit(event: React.FormEvent<HTMLFormElement>) {
    event.preventDefault();
    if (!canSend || status === "submitting") return;

    if (viaWhatsApp && WHATSAPP_BASE) {
      const raw = Object.fromEntries(new FormData(event.currentTarget).entries());
      const enquiry = normaliseEnquiry(raw);
      const clientErrors = validateEnquiry(enquiry, { requireContact: false });
      setErrors(clientErrors);
      setServerMessage("");
      const firstError = Object.keys(clientErrors)[0] as EnquiryField | undefined;
      if (firstError) {
        formRef.current?.querySelector<HTMLElement>(`[name="${firstError}"]`)?.focus();
        return;
      }
      const text = formatEnquiryForWhatsApp(enquiry, `${siteConfig.url}${pathname}`);
      const url = `${WHATSAPP_BASE}?text=${encodeURIComponent(text)}`;
      // Open synchronously inside the submit gesture, before any await, so pop-up blockers allow it.
      const win = window.open(url, "_blank");
      if (win) win.opener = null;
      setWaBlocked(!win);
      setWaLink(url);
      setDraft(enquiry);
      setStatus("handoff");
      // The server requires an email or phone; without one, WhatsApp is the only copy.
      if (configured && (enquiry.email || enquiry.phone)) void sendCopy(enquiry, String(raw[HONEYPOT_FIELD] ?? ""));
      else setInboxCopy("none");
      return;
    }

    void submitToServer(event.currentTarget);
  }

  async function submitToServer(formEl: HTMLFormElement) {

    const form = new FormData(formEl);
    const raw = Object.fromEntries(form.entries());
    const enquiry = normaliseEnquiry(raw);
    const clientErrors = validateEnquiry(enquiry);
    setErrors(clientErrors);
    setServerMessage("");

    const firstError = Object.keys(clientErrors)[0] as EnquiryField | undefined;
    if (firstError) {
      formRef.current?.querySelector<HTMLElement>(`[name="${firstError}"]`)?.focus();
      return;
    }

    setStatus("submitting");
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
      const data = (await res.json().catch(() => null)) as EnquiryResponse | null;
      if (res.ok && data?.ok) {
        setStatus("success");
        formRef.current?.reset();
        return;
      }
      if (data && !data.ok && data.errors) setErrors(data.errors);
      setServerMessage(
        data && !data.ok ? data.message : "Something went wrong sending your message. Please try again.",
      );
      setStatus("error");
    } catch {
      setServerMessage("We couldn’t reach the server. Check your connection and try again.");
      setStatus("error");
    }
  }

  const surface = cn(
    "rounded-xl border p-6 sm:p-8",
    dark ? "border-white/10 bg-white text-ink" : "bg-card",
    className,
  );

  if (status === "success") {
    return (
      <div className={surface}>
        <div ref={statusRef} tabIndex={-1} role="status" className="focus:outline-none">
          <CheckCircle2 size={28} className="text-success" aria-hidden />
          <h2 className="mt-4 text-2xl font-semibold text-ink">Thanks — your message has been sent.</h2>
          <p className="mt-3 text-ink-soft">
            It has reached our inbox. We’ll read it properly and reply by email or WhatsApp with
            questions or a time to talk.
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
          <h2 className="mt-4 text-2xl font-semibold text-ink">
            {waBlocked ? "One more step: open WhatsApp" : "Almost done: tap Send in WhatsApp"}
          </h2>
          <p className="mt-3 text-ink-soft">
            {waBlocked
              ? "Your browser stopped WhatsApp from opening. Use the button below. Your enquiry is already typed out for us."
              : `WhatsApp has opened a chat with Dev2Scale (${siteConfig.contact.phone}) with your enquiry typed out. It reaches us when you tap Send there.`}
          </p>
          {inboxCopy === "sent" ? (
            <p className="mt-2 flex items-center gap-1.5 text-sm text-ink-soft">
              <CheckCircle2 size={14} className="text-success" aria-hidden /> A copy has also reached our inbox.
            </p>
          ) : null}
          <div className="mt-6 flex flex-wrap items-center gap-3">
            <Button href={waLink} arrow="external">
              {waBlocked ? "Open WhatsApp" : "Open WhatsApp again"}
            </Button>
            <Button variant="secondary" onClick={() => setStatus("idle")}>
              Edit my message
            </Button>
          </div>
          <p className="mt-5 text-sm text-ink-muted">
            No WhatsApp on this device? Reach us another way:
          </p>
          <ChannelLinks channels={channels.filter((c) => !c.href.includes("wa.me"))} className="mt-2 text-sm" />
        </div>
      </div>
    );
  }

  return (
    <form ref={formRef} onSubmit={handleSubmit} noValidate className={surface} aria-describedby="form-note">
      <div className="flex items-baseline justify-between gap-4">
        <h2 className="text-xl font-semibold text-ink sm:text-2xl">Tell us where you’re stuck</h2>
        <span className="label hidden text-ink-muted sm:inline">2 minutes</span>
      </div>
      <p id="form-note" className="mt-2 text-sm text-ink-soft">
        Fields marked <span aria-hidden>*</span>
        <span className="sr-only">with an asterisk</span> are required.{" "}
        {viaWhatsApp
          ? "Sending opens WhatsApp with your enquiry typed out to us. You see it before you tap Send."
          : "Add an email or a phone number — whichever you prefer we use."}
      </p>

      {!canSend ? (
        <div className="mt-5 rounded-lg border border-warning/25 bg-warning-soft p-4 text-sm text-ink-soft" role="note">
          <p className="font-medium text-ink">Online enquiries aren’t switched on yet.</p>
          <p className="mt-1">
            This form isn’t connected to an inbox, so it can’t send messages right now. Please use one
            of these instead:
          </p>
          <ChannelLinks channels={channels} className="mt-3" />
        </div>
      ) : null}

      <fieldset disabled={!canSend || status === "submitting"} className="mt-6 grid gap-5 sm:grid-cols-2">
        <legend className="sr-only">Your details</legend>
        <Field name="name" label="Your name" required autoComplete="name" maxLength={LIMITS.name} error={errors.name} defaultValue={draft?.name} />
        <Field name="business" label="Business name" autoComplete="organization" maxLength={LIMITS.business} error={errors.business} defaultValue={draft?.business} />
        <Field name="email" label="Email" type="email" autoComplete="email" inputMode="email" maxLength={LIMITS.email} error={errors.email} defaultValue={draft?.email} contactOptional={viaWhatsApp} />
        <Field name="phone" label="Phone / WhatsApp" type="tel" autoComplete="tel" inputMode="tel" maxLength={LIMITS.phone} error={errors.phone} defaultValue={draft?.phone} contactOptional={viaWhatsApp} />
        <div className="sm:col-span-2">
          <FieldLabel htmlFor="field-message" required>
            What’s the challenge right now?
          </FieldLabel>
          <textarea
            id="field-message"
            name="message"
            rows={5}
            required
            maxLength={LIMITS.message}
            defaultValue={draft?.message}
            aria-invalid={errors.message ? true : undefined}
            aria-describedby={errors.message ? "error-message" : undefined}
            onInput={(e) => {
              e.currentTarget.dataset.prefilled = "false";
            }}
            placeholder="E.g. Enquiries come in on WhatsApp and Instagram, but nobody follows up after the first reply…"
            className="field min-h-[8.5rem] py-3"
          />
          <FieldError id="error-message" message={errors.message} />
        </div>
        <div className="grid gap-5 sm:col-span-2 sm:grid-cols-3">
          <SelectField name="service" label="Kind of help" options={consultationOptions} error={errors.service} value={draft?.service} />
          <SelectField name="timeline" label="Timeline" options={timelineOptions} error={errors.timeline} value={draft?.timeline} />
          <SelectField name="budget" label="Budget" options={budgetOptions} error={errors.budget} value={draft?.budget} />
        </div>
        {/* Honeypot — hidden from people and assistive tech. */}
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

      <div className="mt-6 flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
        <Button type="submit" size="lg" disabled={!canSend || status === "submitting"} arrow={status === "submitting" ? false : "right"}>
          {status === "submitting" ? (
            <>
              <Loader2 size={18} className="animate-spin" aria-hidden /> Sending…
            </>
          ) : viaWhatsApp ? (
            <>
              {/* Icon hidden on the narrowest phones so the button fits the form at 320px. */}
              <MessageCircle size={18} aria-hidden className="hidden min-[360px]:block" /> Send on WhatsApp
            </>
          ) : (
            "Send enquiry"
          )}
        </Button>
        <p className="text-xs leading-relaxed text-ink-muted sm:max-w-[16rem]">
          We use your details only to reply. See our{" "}
          <a href="/privacy" className="underline underline-offset-2 hover:text-accent">
            privacy policy
          </a>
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

function FieldLabel({ htmlFor, children, required }: { htmlFor: string; children: React.ReactNode; required?: boolean }) {
  return (
    <label htmlFor={htmlFor} className="mb-2 block text-sm font-medium text-ink">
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
  contactOptional = false,
  ...rest
}: {
  name: EnquiryField;
  label: string;
  error?: string;
  required?: boolean;
  type?: string;
  /** WhatsApp handoff: email and phone are both simply optional. */
  contactOptional?: boolean;
} & Omit<React.InputHTMLAttributes<HTMLInputElement>, "name" | "type">) {
  const id = `field-${name}`;
  // Email and phone are each optional, but one of them is needed (unless contactOptional).
  const contactField = (name === "email" || name === "phone") && !contactOptional;
  const optionalLabel = contactField ? undefined : required;
  return (
    <div>
      {contactField ? (
        <label htmlFor={id} className="mb-2 block text-sm font-medium text-ink">
          {label}
          <span className="font-normal text-ink-muted"> {name === "email" ? "(or phone)" : "(or email)"}</span>
        </label>
      ) : (
        <FieldLabel htmlFor={id} required={optionalLabel}>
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
        className="field h-12"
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
