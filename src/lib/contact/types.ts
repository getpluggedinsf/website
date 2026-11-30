export type ContactIntent = "project" | "existing" | "general";

export const CONTACT_INTENT_LABELS: Record<ContactIntent, string> = {
  project: "A new location, renovation, or network project",
  existing: "An existing network issue or improvement",
  general: "Something else / I'm not sure yet",
};

export const CONTACT_TIMELINE_LABELS = {
  asap: "As soon as possible",
  within_month: "Within the next month",
  one_to_three_months: "In 1–3 months",
  more_than_three_months: "More than 3 months away",
  exploring: "Just exploring / Not sure",
} as const;

export type ContactTimeline = keyof typeof CONTACT_TIMELINE_LABELS;

export type ContactPayload = {
  inquiry_id?: string;
  source?: "contact";
  intent: ContactIntent;
  full_name: string;
  business_name?: string;
  email: string;
  phone?: string;
  timeline?: ContactTimeline;
  description: string;
  website?: string;
  timestamp?: string;
};

export type ContactEmailInput = Omit<ContactPayload, "source" | "website"> & {
  inquiry_id: string;
  timestamp: string;
};

export type BuiltEmail = { subject: string; body: string };
