import { NextResponse, type NextRequest } from "next/server";
import { deliverEnquiry, isContactConfigured } from "@/lib/contact-delivery";
import {
  HONEYPOT_FIELD,
  MIN_FILL_MS,
  normaliseEnquiry,
  validateEnquiry,
  type EnquiryResponse,
} from "@/lib/enquiry";

export const dynamic = "force-dynamic";

const MAX_BODY_BYTES = 10_000;
const RATE_WINDOW_MS = 10 * 60 * 1000;
const RATE_MAX = 5;

/**
 * Best-effort, per-instance rate limit. On serverless hosts each instance has
 * its own memory, so this deters casual abuse rather than guaranteeing a cap.
 */
const hits = new Map<string, number[]>();

function rateLimited(ip: string): boolean {
  const now = Date.now();
  const recent = (hits.get(ip) ?? []).filter((t) => now - t < RATE_WINDOW_MS);
  recent.push(now);
  hits.set(ip, recent);
  if (hits.size > 5000) hits.clear();
  return recent.length > RATE_MAX;
}

function reply(body: EnquiryResponse, status: number) {
  return NextResponse.json(body, { status, headers: { "cache-control": "no-store" } });
}

export async function POST(req: NextRequest) {
  if (!req.headers.get("content-type")?.includes("application/json")) {
    return reply({ ok: false, code: "bad_request", message: "Unsupported request." }, 415);
  }

  const raw = await req.text();
  if (raw.length > MAX_BODY_BYTES) {
    return reply({ ok: false, code: "bad_request", message: "That message is too long." }, 413);
  }

  let body: Record<string, unknown>;
  try {
    const parsed: unknown = JSON.parse(raw);
    if (!parsed || typeof parsed !== "object" || Array.isArray(parsed)) throw new Error("not an object");
    body = parsed as Record<string, unknown>;
  } catch {
    return reply({ ok: false, code: "bad_request", message: "Unsupported request." }, 400);
  }

  // Honeypot: bots fill every field. Respond like a success so they move on;
  // nothing is delivered. Humans never see this field.
  if (typeof body[HONEYPOT_FIELD] === "string" && (body[HONEYPOT_FIELD] as string).trim() !== "") {
    return reply({ ok: true, delivered: true }, 200);
  }

  const startedAt = Number(body.startedAt);
  if (!Number.isFinite(startedAt) || Date.now() - startedAt < MIN_FILL_MS) {
    return reply(
      { ok: false, code: "spam", message: "That was quick! Please check your details and send again." },
      422,
    );
  }

  const ip = (req.headers.get("x-forwarded-for") ?? "").split(",")[0].trim() || req.ip || "unknown";
  if (rateLimited(ip)) {
    return reply(
      { ok: false, code: "rate_limited", message: "Too many messages from this connection. Please try again later or contact us directly." },
      429,
    );
  }

  const enquiry = normaliseEnquiry(body);
  const errors = validateEnquiry(enquiry);
  if (Object.keys(errors).length > 0) {
    return reply({ ok: false, code: "validation", message: "Please check the highlighted fields.", errors }, 400);
  }

  // Valid enquiry, but nothing to deliver it with yet: tell the form to hand
  // the brief to WhatsApp or email. See EnquiryResponse in lib/enquiry.ts.
  if (!isContactConfigured()) {
    return reply({ ok: true, delivered: false, fallback: "handoff", reason: "not_configured" }, 200);
  }

  const page = typeof body.page === "string" ? body.page.slice(0, 200) : "unknown";
  const delivered = await deliverEnquiry(enquiry, page);
  if (!delivered) {
    return reply({ ok: true, delivered: false, fallback: "handoff", reason: "delivery_failed" }, 200);
  }
  return reply({ ok: true, delivered: true }, 200);
}

export function GET() {
  return reply({ ok: false, code: "bad_request", message: "Method not allowed." }, 405);
}
