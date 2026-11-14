import type { Metadata } from "next";
import Link from "next/link";
import Section from "@/components/layout/Section";

export const metadata: Metadata = {
  title: "About",
  description:
    "Learn about PluggedIn Pros, a founder-led San Francisco network infrastructure business built on decades of enterprise systems experience and hands-on restaurant and small-business networking work.",
  alternates: { canonical: "/about" },
  openGraph: {
    title: "About",
    description:
      "Learn about PluggedIn Pros, a founder-led San Francisco network infrastructure business built on decades of enterprise systems experience and hands-on restaurant and small-business networking work.",
    url: "/about",
  },
};

export default function AboutPage() {
  return (
    <main className="w-full">
      <Section tone="warm" padded="lg">
        <nav aria-label="Breadcrumb" className="mb-10 text-sm text-slate-500">
          <ol className="flex flex-wrap items-center gap-2">
            <li className="flex items-center gap-2">
              <Link href="/" className="hover:text-[var(--pip-ink)] hover:underline">
                Home
              </Link>
              <span aria-hidden="true" className="text-slate-400">/</span>
            </li>
            <li><span aria-current="page">About</span></li>
          </ol>
        </nav>
        <div className="max-w-4xl">
          <p className="text-sm font-semibold uppercase tracking-[0.14em] text-[var(--pip-orange)]">
            ABOUT PLUGGEDIN PROS
          </p>
          <h1 className="mt-4 font-heading text-4xl font-semibold leading-tight tracking-heading text-[var(--pip-ink)] md:text-5xl">
            Focused network expertise, grounded in real-world experience.
          </h1>
          <div className="mt-6 max-w-3xl space-y-4 text-[18px] leading-[1.75] text-slate-700">
            <p>
              PluggedIn Pros is a San Francisco business specializing in network
              infrastructure for restaurants and small businesses. We help clients
              plan, implement, and maintain the networks that connect their
              essential technology—from POS systems and staff devices to guest
              Wi-Fi, security, and other connected systems.
            </p>
            <p>
              Founded by Mark Steiner, PluggedIn Pros brings together decades of
              enterprise infrastructure experience and hands-on work with networking
              and technology systems in operating businesses.
            </p>
            <p>
              Our focus is straightforward: practical network solutions, clear
              coordination, and infrastructure designed around how each business
              actually operates.
            </p>
          </div>
        </div>
      </Section>

      <Section tone="white" padded="lg">
        <div className="max-w-3xl">
          <h2 className="font-heading text-3xl font-semibold leading-tight tracking-heading text-[var(--pip-ink)] md:text-4xl">
            Experience that spans enterprise systems and everyday business operations.
          </h2>
          <div className="mt-6 space-y-4 text-[17px] leading-[1.75] text-slate-700">
            <p>
              PluggedIn Pros founder Mark Steiner began his technology career
              supporting UNIX systems and networked infrastructure in enterprise
              environments. Over more than two decades, his work included
              production systems, networking services, monitoring, infrastructure
              upgrades, and other systems where reliability and operational
              continuity were essential.
            </p>
            <p>
              Beginning in 2015, his work increasingly focused on small-business
              and restaurant technology. As an independent consultant and later as
              a network and systems technician, he designed, installed, configured,
              and troubleshot networks supporting POS systems, wireless devices,
              surveillance, audio/video systems, and other connected technologies.
            </p>
            <p>
              That experience includes working in active restaurants and
              businesses, where connectivity problems can affect staff, customers,
              and daily operations—and where solutions need to be practical for
              the environment in which they&apos;re used.
            </p>
            <p>
              Today, that combination of enterprise infrastructure experience and
              hands-on commercial systems work informs the approach behind
              PluggedIn Pros.
            </p>
          </div>
        </div>
      </Section>

      <Section tone="light" padded="lg">
        <div className="max-w-3xl">
          <h2 className="font-heading text-3xl font-semibold leading-tight tracking-heading text-[var(--pip-ink)] md:text-4xl">
            Good network decisions start with understanding the business.
          </h2>
          <div className="mt-6 space-y-4 text-[17px] leading-[1.75] text-slate-700">
            <p>
              A reliable network is more than a collection of connected devices.
              It needs to support the systems people depend on, fit the physical
              environment, and accommodate the practical realities of operating
              and maintaining a business.
            </p>
            <p>
              We begin by understanding what the business needs and how its
              technology systems fit together. That means identifying network
              requirements, recognizing dependencies, and helping clients make
              informed decisions before equipment is purchased or infrastructure
              work begins.
            </p>
            <p>
              When a project involves POS providers, internet service providers,
              security installers, or other specialists, we focus on coordinating
              the network-related requirements that connect their work. We also
              work alongside qualified installation contractors where specialized
              infrastructure work is needed.
            </p>
            <p>
              Our approach emphasizes practical recommendations, thoughtful
              implementation, testing, and documentation—so clients understand what
              has been built and have a useful foundation for future changes.
            </p>
          </div>
        </div>
      </Section>

      <Section tone="navy" padded="xl">
        <div className="max-w-3xl">
          <h2 className="font-heading text-3xl font-semibold leading-tight tracking-heading text-white md:text-4xl">
            Let&apos;s talk about your network project.
          </h2>
          <p className="mt-6 text-[18px] leading-[1.75] text-slate-200">
            Whether you&apos;re opening a new location, renovating an existing space,
            improving your network infrastructure, or addressing a connectivity
            problem, PluggedIn Pros can help you determine an appropriate next step.
          </p>
          <div className="mt-8">
            <Link
              href="/contact?intent=general"
              className="btn-tap btn-mobile-full inline-flex min-h-12 items-center justify-center rounded-md bg-[var(--pip-orange)] px-6 py-3.5 text-[16px] font-semibold text-white no-underline transition hover:brightness-105 focus:outline-none focus:ring-2 focus:ring-[var(--pip-orange)] focus:ring-offset-2 focus:ring-offset-[var(--pip-navy)]"
            >
              Discuss Your Project
            </Link>
          </div>
          <p className="mt-8 text-sm font-medium text-slate-300">
            Response within one business day.
          </p>
        </div>
      </Section>
    </main>
  );
}
