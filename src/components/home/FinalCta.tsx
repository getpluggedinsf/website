import Link from "next/link";
import Section from "@/components/layout/Section";

export default function FinalCta() {
  return (
    <Section tone="navy" padded="xl">
      <div className="mx-auto max-w-3xl text-center">
        <h2 className="font-heading tracking-heading text-3xl font-bold text-white md:text-4xl">
          Let&apos;s Discuss Your Network Project
        </h2>

        <p className="mt-5 text-[17px] leading-[1.8] text-slate-200">
          Whether you&apos;re planning a new location, evaluating the infrastructure
          in an existing space, or addressing a specific network challenge, we can
          help you determine what makes sense for your business.
        </p>

        <p className="mt-4 text-[17px] leading-[1.8] text-slate-200">
          <strong className="font-semibold">
            You don&apos;t need to have all the technical details figured out before
            reaching out.
          </strong>{" "}
          Tell us what you&apos;re working on, and we&apos;ll discuss your
          needs and explore practical next steps.
        </p>

        <div className="mt-8 flex justify-center">
          <Link
            href="/contact?intent=general"
            className="btn-tap btn-mobile-full inline-flex min-h-12 items-center justify-center whitespace-nowrap rounded-md bg-[var(--pip-orange)] px-6 py-3.5 text-[16px] font-medium text-white no-underline transition hover:opacity-90 tracking-[0.02em]"
          >
            Discuss Your Project
          </Link>
        </div>

        <p className="mt-4 text-sm font-medium text-slate-300">
          Response within one business day.
        </p>
      </div>
    </Section>
  );
}
