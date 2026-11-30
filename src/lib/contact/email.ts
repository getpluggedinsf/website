import { CONTACT_INTENT_LABELS, CONTACT_TIMELINE_LABELS } from "@/lib/contact/types";
import type {
  BuiltEmail,
  ContactEmailInput,
  ContactIntent,
} from "@/lib/contact/types";

export function getContactEnvironment(): "production" | "preview" | "development" {
  const appEnv = (process.env.NEXT_PUBLIC_APP_ENV ?? "").trim().toLowerCase();
  const vercelEnv = (process.env.VERCEL_ENV ?? "").trim().toLowerCase();
  // A production deployment must not be weakened by a conflicting app label.
  if (appEnv === "production" || vercelEnv === "production") return "production";
  if (appEnv === "preview" || appEnv === "development") return appEnv;
  if (vercelEnv === "preview" || vercelEnv === "development") return vercelEnv;
  return process.env.NODE_ENV === "production" ? "production" : "development";
}

function getSubjectPrefix() {
  const environment = getContactEnvironment();
  return environment === "production" ? "" : environment === "preview" ? "[PREVIEW] " : "[DEV] ";
}

export function buildInternalContactEmail(input: ContactEmailInput): BuiltEmail {
  const prefix = getSubjectPrefix();
  const subject = `${prefix}New contact form submission — ${CONTACT_INTENT_LABELS[input.intent]} — ${input.full_name}`;

  const body = [
    "New website contact / intake submission",
    `Inquiry ID: ${input.inquiry_id}`,
    "",
    "Request category",
    `Request category: ${CONTACT_INTENT_LABELS[input.intent]}`,
    `Timestamp: ${input.timestamp}`,
    "",
    "Contact information",
    `Full Name: ${input.full_name}`,
    ...(input.business_name ? [`Business Name: ${input.business_name}`] : []),
    `Email: ${input.email ?? ""}`,
    ...(input.phone ? [`Phone: ${input.phone}`] : []),
    "",
    "Project basics",
    ...(input.timeline ? [`Timeline: ${CONTACT_TIMELINE_LABELS[input.timeline]}`] : []),
    "",
    "Description",
    input.description,
  ].join("\n");

  return { subject, body };
}

export function buildContactConfirmationEmail(input: {
  inquiry_id: string;
  intent: ContactIntent;
  full_name: string;
  business_name?: string;
  description: string;
}): BuiltEmail {
  const prefix = getSubjectPrefix();

  return {
    subject: `${prefix}Thanks for contacting PluggedIn Pros`,
    body: [
      "Hi,",
      "",
      "We received your request:",
      `Reference: ${input.inquiry_id}`,
      "",
      `Request category: ${CONTACT_INTENT_LABELS[input.intent]}`,
      `Name: ${input.full_name}`,
      ...(input.business_name ? [`Business: ${input.business_name}`] : []),
      "",
      "Summary:",
      `"${input.description}"`,
      "",
      "We'll review your inquiry and respond within one business day.",
      "",
      "Best,",
      "PluggedIn Pros",
    ].join("\n"),
  };
}

export function buildContactConfirmationHtml(input: {
  inquiry_id: string;
  intent: ContactIntent;
  full_name: string;
  business_name?: string;
  description: string;
}) {
  const businessLine = input.business_name
    ? `<p style="margin:0 0 8px 0;"><strong>Business:</strong> ${escapeHtml(input.business_name)}</p>`
    : "";

  return `
<!doctype html>
<html>
  <body style="margin:0;padding:0;background:#f8fafc;font-family:Arial,Helvetica,sans-serif;color:#0f172a;">
    <table role="presentation" width="100%" cellspacing="0" cellpadding="0" style="background:#f8fafc;padding:24px 0;">
      <tr>
        <td align="center">
          <table role="presentation" width="100%" cellspacing="0" cellpadding="0" style="max-width:600px;background:#ffffff;border:1px solid #e2e8f0;border-radius:12px;overflow:hidden;">
            <tr>
              <td style="padding:32px 32px 16px 32px;">
                <h1 style="margin:0;font-size:24px;line-height:1.3;color:#191970;">Thanks for contacting PluggedIn Pros</h1>
              </td>
            </tr>
            <tr>
              <td style="padding:0 32px 16px 32px;font-size:16px;line-height:1.6;color:#334155;">
                <p style="margin:0 0 16px 0;">We received your request:</p>
                <p style="margin:0 0 8px 0;"><strong>Reference:</strong> ${escapeHtml(input.inquiry_id)}</p>

                <p style="margin:0 0 8px 0;"><strong>Request category:</strong> ${escapeHtml(CONTACT_INTENT_LABELS[input.intent])}</p>
                <p style="margin:0 0 8px 0;"><strong>Name:</strong> ${escapeHtml(input.full_name)}</p>
                ${businessLine}

                <p style="margin:20px 0 8px 0;"><strong>Summary:</strong></p>
                <blockquote style="margin:0;padding:12px 16px;border-left:4px solid #cbd5e1;background:#f8fafc;color:#334155;">
                  ${escapeHtml(input.description)}
                </blockquote>

                <p style="margin:20px 0 0 0;">We'll review your inquiry and respond within one business day.</p>
              </td>
            </tr>
            <tr>
              <td style="padding:16px 32px 32px 32px;font-size:13px;line-height:1.5;color:#64748b;">
                This is an automated confirmation email.
              </td>
            </tr>
          </table>
        </td>
      </tr>
    </table>
  </body>
</html>
  `.trim();
}

function escapeHtml(value: string) {
  return value
    .replaceAll("&", "&amp;")
    .replaceAll("<", "&lt;")
    .replaceAll(">", "&gt;")
    .replaceAll('"', "&quot;")
    .replaceAll("'", "&#39;");
}
