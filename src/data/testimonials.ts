/**
 * Client feedback. NEVER write or paraphrase a quote here — paste the client's
 * own words, exactly as sent, and record when they agreed to publication.
 * Only entries with permission "granted" are ever rendered.
 *
 * Requests sent: see docs/client-feedback-request.md.
 */
export type PermissionStatus = "granted" | "requested" | "not-requested";

export interface Testimonial {
  /** The client's words, verbatim. */
  quote: string;
  name: string;
  business: string;
  role?: string;
  /** Which project this relates to, e.g. "Website — gharbeyond.com". */
  project: string;
  /** Link to the case study, if there is one. */
  href?: string;
  /** Public path to a photo or logo the client supplied for this use. */
  image?: string;
  permission: PermissionStatus;
  /** ISO date the client agreed to publication, e.g. "2026-12-20". */
  permissionDate?: string;
}

export const testimonials: Testimonial[] = [];

export const publishedTestimonials = testimonials.filter(
  (t) => t.permission === "granted" && Boolean(t.permissionDate) && t.quote.trim().length > 0,
);
