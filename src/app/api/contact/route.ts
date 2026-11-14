export const runtime = "nodejs";
export const dynamic = "force-dynamic";

import { randomUUID } from "node:crypto";
import { NextResponse } from "next/server";
import {
  buildContactConfirmationEmail,
  buildContactConfirmationHtml,
  buildInternalContactEmail,
  getContactEnvironment,
} from "@/lib/contact/email";
import { CONTACT_BODY_LIMIT_BYTES, validateContactPayload } from "@/lib/contact/validation";
import { PostmarkDeliveryError, sendPostmarkEmail } from "@/lib/mail/postmark";

// ---------- Rate limiting ----------
const RATE_WINDOW_MS = 10 * 60 * 1000;
const RATE_MAX = 8;

type Hit = { t: number };
const rateStore = new Map<string, Hit[]>();

function getClientIp(req: Request): string {
  const xff = req.headers.get("x-forwarded-for");
  if (xff) return xff.split(",")[0].trim();
  const realIp = req.headers.get("x-real-ip");
  if (realIp) return realIp.trim();
  return "unknown";
}

function rateLimitOk(key: string): { ok: boolean; remaining: number } {
  const now = Date.now();
  const hits = rateStore.get(key) ?? [];
  const fresh = hits.filter((h) => now - h.t < RATE_WINDOW_MS);
  fresh.push({ t: now });
  rateStore.set(key, fresh);
  const remaining = Math.max(0, RATE_MAX - fresh.length);
  return { ok: fresh.length <= RATE_MAX, remaining };
}

// ---------- Origin checks ----------
function getHostFromUrl(url: string): string | null {
  try {
    return new URL(url).host;
  } catch {
    return null;
  }
}

function isAllowedOrigin(req: Request): boolean {
  const origin = req.headers.get("origin") ?? "";
  const referer = req.headers.get("referer") ?? "";

  const originHost = origin ? getHostFromUrl(origin) : null;
  const refererHost = referer ? getHostFromUrl(referer) : null;

  const hostsToCheck = [originHost, refererHost].filter(Boolean) as string[];

  const appEnv = getContactEnvironment();

  if (hostsToCheck.length === 0) return appEnv !== "production";

  const localAllowed = new Set(["localhost:3000", "127.0.0.1:3000"]);
  if (hostsToCheck.some((h) => localAllowed.has(h))) return true;

  const prodAllowed = new Set(["getpluggedinsf.com", "www.getpluggedinsf.com"]);
  if (hostsToCheck.some((h) => prodAllowed.has(h))) return true;

  if (appEnv !== "production") {
    if (hostsToCheck.some((h) => h.endsWith(".vercel.app"))) return true;

    const vercelUrl = process.env.VERCEL_URL?.trim();
    if (vercelUrl) {
      const vercelHost = vercelUrl.replace(/^https?:\/\//, "");
      if (hostsToCheck.some((h) => h === vercelHost)) return true;
    }

    return false;
  }

  return false;
}

class ContactBodyTooLarge extends Error {}

async function readContactJson(req: Request): Promise<unknown> {
  const length = req.headers.get("content-length");
  if (length && /^\d+$/.test(length) && Number(length) > CONTACT_BODY_LIMIT_BYTES) {
    void req.body?.cancel().catch(() => {});
    throw new ContactBodyTooLarge();
  }
  const reader = req.body?.getReader();
  if (!reader) throw new SyntaxError("Missing JSON body");
  const chunks: Uint8Array[] = [];
  let size = 0;
  try {
    while (true) {
      const { done, value } = await reader.read();
      if (done) break;
      size += value.byteLength;
      if (size > CONTACT_BODY_LIMIT_BYTES) {
        void reader.cancel().catch(() => {});
        throw new ContactBodyTooLarge();
      }
      chunks.push(value);
    }
  } finally {
    reader.releaseLock();
  }
  return JSON.parse(Buffer.concat(chunks).toString("utf8"));
}

const DELIVERY_ERROR_MESSAGE = "Unable to send your inquiry. Please try again later.";

export async function POST(req: Request) {
  let inquiryId: string = randomUUID();
  const environment = getContactEnvironment();
  let primaryAccepted = false;
  const diagnostic = (
    stage: "configuration" | "business_notification" | "customer_confirmation" | "development" | "request",
    outcome: string,
    details: { provider_message_id?: string; error_category?: string; status_code?: number } = {},
    level: "info" | "warn" | "error" = "info",
  ) => {
    console[level]("[contact] delivery", { inquiry_id: inquiryId, environment, stage, outcome, ...details });
  };
  const failureDetails = (error: unknown) => error instanceof PostmarkDeliveryError
    ? { error_category: error.code, status_code: error.statusCode }
    : { error_category: "unexpected" };

  try {
    if (!isAllowedOrigin(req)) {
      return NextResponse.json({ ok: false, error: "Forbidden" }, { status: 403 });
    }

    const ip = getClientIp(req);
    const rate = rateLimitOk(ip);
    if (!rate.ok) {
      return NextResponse.json(
        { ok: false, error: "Too many requests. Please try again later." },
        { status: 429 }
      );
    }

    let raw: unknown;
    try {
      raw = await readContactJson(req);
    } catch (error) {
      return NextResponse.json(
        { ok: false, error: error instanceof ContactBodyTooLarge ? "Your inquiry is too large. Please shorten it and try again." : "Invalid JSON request." },
        { status: error instanceof ContactBodyTooLarge ? 413 : 400 },
      );
    }

    // Preserve the successful-looking honeypot response without processing an inquiry.
    if (raw && typeof raw === "object" && !Array.isArray(raw) &&
        typeof (raw as Record<string, unknown>).website === "string" &&
        ((raw as Record<string, unknown>).website as string).trim()) {
      return NextResponse.json({ ok: true, ignored: true }, { status: 200 });
    }
    const result = validateContactPayload(raw);
    if (!result.ok) {
      return NextResponse.json({ ok: false, error: result.error }, { status: 400 });
    }
    const { intent, full_name, business_name, email, phone, timeline, description } = result.payload;
    inquiryId = result.payload.inquiry_id || inquiryId;
    const timestamp = result.payload.timestamp || new Date().toISOString();

    // Log-only execution requires an explicit development choice; never default to success.
    const mode = (process.env.MAIL_MODE ?? "").trim().toLowerCase();
    const MAIL_TO = process.env.MAIL_TO ?? "help@getpluggedinsf.com";
    const MAIL_FROM = process.env.MAIL_FROM ?? "PluggedIn Pros Support <help@getpluggedinsf.com>";
    const deliveryConfigured = !!process.env.POSTMARK_SERVER_TOKEN?.trim() &&
      !!MAIL_TO.trim() && !!MAIL_FROM.trim() && !/[\r\n]/.test(MAIL_FROM + MAIL_TO);
    if (mode === "log" && environment === "development") {
      diagnostic("development", "log_only");
      return NextResponse.json({ ok: true, inquiry_id: inquiryId, delivery: "log_only" });
    }
    if (mode !== "postmark" || !deliveryConfigured) {
      diagnostic("configuration", "invalid", { error_category: "mail_configuration" }, "error");
      return NextResponse.json({ ok: false, inquiry_id: inquiryId, error: DELIVERY_ERROR_MESSAGE }, { status: 503 });
    }

    const internal = buildInternalContactEmail({
      inquiry_id: inquiryId, intent, full_name, business_name, email, phone, timeline, description, timestamp,
    });
    try {
      const accepted = await sendPostmarkEmail({
        From: MAIL_FROM, To: MAIL_TO, Subject: internal.subject, TextBody: internal.body, ReplyTo: email,
      });
      primaryAccepted = true;
      diagnostic("business_notification", "accepted", { provider_message_id: accepted.messageId });
    } catch (error) {
      const outcome = error instanceof PostmarkDeliveryError ? error.outcome : "uncertain";
      diagnostic("business_notification", outcome, failureDetails(error), "error");
      return NextResponse.json({ ok: false, inquiry_id: inquiryId, error: DELIVERY_ERROR_MESSAGE }, { status: 502 });
    }

    try {
      const confirmationInput = { inquiry_id: inquiryId, intent, full_name, business_name, description };
      const confirm = buildContactConfirmationEmail(confirmationInput);
      const accepted = await sendPostmarkEmail({
        From: MAIL_FROM,
        To: email,
        Subject: confirm.subject,
        TextBody: confirm.body,
        HtmlBody: buildContactConfirmationHtml(confirmationInput),
        ReplyTo: "help@getpluggedinsf.com",
      });
      diagnostic("customer_confirmation", "accepted", { provider_message_id: accepted.messageId });
    } catch (error) {
      diagnostic("customer_confirmation", "failed", failureDetails(error), "warn");
    }
    return NextResponse.json({ ok: true, inquiry_id: inquiryId });
  } catch {
    diagnostic("request", primaryAccepted ? "accepted" : "uncertain", { error_category: "unexpected" }, "error");
    return NextResponse.json(
      primaryAccepted ? { ok: true, inquiry_id: inquiryId } : { ok: false, inquiry_id: inquiryId, error: DELIVERY_ERROR_MESSAGE },
      { status: primaryAccepted ? 200 : 500 },
    );
  }
}
