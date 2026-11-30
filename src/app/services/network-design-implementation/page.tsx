import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { Activity, Building2, Check, ClipboardCheck, FileText, Network, RefreshCw, Waypoints, Wifi } from "lucide-react";
import Section from "@/components/layout/Section";
import Surface from "@/components/layout/Surface";

export const metadata: Metadata = {
  title: "Network Design, Implementation & Commissioning",
  description:
    "Business network design, configuration, implementation, and commissioning for San Francisco restaurants and small businesses. Built, tested, and documented.",
  alternates: {
    canonical: "https://getpluggedinsf.com/services/network-design-implementation",
  },
  openGraph: {
    title: "Network Design, Implementation & Commissioning",
    description:
      "Business network design, configuration, implementation, and commissioning for San Francisco restaurants and small businesses. Built, tested, and documented.",
    url: "https://getpluggedinsf.com/services/network-design-implementation",
  },
};


const situations = [
  {
    title: "Building a Network for a New Location",
    body: "Establish reliable wired and wireless connectivity for the systems your business will depend on from opening day onward.",
    icon: Building2,
  },
  {
    title: "Upgrading Existing Infrastructure",
    body: "Replace aging equipment, improve network capabilities, or address limitations that prevent your existing infrastructure from meeting your business needs.",
    icon: RefreshCw,
  },
  {
    title: "Improving Wireless Coverage & Capacity",
    body: "Design or improve Wi-Fi connectivity based on your physical environment, connected devices, and operational requirements.",
    icon: Wifi,
  },
  {
    title: "Integrating New Technology Systems",
    body: "Adapt your network to support new POS systems, security cameras, audiovisual equipment, or other connected technologies.",
    icon: Waypoints,
  },
] as const;

const implementationActivities = [
  "Developing network designs and equipment recommendations",
  "Designing wired and wireless network connectivity",
  "Installing and configuring network equipment, including routing and segmentation",
  "Coordinating specialized installation work with qualified contractors",
  "Organizing and labeling equipment and connections within our scope of work",
  "Testing network functionality and performance against agreed requirements",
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
    title: "Maintain & Support",
    body: "Keep your network reliable and aligned with changing business requirements through ongoing maintenance, improvements, and troubleshooting.",
    label: "Explore Maintenance & Support",
    href: "/services/network-maintenance-support",
    icon: Activity,
  },
] as const;

export default function NetworkDesignImplementationPage() {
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
              <span aria-current="page" className="text-slate-600">Design &amp; Implement</span>
            </li>
          </ol>
        </nav>

        <div className="grid gap-10 lg:grid-cols-2 lg:items-center">
          <div className="max-w-[42rem]">
            <div className="flex items-center gap-3">
              <div className="flex h-12 w-12 shrink-0 items-center justify-center rounded-md bg-[var(--pip-orange)]/10 text-[var(--pip-orange)]">
                <Network className="h-7 w-7" strokeWidth={1.8} aria-hidden="true" />
              </div>
              <p className="text-[13px] font-semibold uppercase tracking-[0.16em] text-[color:var(--pip-orange-text,#c44320)]">
                DESIGN &amp; IMPLEMENT
              </p>
            </div>
            <h1 className="mt-4 font-heading tracking-heading text-[2rem] font-semibold leading-[1.05] text-[var(--pip-ink)] sm:text-[2.25rem] lg:text-[2.55rem]">
              Network Design &amp; Implementation
            </h1>
            <p className="mt-5 text-[17px] leading-[1.75] text-[var(--pip-ink)]">
              <strong className="font-semibold">
                Build a reliable network around how your business operates.
              </strong>
            </p>
            <div className="mt-6 max-w-xl space-y-4 text-[18px] leading-[1.75] text-slate-700">
              <p>
                Your network is the foundation that connects your business&apos;s
                technology systems—from POS terminals and office workstations to
                Wi-Fi, security cameras, and internet services. These systems need
                more than connectivity. They need network infrastructure designed
                and configured to support their individual requirements and work
                together reliably.
              </p>
              <p>
                PluggedIn Pros translates your business and technology
                requirements into practical network designs, configures and
                installs network equipment, and coordinates specialized
                installation work with qualified contractors. We validate network
                performance and document the implemented infrastructure to provide
                a clear foundation for ongoing operations.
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
              src="/images/services/installation/small-business-network-configuration-v1.webp"
              alt="Technician configuring network equipment in a small-business back office."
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
            When Network Design &amp; Implementation Can Help
          </h2>
          <p className="mt-5 text-base leading-relaxed text-slate-700 md:text-lg">
            Whether you&apos;re building a new network or adapting existing
            infrastructure, the design and implementation should reflect the needs
            of your business and the technologies it depends on.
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
            Built to Work. Tested and Documented.
          </h2>
          <p className="mt-5 text-base leading-relaxed text-slate-700 md:text-lg">
            We approach network design and implementation as an integrated
            process, considering how equipment, configurations, connected systems,
            and the physical environment work together.
          </p>
        </div>

        <div className="mt-10 grid items-start gap-8 lg:grid-cols-2 lg:gap-12">
          <div className="max-w-xl">
            <h3 className="text-[22px] font-semibold leading-snug text-[var(--pip-ink)]">
              How We Help
            </h3>
            <p className="mt-4 text-[17px] leading-[1.75] text-slate-700">
              Depending on your project, our design and implementation services
              may include:
            </p>
            <ul className="mt-5 space-y-4 text-[17px] leading-[1.75] text-slate-700">
              {implementationActivities.map((activity) => (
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
              A Validated and Documented Network
            </h3>
            <p className="mt-4 text-[17px] leading-[1.75] text-slate-700">
              We test the implemented network against agreed requirements and
              provide documentation appropriate to the scope of your engagement.
            </p>
            <p className="mt-4 text-[17px] leading-[1.75] text-slate-700">
              Documentation may include network diagrams, equipment inventories,
              configuration details, and validation results.
            </p>
            <p className="mt-5 border-t border-[var(--pip-border)] pt-5 text-[17px] leading-[1.75] text-slate-700">
              Our goal is to leave you with infrastructure that not only works,
              but can be understood, maintained, and adapted as your business
              evolves.
            </p>
          </Surface>
        </div>

        <div className="mx-auto mt-10 max-w-3xl border-t border-[var(--pip-border)] pt-8 text-center text-[17px] leading-[1.75] text-slate-700">
          <p className="text-[var(--pip-ink)]">
            <strong className="font-semibold">Engage us for a complete network implementation or a defined portion of a larger project.</strong>
          </p>
          <p className="mt-2">
            We can also work from an existing network design after reviewing its
            suitability for your environment.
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
            Let&apos;s Discuss Your Network Implementation Needs
          </h2>
          <p className="mt-5 text-[17px] leading-[1.8] text-slate-200">
            Whether you&apos;re establishing a network for a new location, upgrading
            existing infrastructure, or introducing new technology, tell us what
            you&apos;re working on.
          </p>
          <p className="mt-4 text-[17px] leading-[1.8] text-slate-200">
            <strong className="font-semibold">
              You don&apos;t need to have all the technical details figured out.
            </strong>{" "}
            We&apos;ll help you determine what your network requires and explore
            practical next steps.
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
