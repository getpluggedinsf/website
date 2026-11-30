import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { Activity, Check, ClipboardCheck, FileText, Network, RefreshCw, ShieldCheck, Unplug, Waypoints } from "lucide-react";
import Section from "@/components/layout/Section";
import Surface from "@/components/layout/Surface";

export const metadata: Metadata = {
  title: "Network Maintenance & Support",
  description:
    "Network troubleshooting, maintenance, and targeted improvements for San Francisco restaurants and small businesses. Practical support for existing business networks.",
  alternates: {
    canonical: "https://getpluggedinsf.com/services/network-maintenance-support",
  },
  openGraph: {
    title: "Network Maintenance & Support",
    description:
      "Network troubleshooting, maintenance, and targeted improvements for San Francisco restaurants and small businesses. Practical support for existing business networks.",
    url: "https://getpluggedinsf.com/services/network-maintenance-support",
  },
};


const situations = [
  {
    title: "Troubleshooting Network Problems",
    body: "Identify the underlying cause of unreliable Wi-Fi, intermittent connectivity, or problems affecting POS systems, printers, cameras, and other connected devices.",
    icon: Unplug,
  },
  {
    title: "Maintaining Network Reliability",
    body: "Review equipment, configurations, and network performance to identify maintenance needs and address concerns before they disrupt business operations.",
    icon: ShieldCheck,
  },
  {
    title: "Adapting to Changing Technology",
    body: "Make targeted network improvements to accommodate new POS systems, security cameras, audiovisual equipment, wireless devices, or changing operational requirements.",
    icon: RefreshCw,
  },
  {
    title: "Simplifying Existing Infrastructure",
    body: "Address accumulated equipment, undocumented configurations, and unnecessary complexity that make your network difficult to understand, troubleshoot, or maintain.",
    icon: Waypoints,
  },
] as const;

const supportActivities = [
  "Diagnosing network connectivity and performance problems",
  "Reviewing network equipment, configurations, and existing documentation",
  "Performing maintenance and updates to supported equipment",
  "Making configuration changes and targeted equipment improvements",
  "Organizing, labeling, and documenting existing network infrastructure",
  "Testing affected network functions and coordinating with technology providers as needed",
] as const;

const relatedServices = [
  {
    title: "Plan & Coordinate",
    body: "Establish network requirements and make informed infrastructure and technology decisions before implementation.",
    label: "Explore Planning & Coordination",
    href: "/services/network-planning",
    icon: ClipboardCheck,
  },
  {
    title: "Design & Implement",
    body: "Build or improve network infrastructure through practical design, equipment configuration, implementation, and validation.",
    label: "Explore Design & Implementation",
    href: "/services/network-design-implementation",
    icon: Network,
  },
] as const;

export default function NetworkMaintenanceSupportPage() {
  return (
    <main className="w-full">
      <Section tone="warm" padded="md">
        <nav aria-label="Breadcrumb" className="mb-10 text-sm text-slate-500">
          <ol className="flex flex-wrap items-center gap-2">
            <li className="flex items-center gap-2">
              <Link href="/" className="no-underline transition hover:text-[var(--pip-ink)] hover:underline">
                Home
              </Link>
            </li>
            <li className="flex items-center gap-2">
              <span aria-hidden="true" className="text-slate-400">/</span>
              <Link href="/services" className="no-underline transition hover:text-[var(--pip-ink)] hover:underline">
                Services
              </Link>
            </li>
            <li className="flex items-center gap-2">
              <span aria-hidden="true" className="text-slate-400">/</span>
              <span aria-current="page" className="text-slate-600">Maintain &amp; Support</span>
            </li>
          </ol>
        </nav>

        <div className="grid gap-10 lg:grid-cols-2 lg:items-center">
          <div className="max-w-[42rem]">
            <div className="flex items-center gap-3">
              <div className="flex h-12 w-12 shrink-0 items-center justify-center rounded-md bg-[var(--pip-orange)]/10 text-[var(--pip-orange)]">
                <Activity className="h-7 w-7" strokeWidth={1.8} aria-hidden="true" />
              </div>
              <p className="text-[13px] font-semibold uppercase tracking-[0.16em] text-[color:var(--pip-orange-text,#c44320)]">
                MAINTAIN &amp; SUPPORT
              </p>
            </div>
            <h1 className="mt-4 font-heading tracking-heading text-[2rem] font-semibold leading-[1.05] text-[var(--pip-ink)] sm:text-[2.25rem] lg:text-[2.55rem]">
              Network Maintenance &amp; Support
            </h1>
            <p className="mt-5 text-[17px] leading-[1.75] text-[var(--pip-ink)]">
              <strong className="font-semibold">
                Keep your network reliable as your business changes.
              </strong>
            </p>
            <div className="mt-6 max-w-xl space-y-4 text-[18px] leading-[1.75] text-slate-700">
              <p>
                Your network needs attention as equipment ages, business
                requirements evolve, and new technologies are introduced. Whether
                you&apos;re experiencing unreliable Wi-Fi, adding connected devices,
                or dealing with infrastructure that has become difficult to manage,
                your network needs to keep pace with your operations.
              </p>
              <p>
                PluggedIn Pros provides focused troubleshooting, maintenance, and
                network improvements to help keep your infrastructure reliable and
                manageable. We identify underlying problems, make appropriate
                changes, and help you understand what your network needs to support
                your business going forward.
              </p>
            </div>

            <div className="mt-8 flex flex-col gap-4 sm:flex-row sm:items-center sm:gap-5">
              <Link href="/contact?intent=general" className="btn-tap btn-mobile-full inline-flex min-h-12 items-center justify-center whitespace-nowrap rounded-md bg-[var(--pip-orange)] px-6 py-3.5 text-[16px] font-medium text-white no-underline transition hover:opacity-90">
                Discuss Your Project
              </Link>
            </div>
          </div>

          <div className="group/image relative aspect-[5/4] w-full overflow-hidden rounded-xl shadow-sm">
            <Image
              src="/images/services/troubleshooting/network-maintenance-diagnostics-v1.webp"
              alt="Network technician using a handheld diagnostic tester and laptop to evaluate existing network equipment in a small-business environment."
              fill
              sizes="(min-width: 1024px) 50vw, 100vw"
              priority
              className="object-contain transition-transform duration-700 ease-out motion-safe:group-hover/image:scale-[1.02] motion-reduce:transition-none"
            />
          </div>
        </div>
      </Section>

      <Section tone="mid" padded="lg">
        <div className="mx-auto max-w-3xl text-center">
          <h2 className="font-heading tracking-heading text-3xl font-semibold text-[var(--pip-ink)] md:text-4xl">
            When Network Maintenance &amp; Support Can Help
          </h2>
          <p className="mt-5 text-base leading-relaxed text-slate-700 md:text-lg">
            Whether you&apos;re addressing an immediate problem or planning
            improvements, focused network support can help keep your infrastructure
            aligned with the needs of your business.
          </p>
        </div>

        <div className="mt-10 grid gap-6 md:grid-cols-2">
          {situations.map((situation) => {
            const Icon = situation.icon;
            return (
              <Surface key={situation.title} tone="white" padding="md" radius="md" border shadow={false}>
                <div className="flex items-start gap-3">
                  <Icon className="mt-1 h-6 w-6 shrink-0 text-[var(--pip-orange)]" strokeWidth={1.8} aria-hidden="true" />
                  <h3 className="text-[22px] font-semibold leading-snug text-[var(--pip-ink)]">
                    {situation.title}
                  </h3>
                </div>
                <p className="mt-3 text-[17px] leading-[1.75] text-slate-700">
                  {situation.body}
                </p>
              </Surface>
            );
          })}
        </div>
      </Section>

      <Section tone="white" padded="lg">
        <div className="mx-auto max-w-3xl text-center">
          <h2 className="font-heading tracking-heading text-3xl font-semibold text-[var(--pip-ink)] md:text-4xl">
            A More Reliable, Manageable Network
          </h2>
          <p className="mt-5 text-base leading-relaxed text-slate-700 md:text-lg">
            We look beyond immediate symptoms to understand what your network needs,
            addressing problems and making practical improvements without
            introducing unnecessary complexity or expense.
          </p>
        </div>

        <div className="mt-10 grid items-start gap-8 lg:grid-cols-2 lg:gap-12">
          <div className="max-w-xl">
            <h3 className="text-[22px] font-semibold leading-snug text-[var(--pip-ink)]">
              How We Help
            </h3>
            <p className="mt-4 text-[17px] leading-[1.75] text-slate-700">
              Depending on your needs, our maintenance and support services may
              include:
            </p>
            <ul className="mt-5 space-y-4 text-[17px] leading-[1.75] text-slate-700">
              {supportActivities.map((activity) => (
                <li key={activity} className="flex gap-3">
                  <Check className="mt-1 h-5 w-5 shrink-0 text-[var(--pip-orange)]" strokeWidth={1.8} aria-hidden="true" />
                  <span>{activity}</span>
                </li>
              ))}
            </ul>
          </div>

          <Surface tone="light" padding="md" radius="md" border shadow={false} className="sm:p-8">
            <div className="flex items-start gap-3">
              <FileText className="h-6 w-6 shrink-0 text-[var(--pip-orange)]" strokeWidth={1.8} aria-hidden="true" />
              <p className="text-[17px] font-semibold leading-snug text-[var(--pip-ink)]">
                What You Receive
              </p>
            </div>
            <h3 className="mt-4 font-heading text-2xl font-semibold leading-snug text-[var(--pip-ink)]">
              Clear Findings and Practical Next Steps
            </h3>
            <p className="mt-4 text-[17px] leading-[1.75] text-slate-700">
              We explain what we find, what work has been performed, and any
              remaining concerns or limitations relevant to your network.
            </p>
            <p className="mt-4 text-[17px] leading-[1.75] text-slate-700">
              When changes are made, we test the affected network functions and
              document relevant modifications. Where additional work is recommended,
              we explain why it may be needed.
            </p>
            <p className="mt-5 border-t border-[var(--pip-border)] pt-5 text-[17px] leading-[1.75] text-slate-700">
              Our goal is to help you understand the condition of your network and
              make informed decisions about its ongoing maintenance and improvement.
            </p>
          </Surface>
        </div>

        <div className="mx-auto mt-10 max-w-3xl border-t border-[var(--pip-border)] pt-8 text-center text-[17px] leading-[1.75] text-slate-700">
          <p className="text-[var(--pip-ink)]">
            <strong className="font-semibold">Support is available for specific network challenges and planned maintenance or improvements.</strong>
          </p>
          <p className="mt-2">
            We also support networks installed by other providers, subject to an
            evaluation of the existing equipment, configuration, and available
            access.
          </p>
        </div>
      </Section>

      <Section tone="mid" padded="md">
        <h2 className="mx-auto max-w-3xl text-center font-heading tracking-heading text-3xl font-semibold text-[var(--pip-ink)] md:text-4xl">
          Explore Related Services
        </h2>
        <div className="mt-8 grid gap-5 md:grid-cols-2">
          {relatedServices.map((service) => {
            const Icon = service.icon;
            return (
              <Link key={service.href} href={service.href} className="group/card block h-full no-underline">
                <Surface tone="white" padding="md" radius="md" border shadow={false} className="h-full overflow-hidden transition duration-200 group-hover/card:-translate-y-0.5 group-hover/card:border-[var(--pip-orange)]/60 group-hover/card:shadow-sm">
                  <div className="flex h-full flex-col">
                    <div className="flex items-center gap-3">
                      <div className="flex h-12 w-12 shrink-0 items-center justify-center rounded-md bg-[var(--pip-orange)]/10 text-[var(--pip-orange)]">
                        <Icon className="h-7 w-7" strokeWidth={1.8} aria-hidden="true" />
                      </div>
                      <h3 className="text-[22px] font-semibold leading-snug text-[var(--pip-ink)]">
                        {service.title}
                      </h3>
                    </div>
                    <p className="mt-3 text-[16px] leading-[1.75] text-slate-700">
                      {service.body}
                    </p>
                    <div className="mt-auto pt-6">
                      <span className="inline-flex items-center gap-2 text-[16px] font-semibold text-[var(--pip-ink)]">
                        <span aria-hidden="true" className="text-[17px] text-[var(--pip-orange)] transition-transform duration-200 group-hover/card:translate-x-0.5">→</span>
                        <span className="underline-offset-4 group-hover/card:underline">{service.label}</span>
                      </span>
                    </div>
                  </div>
                </Surface>
              </Link>
            );
          })}
        </div>
      </Section>

      <Section tone="navy" padded="xl">
        <div className="mx-auto max-w-3xl text-center">
          <h2 className="font-heading tracking-heading text-3xl font-bold text-white md:text-4xl">
            Let&apos;s Discuss Your Network Support Needs
          </h2>
          <p className="mt-5 text-[17px] leading-[1.8] text-slate-200">
            Whether you&apos;re experiencing connectivity problems, planning
            maintenance, or looking to improve an existing network, tell us
            what&apos;s happening.
          </p>
          <p className="mt-4 text-[17px] leading-[1.8] text-slate-200">
            <strong className="font-semibold">
              You don&apos;t need to know what&apos;s causing the problem or what changes are needed.
            </strong>{" "}
            We&apos;ll help determine an appropriate starting point for your situation.
          </p>
          <div className="mt-8 flex justify-center">
            <Link href="/contact?intent=general" className="btn-tap btn-mobile-full inline-flex min-h-12 items-center justify-center whitespace-nowrap rounded-md bg-[var(--pip-orange)] px-6 py-3.5 text-[16px] font-medium text-white no-underline transition hover:opacity-90 tracking-[0.02em]">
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
