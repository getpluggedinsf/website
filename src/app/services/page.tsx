import type { Metadata } from "next";
import Link from "next/link";
import Section from "@/components/layout/Section";
import { HoverImage } from "@/components/common/HoverImage";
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
        <div className="grid items-center gap-10 lg:grid-cols-[1fr_0.9fr] lg:gap-14">
          <div className="max-w-2xl">
            <h2 className="font-heading text-4xl font-semibold leading-tight tracking-heading text-white md:text-5xl">
              Let&apos;s Discuss Your Network Needs
            </h2>
            <p className="mt-6 max-w-xl text-lg leading-8 text-white/80">
              Whether you&apos;re planning a new project, improving existing
              infrastructure, or looking for help with a network issue, PluggedIn
              Pros can help you determine an appropriate next step.
            </p>
            <p className="mt-4 max-w-xl text-lg leading-8 text-white/80">
              You don&apos;t need to know which service fits before getting in touch.
            </p>
            <div className="mt-8 flex flex-col gap-4 sm:flex-row sm:items-center sm:gap-7">
              <Link
                href="/contact?intent=general"
                className="inline-flex items-center justify-center rounded-md bg-[var(--pip-orange)] px-6 py-3.5 text-[16px] font-semibold text-white transition hover:brightness-105 focus:outline-none focus:ring-2 focus:ring-[var(--pip-orange)] focus:ring-offset-2 focus:ring-offset-[var(--pip-navy)]"
              >
                Discuss Your Project
              </Link>
            </div>
            <p className="mt-8 text-sm font-medium text-slate-300">
              Response within one business day.
            </p>
          </div>
          <HoverImage
            src="/images/services/where-to-start/restaurant-network-consultation-small-business-wifi-review-v1.webp"
            alt="Technician and restaurant owner reviewing network performance on a tablet during a Wi-Fi assessment"
            sizes="(min-width: 1024px) 40vw, 100vw"
            className="rounded-lg"
          />
        </div>
      </Section>
    </main>
  );
}
