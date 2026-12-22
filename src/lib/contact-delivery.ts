/**
 * Server-only enquiry delivery. Never import this from a client component.
 *
 * Channels (configure one or both — see .env.example):
 *  - Email via the Resend REST API: RESEND_API_KEY, CONTACT_TO_EMAIL,
 *    CONTACT_FROM_EMAIL (a sender on a domain verified in Resend).
 *  - Webhook (n8n, Make, a CRM endpoint…): CONTACT_WEBHOOK_URL, optional
 *    CONTACT_WEBHOOK_SECRET sent as a Bearer token.
 *
 * An enquiry counts as delivered only if at least one channel accepts it.
 */
import { siteConfig } from "@/config/site";
import type { Enquiry } from "@/lib/enquiry";

const TIMEOUT_MS = 8000;

/** Every variable this module reads. Documented in .env.example. */
type ContactEnvVar =
  | "RESEND_API_KEY"
  | "CONTACT_TO_EMAIL"
  | "CONTACT_FROM_EMAIL"
  | "CONTACT_WEBHOOK_URL"
  | "CONTACT_WEBHOOK_SECRET";

function env(name: ContactEnvVar): string {
  return (process.env[name] ?? "").trim();
}

/** HTTPS only in production; plain http://localhost is allowed in development for testing. */
function isAllowedWebhook(url: string): boolean {
  if (/^https:\/\//.test(url)) return true;
  return process.env.NODE_ENV !== "production" && /^http:\/\/(localhost|127\.0\.0\.1)(:\d+)?\//.test(url);
}

export function deliveryChannels() {
  return {
    email: Boolean(env("RESEND_API_KEY") && env("CONTACT_TO_EMAIL") && env("CONTACT_FROM_EMAIL")),
    webhook: isAllowedWebhook(env("CONTACT_WEBHOOK_URL")),
  };
}

export function isContactConfigured(): boolean {
  const c = deliveryChannels();
  return c.email || c.webhook;
}

function escapeHtml(value: string): string {
  return value
    .replace(/&/g, "&amp;")
    .replace(/</g, "&lt;")
    .replace(/>/g, "&gt;")
    .replace(/"/g, "&quot;")
    .replace(/'/g, "&#39;");
}

async function postJson(url: string, body: unknown, headers: Record<string, string>) {
  const controller = new AbortController();
  const timer = setTimeout(() => controller.abort(), TIMEOUT_MS);
  try {
    const res = await fetch(url, {
      method: "POST",
      headers: { "content-type": "application/json", ...headers },
      body: JSON.stringify(body),
      signal: controller.signal,
      cache: "no-store",
    });
    if (!res.ok) throw new Error(`HTTP ${res.status}`);
  } finally {
    clearTimeout(timer);
  }
}

function rows(e: Enquiry): [string, string][] {
  return [
    ["Name", e.name],
    ["Email", e.email || "—"],
    ["Phone / WhatsApp", e.phone || "—"],
    ["Business", e.business || "—"],
    ["Interested in", e.service || "—"],
    ["Budget", e.budget || "—"],
    ["Timeline", e.timeline || "—"],
  ];
}

async function sendEmail(e: Enquiry, meta: { submittedAt: string; page: string }) {
  const table = rows(e)
    .map(
      ([k, v]) =>
        `<tr><td style="padding:6px 16px 6px 0;color:#475569;vertical-align:top">${k}</td><td style="padding:6px 0;color:#070D1F">${escapeHtml(v)}</td></tr>`,
    )
    .join("");
  const html = `<div style="font-family:system-ui,sans-serif;font-size:15px;line-height:1.5">
<h2 style="margin:0 0 12px;font-size:18px;color:#070D1F">New enquiry from ${escapeHtml(siteConfig.name)} website</h2>
<table style="border-collapse:collapse">${table}</table>
<p style="margin:16px 0 4px;color:#475569">Message</p>
<p style="margin:0;white-space:pre-wrap;color:#070D1F">${escapeHtml(e.message)}</p>
<p style="margin:20px 0 0;font-size:12px;color:#475569">Submitted ${escapeHtml(meta.submittedAt)} from ${escapeHtml(meta.page)}</p>
</div>`;
  const text = `${rows(e)
    .map(([k, v]) => `${k}: ${v}`)
    .join("\n")}\n\nMessage:\n${e.message}\n\nSubmitted ${meta.submittedAt} from ${meta.page}`;

  await postJson(
    "https://api.resend.com/emails",
    {
      from: env("CONTACT_FROM_EMAIL"),
      to: env("CONTACT_TO_EMAIL")
        .split(",")
        .map((s) => s.trim())
        .filter(Boolean),
      subject: `New enquiry: ${e.name}${e.service ? ` · ${e.service}` : ""}`,
      html,
      text,
      ...(e.email ? { reply_to: e.email } : {}),
    },
    { authorization: `Bearer ${env("RESEND_API_KEY")}` },
  );
}

async function sendWebhook(e: Enquiry, meta: { submittedAt: string; page: string }) {
  const secret = env("CONTACT_WEBHOOK_SECRET");
  await postJson(
    env("CONTACT_WEBHOOK_URL"),
    { source: "website", ...e, ...meta },
    secret ? { authorization: `Bearer ${secret}` } : {},
  );
}

/** Attempts every configured channel. Returns true if any succeeded. */
export async function deliverEnquiry(e: Enquiry, page: string): Promise<boolean> {
  const channels = deliveryChannels();
  const meta = { submittedAt: new Date().toISOString(), page };
  const jobs: Promise<void>[] = [];
  if (channels.email) jobs.push(sendEmail(e, meta));
  if (channels.webhook) jobs.push(sendWebhook(e, meta));
  if (jobs.length === 0) return false;

  const results = await Promise.allSettled(jobs);
  results.forEach((r, i) => {
    if (r.status === "rejected") {
      // Log the failure, not the enquiry contents.
      console.error(`[contact] channel ${i} failed:`, r.reason instanceof Error ? r.reason.message : r.reason);
    }
  });
  return results.some((r) => r.status === "fulfilled");
}
