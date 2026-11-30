import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { Activity, Building2, Check, ClipboardCheck, FileText, Network, ScanSearch, Waypoints } from "lucide-react";
import Section from "@/components/layout/Section";
import Surface from "@/components/layout/Surface";

export const metadata: Metadata = {
  title: "Network Infrastructure Planning & Coordination",
  description:
    "Plan network infrastructure for restaurant openings, renovations, and business technology projects. Clarify requirements, vendor dependencies, and next steps.",
  alternates: {
    canonical: "https://getpluggedinsf.com/services/network-planning",
  },
  openGraph: {
    title: "Network Infrastructure Planning & Coordination",
    description:
      "Plan network infrastructure for restaurant openings, renovations, and business technology projects. Clarify requirements, vendor dependencies, and next steps.",
    url: "https://getpluggedinsf.com/services/network-planning",
  },
};


const situations = [
  {
    title: "Opening or Renovating a Business",
    body: "Identify network connections, equipment locations, and infrastructure requirements before construction decisions become difficult or expensive to change.",
    icon: Building2,
  },
  {
    title: "Taking Over an Existing Space",
    body: "Understand what network infrastructure is already available, what can be reused, and what may need to be added or upgraded to support your business.",
    icon: ScanSearch,
  },
  {
    title: "Coordinating Technology Providers",
    body: "Bring together the network requirements of POS providers, internet service providers, security vendors, cabling installers, and other technology specialists.",
    icon: Waypoints,
  },
  {
    title: "Evaluating Technology Decisions",
    body: "Understand how proposed equipment, services, or new technology systems will fit into your network before making purchasing or contractual commitments.",
    icon: ClipboardCheck,
  },
] as const;

const planningActivities = [
  "Reviewing existing infrastructure and project plans",
  "Gathering requirements from technology providers",
  "Identifying cabling, equipment, and connectivity needs",
  "Clarifying dependencies and provider responsibilities",
  "Identifying unresolved decisions and recommending next steps",
] as const;

const relatedServices = [
  {
    title: "Design & Implement",
    body: "Build or improve network infrastructure through practical design, equipment configuration, implementation, and validation.",
    label: "Explore Design & Implementation",
    href: "/services/network-design-implementation",
    icon: Network,
  },
  {
    title: "Maintain & Support",
    body: "Keep your network reliable and aligned with changing business requirements through ongoing maintenance, improvements, and troubleshooting.",
    label: "Explore Maintenance & Support",
    href: "/services/network-maintenance-support",
    icon: Activity,
  },
] as const;

export default function NetworkPlanningPage() {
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
              <span aria-current="page" className="text-slate-600">Plan &amp; Coordinate</span>
            </li>
          </ol>
        </nav>

        <div className="grid gap-10 lg:grid-cols-2 lg:items-center">
          <div className="max-w-[42rem]">
            <div className="flex items-center gap-3">
              <div className="flex h-12 w-12 shrink-0 items-center justify-center rounded-md bg-[var(--pip-orange)]/10 text-[var(--pip-orange)]">
                <ClipboardCheck className="h-7 w-7" strokeWidth={1.8} aria-hidden="true" />
              </div>
              <p className="text-[13px] font-semibold uppercase tracking-[0.16em] text-[color:var(--pip-orange-text,#c44320)]">
                PLAN &amp; COORDINATE
              </p>
            </div>
            <h1 className="mt-4 font-heading tracking-heading text-[2rem] font-semibold leading-[1.05] text-[var(--pip-ink)] sm:text-[2.25rem] lg:text-[2.55rem]">
              Network Infrastructure Planning &amp; Coordination
            </h1>
            <p className="mt-5 text-[17px] leading-[1.75] text-[var(--pip-ink)]">
              <strong className="font-semibold">
                Make informed network decisions before changes become costly.
              </strong>
            </p>
            <div className="mt-6 max-w-xl space-y-4 text-[18px] leading-[1.75] text-slate-700">
              <p>
                Opening a new business, renovating an existing space, or introducing
                new technology involves decisions that affect more than one system.
                POS, Wi-Fi, internet service, security, and other connected
                technologies all depend on network infrastructure—but their
                requirements aren&apos;t always considered together.
              </p>
              <p>
                PluggedIn Pros helps you understand your existing infrastructure,
                identify network requirements, clarify responsibilities, and
                coordinate network-related decisions with your technology providers
                and project partners, so you can focus on your business instead of
                sorting through the technical details.
              </p>
            </div>
            <div className="mt-8 flex flex-col gap-4 sm:flex-row sm:items-center sm:gap-5">
              <Link href="/contact?intent=general" className="btn-tap btn-mobile-full inline-flex min-h-12 items-center justify-center whitespace-nowrap rounded-md bg-[var(--pip-orange)] px-6 py-3.5 text-[16px] font-medium text-white no-underline transition hover:opacity-90">
                Discuss Your Project
              </Link>
            </div>
          </div>

          <div className="group/image relative aspect-square w-full overflow-hidden rounded-xl shadow-sm">
            <Image
              src="/images/home/why-choose-us/network-planning-approach-v1.webp"
              alt="Hands reviewing and annotating floor plans beside a laptop in a small-business setting."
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
            When Network Planning Can Help
          </h2>
          <p className="mt-5 text-base leading-relaxed text-slate-700 md:text-lg">
            Network planning is particularly valuable when you&apos;re making decisions
            that will affect your infrastructure, technology investments, or future
            operations.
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
            A Clearer Plan, With Fewer Loose Ends
          </h2>
          <p className="mt-5 text-base leading-relaxed text-slate-700 md:text-lg">
            We bring network requirements, technology dependencies, and outstanding
            decisions together so you have a clearer understanding of what needs to
            happen next.
          </p>
        </div>

        <div className="mt-10 grid items-start gap-8 lg:grid-cols-2 lg:gap-12">
          <div className="max-w-xl">
            <h3 className="text-[22px] font-semibold leading-snug text-[var(--pip-ink)]">
              How We Help
            </h3>
            <p className="mt-4 text-[17px] leading-[1.75] text-slate-700">
              Depending on your project, our planning and coordination services may include:
            </p>
            <ul className="mt-5 space-y-4 text-[17px] leading-[1.75] text-slate-700">
              {planningActivities.map((activity) => (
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
              Network Infrastructure Planning Brief
            </h3>
            <p className="mt-4 text-[17px] leading-[1.75] text-slate-700">
              A focused preliminary planning engagement produces a documented summary
              of key requirements, preliminary recommendations, dependencies,
              responsibilities, unresolved decisions, and recommended next steps.
            </p>
            <p className="mt-5 border-t border-[var(--pip-border)] pt-5 text-[17px] leading-[1.75] text-slate-700">
              The brief provides a practical basis for moving forward—not an
              installation-ready engineering design. Additional design or
              implementation work can be addressed separately.
            </p>
          </Surface>
        </div>

        <div className="mx-auto mt-10 max-w-3xl border-t border-[var(--pip-border)] pt-8 text-center text-[17px] leading-[1.75] text-slate-700">
          <p className="text-[var(--pip-ink)]">
            <strong className="font-semibold">Planning is available as a standalone engagement.</strong>
          </p>
          <p className="mt-2">
            You are not required to purchase additional services from PluggedIn Pros.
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
            Let&apos;s Discuss Your Network Planning Needs
          </h2>
          <p className="mt-5 text-[17px] leading-[1.8] text-slate-200">
            Whether you&apos;re preparing a new location, evaluating existing
            infrastructure, or facing decisions about technology purchases, tell us
            what you&apos;re working on.
          </p>
          <p className="mt-4 text-[17px] leading-[1.8] text-slate-200">
            <strong className="font-semibold">
              You don&apos;t need to have all the requirements figured out.
            </strong>{" "}
            We&apos;ll help determine whether a focused planning engagement makes sense
            for your situation.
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
