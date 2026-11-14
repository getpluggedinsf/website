import { CONTACT_INTENT_LABELS, CONTACT_TIMELINE_LABELS } from "@/lib/contact/types";
import type { ContactIntent, ContactTimeline } from "@/lib/contact/types";

export type Intent = ContactIntent;
export type Timeline = ContactTimeline | "";

export const INTENT_OPTIONS = (Object.keys(CONTACT_INTENT_LABELS) as Intent[]).map(
  (value) => ({ value, label: CONTACT_INTENT_LABELS[value] })
);
export const TIMELINE_OPTIONS = (Object.keys(CONTACT_TIMELINE_LABELS) as ContactTimeline[]).map(
  (value) => ({ value, label: CONTACT_TIMELINE_LABELS[value] })
);

export const INPUT_CLASS =
  "rounded-lg border border-[var(--pip-border)] bg-white px-3 py-2.5 text-sm text-[var(--pip-ink)] outline-none transition placeholder:text-slate-400 focus:border-[var(--pip-ink)] focus:ring-2 focus:ring-[color:var(--pip-focus-ring)]";

export const OPTION_CARD_CLASS =
  "rounded-lg border border-[var(--pip-border)] bg-white px-3 py-2.5 text-sm text-[var(--pip-ink)] transition hover:border-slate-400";
