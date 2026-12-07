/**
 * Pre-filling the enquiry form from context: the homepage gap picker sends
 * an event; service pages link to /contact?need=<key>. The visitor can always
 * change what was pre-filled.
 */
import type { consultationOptions, PillarId } from "@/content/agency";

export type ServiceOption = (typeof consultationOptions)[number];

export interface FormPrefill {
  service?: ServiceOption;
  message?: string;
}

export const PREFILL_EVENT = "dev2scale:prefill";

/** `?need=` values used in links across the site. */
export const NEED_TO_SERVICE: Record<string, ServiceOption> = {
  website: "Website",
  websites: "Website",
  ecommerce: "eCommerce store",
  automation: "Automation / AI system",
  "ai-systems": "Automation / AI system",
  marketing: "Performance marketing",
  "performance-marketing": "Performance marketing",
};

export const PILLAR_TO_SERVICE: Record<PillarId, ServiceOption> = {
  build: "Website",
  automate: "Automation / AI system",
  grow: "Performance marketing",
};

export function sendPrefill(detail: FormPrefill) {
  window.dispatchEvent(new CustomEvent<FormPrefill>(PREFILL_EVENT, { detail }));
}
