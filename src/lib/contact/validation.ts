import type { ContactIntent, ContactPayload, ContactTimeline } from "./types";
import { CONTACT_TIMELINE_LABELS } from "./types";

export const CONTACT_FIELD_LIMITS = {
  full_name: 150,
  business_name: 200,
  email: 254,
  phone: 50,
  description: 5000,
} as const;

export const CONTACT_BODY_LIMIT_BYTES = 16 * 1024;

export function isInquiryId(value: string) {
  return /^[0-9a-f]{8}-[0-9a-f]{4}-4[0-9a-f]{3}-[89ab][0-9a-f]{3}-[0-9a-f]{12}$/i.test(value);
}

export function isValidEmail(email: string) {
  return /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email);
}

// Explicit compatibility for legacy URLs and submitted categories.
export function normalizeContactIntent(value: unknown): ContactIntent | undefined {
  switch (value) {
    case "project":
    case "installation":
      return "project";
    case "existing":
    case "assessment":
    case "troubleshooting":
    case "upgrade":
      return "existing";
    case "general":
    case "schedule":
      return "general";
    default:
      return undefined;
  }
}

export function isContactTimeline(value: string): value is ContactTimeline {
  return Object.hasOwn(CONTACT_TIMELINE_LABELS, value);
}

export function validateContactPayload(value: unknown):
  | { ok: true; payload: ContactPayload }
  | { ok: false; error: string } {
  if (!value || typeof value !== "object" || Array.isArray(value)) {
    return { ok: false, error: "Please provide a valid inquiry." };
  }
  const input = value as Record<string, unknown>;
  const fields = ["intent", "full_name", "business_name", "email", "phone",
    "timeline", "description", "website", "timestamp", "source", "inquiry_id"];
  for (const field of fields) {
    if (input[field] !== undefined && typeof input[field] !== "string") {
      return { ok: false, error: `Invalid value for ${field}.` };
    }
  }
  for (const [field, limit] of Object.entries(CONTACT_FIELD_LIMITS)) {
    const value = input[field];
    if (typeof value === "string" && value.length > limit) {
      return { ok: false, error: `Please limit ${field.replaceAll("_", " ")} to ${limit} characters.` };
    }
  }
  if (input.inquiry_id !== undefined && !isInquiryId(input.inquiry_id as string)) {
    return { ok: false, error: "Invalid inquiry reference. Please reload the page and try again." };
  }
  const intent = normalizeContactIntent(input.intent);
  if (!intent) return { ok: false, error: "Please select a valid request category." };
  const text = (field: string) => (input[field] as string | undefined)?.trim() ?? "";
  const full_name = text("full_name");
  const email = text("email");
  const description = text("description");
  if (!full_name || !description) {
    return { ok: false, error: "Please complete all required fields." };
  }
  if (!email) return { ok: false, error: "Please provide your email address." };
  if (!isValidEmail(email)) return { ok: false, error: "Please provide a valid email address." };
  const timeline = text("timeline");
  if (timeline && !isContactTimeline(timeline)) {
    return { ok: false, error: "Please select a valid timeline." };
  }
  if (input.source !== undefined && input.source !== "contact") {
    return { ok: false, error: "Invalid inquiry source." };
  }
  return {
    ok: true,
    payload: {
      inquiry_id: input.inquiry_id as string | undefined,
      source: input.source as "contact" | undefined,
      intent, full_name, email, description,
      business_name: text("business_name") || undefined,
      phone: text("phone") || undefined,
      timeline: timeline && isContactTimeline(timeline) ? timeline : undefined,
      website: text("website"),
      timestamp: text("timestamp") || undefined,
    },
  };
}
