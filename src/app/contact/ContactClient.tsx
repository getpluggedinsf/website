"use client";

import { useRef, useState } from "react";
import { useSearchParams } from "next/navigation";
import { INPUT_CLASS, TIMELINE_OPTIONS, type Timeline } from "./contactFormConfig";
import { getIntentFromQuery } from "./contactFormHelpers";
import { CONTACT_FIELD_LIMITS, isInquiryId, isValidEmail } from "@/lib/contact/validation";
import type { ContactPayload } from "@/lib/contact/types";
import IntentOptions from "./components/IntentOptions";

type ErrorField = "fullName" | "email" | "description";
type FieldErrors = Partial<Record<ErrorField, string>>;
type FormState = {
  intent: ContactPayload["intent"];
  fullName: string;
  businessName: string;
  email: string;
  phone: string;
  timeline: Timeline;
  description: string;
  website: string;
};

function getFieldErrors(form: FormState): FieldErrors {
  return {
    ...(!form.fullName.trim()
      ? { fullName: "Please enter your full name." }
      : form.fullName.length > CONTACT_FIELD_LIMITS.full_name
        ? { fullName: "Please limit your full name to 150 characters." } : {}),
    ...(!form.email.trim()
      ? { email: "Please enter your email address." }
      : form.email.length > CONTACT_FIELD_LIMITS.email
        ? { email: "Please limit your email address to 254 characters." }
        : !isValidEmail(form.email.trim())
          ? { email: "Please enter a valid email address." }
          : {}),
    ...(!form.description.trim()
      ? { description: "Please tell us how we can help." }
      : form.description.length > CONTACT_FIELD_LIMITS.description
        ? { description: "Please limit your description to 5000 characters." } : {}),
  };
}

const headingClass = "font-heading text-xl font-semibold tracking-heading text-[var(--pip-ink)] sm:text-[1.35rem]";
const labelClass = "text-sm font-medium text-[var(--pip-ink)]";

export default function ContactClient() {
  const sp = useSearchParams();
  const [status, setStatus] = useState<"idle" | "submitting" | "success" | "error">("idle");
  const [errorMsg, setErrorMsg] = useState("");
  const [hasFailedSubmit, setHasFailedSubmit] = useState(false);
  const [errors, setErrors] = useState<FieldErrors>({});
  const inquiryIdRef = useRef<string | null>(null);
  const fullNameRef = useRef<HTMLInputElement>(null);
  const emailRef = useRef<HTMLInputElement>(null);
  const descriptionRef = useRef<HTMLTextAreaElement>(null);
  const [form, setForm] = useState<FormState>({
    intent: getIntentFromQuery(sp.get("intent")),
    fullName: "", businessName: "", email: "", phone: "",
    timeline: "", description: "", website: "",
  });

  function updateForm(patch: Partial<FormState>) {
    const nextForm = { ...form, ...patch };
    setForm(nextForm);
    if (hasFailedSubmit) setErrors(getFieldErrors(nextForm));
  }

  const onSubmit = async (event: React.FormEvent) => {
    event.preventDefault();
    if (status === "submitting") return;
    const nextErrors = getFieldErrors(form);
    setErrors(nextErrors);
    const firstField = (["fullName", "email", "description"] as const).find((field) => nextErrors[field]);
    if (firstField) {
      setHasFailedSubmit(true);
      const element = { fullName: fullNameRef, email: emailRef, description: descriptionRef }[firstField].current;
      element?.scrollIntoView({ behavior: "smooth", block: "center" });
      window.setTimeout(() => element?.focus({ preventScroll: true }), 250);
      return;
    }
    setStatus("submitting");
    setErrorMsg("");
    try {
      // Reuse the reference after an uncertain response; this is correlation, not deduplication.
      inquiryIdRef.current ??= globalThis.crypto?.randomUUID?.() ?? null;
      const payload: ContactPayload = {
        inquiry_id: inquiryIdRef.current || undefined,
        source: "contact",
        intent: form.intent,
        full_name: form.fullName.trim(),
        business_name: form.businessName.trim() || undefined,
        email: form.email.trim(),
        phone: form.phone.trim() || undefined,
        timeline: form.timeline || undefined,
        description: form.description.trim(),
        website: form.website,
        timestamp: new Date().toISOString(),
      };
      const response = await fetch("/api/contact", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(payload),
      });
      const data = await response.json();
      if (typeof data?.inquiry_id === "string" && isInquiryId(data.inquiry_id)) {
        inquiryIdRef.current = data.inquiry_id;
      }
      if (!response.ok || !data?.ok) {
        setErrorMsg(typeof data?.error === "string" ? data.error : "Please try again later.");
        setStatus("error");
        return;
      }
      setStatus("success");
    } catch {
      setStatus("error");
      setErrorMsg("Unable to send your inquiry. Please try again later.");
    }
  };

  const errorInputClass = "border-[var(--pip-orange)] bg-orange-50 focus:border-[var(--pip-orange)] focus:ring-2 focus:ring-[var(--pip-orange)]/25";

  return (
    <section className="bg-[var(--pip-bg-mid)]">
      <main className="mx-auto max-w-6xl px-6 py-14 sm:py-16 lg:px-8 lg:py-20">
        <div className="mx-auto max-w-4xl">
          <h1 className="font-heading text-3xl font-semibold tracking-heading text-[var(--pip-ink)] sm:text-4xl">
            Let&apos;s discuss your project.
          </h1>
          <div className="mt-3 max-w-2xl space-y-4 text-[var(--pip-ink)]/80">
            <p>Whether you&apos;re opening a new location, planning network improvements, or dealing with a connectivity problem, tell us a little about what you&apos;re working on.</p>
            <p>You don&apos;t need to know exactly which service you need. A short description is enough to get started, and we&apos;ll respond within one business day.</p>
          </div>
        </div>
        <div className="mx-auto mt-10 max-w-4xl rounded-2xl border border-[var(--pip-border)] bg-[var(--pip-bg-light)] shadow-[8px_14px_26px_rgba(22,33,58,0.10)]">
          <div className="p-5 sm:p-7 lg:p-8">
            <div role="status" aria-live="polite" aria-atomic="true">
              {status === "success" && (
                <div className="mb-6 rounded-xl border border-emerald-200 bg-emerald-50 p-4 text-[var(--pip-ink)]">
                  <h2 className="font-semibold">Thanks — we&apos;ve received your message.</h2>
                  <p className="mt-1 text-sm text-slate-700">We&apos;ll review your inquiry and respond within one business day.</p>
                </div>
              )}
            </div>
            <div role="alert" aria-atomic="true">
              {status === "error" && (
                <div className="mb-6 rounded-xl border border-red-200 bg-red-50 p-4 text-[var(--pip-ink)]">
                  <div className="font-semibold">Something went wrong.</div>
                  <p className="mt-1 text-sm text-slate-700">{errorMsg}</p>
                </div>
              )}
            </div>
            {status !== "success" && (
              <form onSubmit={onSubmit} noValidate aria-busy={status === "submitting"} className="grid gap-8 sm:gap-9">
                <div className="hidden" aria-hidden="true">
                  <label htmlFor="website">Website</label>
                  <input id="website" name="website" type="text" tabIndex={-1} autoComplete="off" value={form.website} onChange={(e) => updateForm({ website: e.target.value })} />
                </div>
                <section className="space-y-4" aria-labelledby="request-heading">
                  <div className="flex items-center gap-4">
                    <h2 id="request-heading" className={headingClass}>What would you like to discuss?</h2>
                    <div aria-hidden="true" className="h-px flex-1 bg-[var(--pip-border)]" />
                  </div>
                  <IntentOptions intent={form.intent} onChange={(intent) => updateForm({ intent })} />
                </section>
                <section className="space-y-4" aria-labelledby="contact-heading">
                  <div className="flex items-center gap-4">
                    <h2 id="contact-heading" className={headingClass}>Your contact information</h2>
                    <div aria-hidden="true" className="h-px flex-1 bg-[var(--pip-border)]" />
                  </div>
                  <div className="grid gap-4 sm:grid-cols-2">
                    <div className="grid gap-1.5 sm:col-span-2">
                      <label htmlFor="full-name" className={labelClass}>Full name <span aria-hidden="true" className="text-[var(--pip-orange)]">*</span></label>
                      <input id="full-name" maxLength={CONTACT_FIELD_LIMITS.full_name} name="full_name" type="text" required ref={fullNameRef} autoComplete="name" value={form.fullName} onChange={(e) => updateForm({ fullName: e.target.value })} className={`${INPUT_CLASS} ${errors.fullName ? errorInputClass : ""}`} aria-invalid={!!errors.fullName} aria-describedby={errors.fullName ? "full-name-error" : undefined} />
                      {errors.fullName && <p id="full-name-error" className="text-sm text-[var(--pip-orange)]">{errors.fullName}</p>}
                    </div>
                    <div className="grid gap-1.5 sm:col-span-2">
                      <label htmlFor="business-name" className={labelClass}>Business name</label>
                      <input id="business-name" maxLength={CONTACT_FIELD_LIMITS.business_name} name="business_name" type="text" autoComplete="organization" value={form.businessName} onChange={(e) => updateForm({ businessName: e.target.value })} className={INPUT_CLASS} />
                    </div>
                    <div className="grid gap-1.5">
                      <label htmlFor="email" className={labelClass}>Email <span aria-hidden="true" className="text-[var(--pip-orange)]">*</span></label>
                      <input id="email" maxLength={CONTACT_FIELD_LIMITS.email} name="email" type="email" inputMode="email" required ref={emailRef} autoComplete="email" placeholder="name@company.com" value={form.email} onChange={(e) => updateForm({ email: e.target.value })} className={`${INPUT_CLASS} ${errors.email ? errorInputClass : ""}`} aria-invalid={!!errors.email} aria-describedby={errors.email ? "email-error" : undefined} />
                      {errors.email && <p id="email-error" className="text-sm text-[var(--pip-orange)]">{errors.email}</p>}
                    </div>
                    <div className="grid gap-1.5">
                      <label htmlFor="phone" className={labelClass}>Phone</label>
                      <input id="phone" maxLength={CONTACT_FIELD_LIMITS.phone} name="phone" type="tel" inputMode="tel" autoComplete="tel" placeholder="(415) 555-0123" value={form.phone} onChange={(e) => updateForm({ phone: e.target.value })} className={INPUT_CLASS} />
                    </div>
                  </div>
                </section>
                <section className="space-y-4" aria-labelledby="project-heading">
                  <div className="flex items-center gap-4">
                    <h2 id="project-heading" className={headingClass}>Tell us about your project or question</h2>
                    <div aria-hidden="true" className="h-px flex-1 bg-[var(--pip-border)]" />
                  </div>
                  <div className="grid gap-4 sm:grid-cols-2">
                    <div className="grid gap-1.5">
                      <label htmlFor="timeline" className={labelClass}>Timeline</label>
                      <select id="timeline" name="timeline" value={form.timeline} onChange={(e) => updateForm({ timeline: e.target.value as Timeline })} className={INPUT_CLASS}>
                        <option value="">Select a timeline</option>
                        {TIMELINE_OPTIONS.map((option) => <option key={option.value} value={option.value}>{option.label}</option>)}
                      </select>
                    </div>
                    <div className="grid gap-1.5 sm:col-span-2">
                      <label htmlFor="description" className={labelClass}>How can we help? <span aria-hidden="true" className="text-[var(--pip-orange)]">*</span></label>
                      <textarea id="description" maxLength={CONTACT_FIELD_LIMITS.description} name="description" required ref={descriptionRef} value={form.description} onChange={(e) => updateForm({ description: e.target.value })} placeholder="Tell us a little about your project, the issue you're experiencing, or the questions you'd like to discuss. You don't need to have all the details figured out." className={`${INPUT_CLASS} min-h-[140px] ${errors.description ? errorInputClass : ""}`} aria-invalid={!!errors.description} aria-describedby={errors.description ? "description-error" : undefined} />
                      {errors.description && <p id="description-error" className="text-sm text-[var(--pip-orange)]">{errors.description}</p>}
                    </div>
                  </div>
                </section>
                <div className="space-y-5 pt-4 pb-2">
                  <p className="text-center text-sm text-[var(--pip-ink)]/78">We&apos;ll use your information to respond to your inquiry.</p>
                  <div className="grid justify-items-start gap-3">
                    <button type="submit" disabled={status === "submitting"} className="btn-tap w-auto rounded-md border border-transparent bg-[var(--pip-orange)] px-6 text-white hover:opacity-90 disabled:cursor-wait">
                      {status === "submitting" ? "Submitting…" : "Send Inquiry"}
                    </button>
                    <p role="status" className="text-sm text-[var(--pip-orange)]">
                      {status === "submitting" ? "Submitting your inquiry…" : hasFailedSubmit && Object.keys(errors).length > 0 ? "Please complete all required fields to submit." : ""}
                    </p>
                  </div>
                </div>
              </form>
            )}
          </div>
        </div>
        <div className="h-12 sm:h-16" />
      </main>
    </section>
  );
}
