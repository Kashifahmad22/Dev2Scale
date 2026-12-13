/**
 * Enquiry validation shared by the contact form (client) and the API route
 * (server). Pure functions — no environment access here.
 */
import { budgetOptions, consultationOptions, timelineOptions } from "@/content/agency";

export interface Enquiry {
  name: string;
  email: string;
  phone: string;
  business: string;
  service: string;
  budget: string;
  timeline: string;
  message: string;
}

export type EnquiryField = keyof Enquiry;
export type FieldErrors = Partial<Record<EnquiryField, string>>;

export const LIMITS = {
  name: 80,
  email: 120,
  phone: 20,
  business: 120,
  message: 2000,
  minMessage: 10,
} as const;

/** Minimum milliseconds between rendering the form and submitting it. */
export const MIN_FILL_MS = 2500;
/** Hidden honeypot field name — humans never see or fill it. */
export const HONEYPOT_FIELD = "company_site";

const EMAIL_RE = /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/;
const PHONE_RE = /^\+?[0-9\s\-()]{8,20}$/;

function str(value: unknown): string {
  return typeof value === "string" ? value.trim() : "";
}

export function normaliseEnquiry(raw: Record<string, unknown>): Enquiry {
  return {
    name: str(raw.name),
    email: str(raw.email).toLowerCase(),
    phone: str(raw.phone),
    business: str(raw.business),
    service: str(raw.service),
    budget: str(raw.budget),
    timeline: str(raw.timeline),
    message: str(raw.message),
  };
}

/**
 * `requireContact` (default true): an email or phone is needed so we can reply.
 * The WhatsApp handoff turns it off — the message arrives from the visitor's
 * own WhatsApp number, which is how we reply.
 */
export function validateEnquiry(e: Enquiry, { requireContact = true }: { requireContact?: boolean } = {}): FieldErrors {
  const errors: FieldErrors = {};

  if (e.name.length < 2) errors.name = "Please tell us your name.";
  else if (e.name.length > LIMITS.name) errors.name = `Please keep this under ${LIMITS.name} characters.`;

  if (requireContact && !e.email && !e.phone) {
    errors.email = "Add an email or a phone number so we can reply.";
  }
  if (e.email && (!EMAIL_RE.test(e.email) || e.email.length > LIMITS.email)) {
    errors.email = "That email address doesn’t look right.";
  }
  if (e.phone && !PHONE_RE.test(e.phone)) {
    errors.phone = "Use digits only, with country code if outside India.";
  }

  if (e.business.length > LIMITS.business) {
    errors.business = `Please keep this under ${LIMITS.business} characters.`;
  }

  if (e.service && !(consultationOptions as readonly string[]).includes(e.service)) {
    errors.service = "Please choose an option from the list.";
  }
  if (e.budget && !(budgetOptions as readonly string[]).includes(e.budget)) {
    errors.budget = "Please choose an option from the list.";
  }
  if (e.timeline && !(timelineOptions as readonly string[]).includes(e.timeline)) {
    errors.timeline = "Please choose an option from the list.";
  }

  if (e.message.length < LIMITS.minMessage) {
    errors.message = "A sentence or two about what you need helps us reply usefully.";
  } else if (e.message.length > LIMITS.message) {
    errors.message = `Please keep this under ${LIMITS.message} characters.`;
  }

  return errors;
}

/**
 * The enquiry as a WhatsApp message (plain text, WhatsApp *bold* labels).
 * Empty fields are left out. Used for the click-to-WhatsApp handoff: the
 * visitor sees this text in their own WhatsApp and taps Send.
 */
export function formatEnquiryForWhatsApp(e: Enquiry, pageUrl?: string): string {
  const rows: [string, string][] = [
    ["Name", e.name],
    ["Business", e.business],
    ["Email", e.email],
    ["Phone", e.phone],
    ["Kind of help", e.service],
    ["Timeline", e.timeline],
    ["Budget", e.budget],
  ];
  const details = rows
    .filter(([, value]) => value)
    .map(([label, value]) => `*${label}:* ${value}`)
    .join("\n");
  return [
    "Hi Dev2Scale, I’d like to talk about my business.",
    details,
    `*What’s the challenge:*\n${e.message}`,
    pageUrl ? `(Sent from the enquiry form on ${pageUrl})` : "",
  ]
    .filter(Boolean)
    .join("\n\n");
}

export type EnquiryResponse =
  | { ok: true }
  | {
      ok: false;
      code: "validation" | "not_configured" | "rate_limited" | "spam" | "delivery_failed" | "bad_request";
      message: string;
      errors?: FieldErrors;
    };
