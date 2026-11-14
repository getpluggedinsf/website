import { normalizeContactIntent } from "@/lib/contact/validation";
import type { Intent } from "./contactFormConfig";

export function getIntentFromQuery(raw: string | null): Intent {
  return normalizeContactIntent(raw) ?? "general";
}
