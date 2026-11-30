import type { Metadata } from "next";
import Link from "next/link";
import Section from "@/components/layout/Section";
import { OurServices } from "@/components/services/OurServices";
import { ServicesHero } from "@/components/services/ServicesHero";

export const metadata: Metadata = {
  title: "Network Infrastructure Services for Small Businesses",
  description:
    "PluggedIn Pros helps San Francisco businesses plan, implement, and maintain the network infrastructure that supports their daily operations.",
  openGraph: {
    title: "Network Infrastructure Services for Small Businesses",
    description:
      "PluggedIn Pros helps San Francisco businesses plan, implement, and maintain the network infrastructure that supports their daily operations.",
    url: "/services",
  },
  alternates: {
    canonical: "/services",
  },
};


export default function ServicesPage() {
  return (
    <main className="w-full">
      <ServicesHero
        breadcrumb={[
          { label: "Home", href: "/" },
          { label: "Services" },
        ]}
      />
      <OurServices />
      <Section tone="navy" padded="xl">
        <div className="mx-auto max-w-3xl text-center">
          <h2 className="font-heading tracking-heading text-3xl font-bold text-white md:text-4xl">
            Let&apos;s Discuss Your Network Needs
          </h2>

          <p className="mt-5 text-[17px] leading-[1.8] text-slate-200">
            Whether you&apos;re planning a new project, improving existing
            infrastructure, or looking for help with a network issue, we can help you
            determine an appropriate next step.
          </p>

          <p className="mt-4 text-[17px] leading-[1.8] text-slate-200">
            <strong className="font-semibold">
              You don&apos;t need to know which service fits before getting in touch.
            </strong>{" "}
            Tell us what you&apos;re working on, and we&apos;ll explore your options together.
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
    </main>
  );
}
