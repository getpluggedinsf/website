import type { Metadata } from "next";
import Link from "next/link";
import Image from "next/image";
import { Check, ClipboardCheck, ClipboardX, Construction, FileCheck, Network, ScanSearch, Waypoints } from "lucide-react";
import Section from "@/components/layout/Section";
import Surface from "@/components/layout/Surface";

export const metadata: Metadata = {
  title: "Restaurant Network Planning & Infrastructure",
  description:
    "Network infrastructure planning, coordination, design, and implementation for San Francisco restaurant openings, renovations, and expansions—from small cafés to larger projects.",
  alternates: { canonical: "/restaurants" },
  openGraph: {
    title: "Restaurant Network Planning & Infrastructure",
    description:
      "Network infrastructure planning, coordination, design, and implementation for San Francisco restaurant openings, renovations, and expansions—from small cafés to larger projects.",
    url: "/restaurants",
  },
};

const scenarios = [
  {
    title: "Missing Infrastructure Requirements",
    description: "POS terminals, kitchen printers, and Wi-Fi access points may need connections in locations that weren't considered during construction. Adding cabling after walls and ceilings are closed can mean costly rework, exposed cabling, or delays as opening day approaches.",
    icon: Construction,
  },
  {
    title: "Overlooking Existing Infrastructure",
    description: "Taking over an existing restaurant doesn't necessarily mean starting from scratch. Evaluating existing cabling and network equipment can help you avoid replacing infrastructure that could be reused while identifying limitations that need to be addressed before opening.",
    icon: ScanSearch,
  },
  {
    title: "Overlapping Technology Requirements",
    description: "Your POS provider may require dedicated wireless equipment that cannot also support guest or staff Wi-Fi. Understanding how different providers' requirements fit together early can help avoid unexpected equipment purchases, additional cabling, and compromises in network functionality or support.",
    icon: Waypoints,
  },
  {
    title: "Unsuitable Equipment and Services",
    description: "A managed Wi-Fi service may seem like the right choice until you discover it doesn't support a feature you need, such as collecting guest email addresses. Discovering these limitations after signing a long-term contract can leave you paying for additional equipment or services.",
    icon: ClipboardX,
  },
] as const;

const stages = [
  {
    title: "Plan & Coordinate",
    description: "Evaluate existing infrastructure, establish network requirements, and bring together the requirements of your technology providers. We help clarify responsibilities and resolve important infrastructure questions before construction, equipment purchases, or service commitments.",
    icon: ClipboardCheck,
    href: "/services/network-planning",
    label: "Explore Planning & Coordination"
  },
  {
    title: "Design & Implement",
    description: "Translate your restaurant's requirements into a practical network design. We select, configure, and install network equipment and coordinate specialized installation work with qualified contractors to help ensure your infrastructure supports the way your restaurant operates.",
    icon: Network,
    href: "/services/network-design-implementation",
    label: "Explore Design & Implementation"
  },
  {
    title: "Validate & Document",
    description: "Test the implemented network against agreed requirements and document relevant equipment, configurations, and connections. We help establish a reliable, understandable foundation for opening day, ongoing maintenance, and future changes.",
    icon: FileCheck,
    href: null,
    label: null
  },
] as const;

const networkChallenges = [
  "Unreliable Wi-Fi or intermittent connectivity",
  "POS terminals and kitchen printers losing connectivity",
  "New POS, security, or audiovisual systems",
  "Aging or poorly documented network equipment",
  "Changes to internet service or wireless requirements"
] as const;

export default function RestaurantsPage() {
  return (
    <main className="w-full">
      <Section tone="warm" padded="md">
        <nav aria-label="Breadcrumb" className="mb-10 text-sm text-slate-500">
          <ol className="flex flex-wrap items-center gap-2">
            <li className="flex items-center gap-2">
              <Link href="/" className="no-underline transition hover:text-[var(--pip-ink)] hover:underline">
                Home
              </Link>
              <span aria-hidden="true" className="text-slate-400">/</span>
            </li>
            <li><span aria-current="page" className="text-slate-600">Restaurants</span></li>
          </ol>
        </nav>
        <div className="grid gap-10 lg:grid-cols-2 lg:items-center">
          <div className="max-w-[42rem]">
            <p className="text-sm font-semibold uppercase tracking-[0.18em] text-[color:var(--pip-orange-text,#c44320)]">
              RESTAURANT NETWORK INFRASTRUCTURE
            </p>
            <h1 className="mt-4 font-heading tracking-heading text-[2rem] font-semibold leading-[1.05] text-[var(--pip-ink)] sm:text-[2.25rem] lg:text-[2.55rem]">
              Better Network Decisions Now. Fewer Surprises on Opening Day.
            </h1>
            <div className="mt-6 max-w-xl space-y-4 text-[18px] leading-[1.75] text-slate-700">
              <p>
                Opening or renovating a restaurant means juggling contractors,
                equipment purchases, technology providers, staffing, and countless
                operational details. Although your POS system, kitchen printers,
                Wi-Fi, security cameras, and other connected technologies may come
                from different providers, they all rely on a common foundation: your
                restaurant&apos;s network.
              </p>
              <p>
                PluggedIn Pros helps San Francisco restaurants take some of the
                technical burden out of preparing for opening day. We evaluate
                existing infrastructure, identify new network requirements, and
                coordinate network-related decisions with your technology providers
                and project team. From a small café opening to a more extensive
                restaurant buildout, we provide network planning, implementation,
                and ongoing support tailored to the way your restaurant operates.
              </p>
            </div>
            <div className="mt-8 flex flex-col gap-4 sm:flex-row sm:items-center sm:gap-5">
              <Link href="/contact?intent=general" className="btn-tap btn-mobile-full inline-flex min-h-12 items-center justify-center whitespace-nowrap rounded-md bg-[var(--pip-orange)] px-6 py-3.5 text-[16px] font-medium text-white no-underline transition hover:opacity-90">
                Discuss Your Restaurant Project
              </Link>
            </div>
          </div>
          <div className="group/image relative aspect-[5/4] w-full overflow-hidden rounded-xl shadow-sm">
            <Image
              src="/images/restaurants/restaurant-interior-preparing-for-service-v1.webp"
              alt="Restaurant staff preparing the dining room and point-of-sale system before service."
              fill
              sizes="(min-width: 1024px) 45vw, 100vw"
              priority
              className="object-cover transition-transform duration-700 ease-out motion-safe:group-hover/image:scale-[1.02] motion-reduce:transition-none"
            />
          </div>
        </div>
      </Section>

      <Section tone="mid" padded="lg">
        <div className="mx-auto max-w-3xl text-center">
          <h2 className="font-heading tracking-heading text-3xl font-semibold text-[var(--pip-ink)] md:text-4xl">
            Avoid Costly Network Surprises
          </h2>
          <p className="mt-5 text-base leading-relaxed text-slate-700 md:text-lg">
            Restaurant technology is often selected and installed by different
            providers. Each may understand its own equipment and services, but
            without coordinated planning, important network requirements can be
            overlooked until decisions become difficult or expensive to change.
          </p>
        </div>
        <div className="mt-10 grid gap-6 md:grid-cols-2">
          {scenarios.map((scenario) => {
            const Icon = scenario.icon;
            return (
              <Surface key={scenario.title} tone="white" padding="md" radius="md" border shadow={false}>
                <div className="flex items-start gap-3">
                  <Icon className="mt-1 h-6 w-6 shrink-0 text-[var(--pip-orange)]" strokeWidth={1.8} aria-hidden="true" />
                  <h3 className="text-[22px] font-semibold leading-snug text-[var(--pip-ink)]">{scenario.title}</h3>
                </div>
                <p className="mt-3 text-[17px] leading-[1.75] text-slate-700">{scenario.description}</p>
              </Surface>
            );
          })}
        </div>
        <p className="mx-auto mt-10 max-w-3xl text-center text-[17px] leading-[1.75] text-slate-700">
          <strong className="font-semibold">
            Identifying these issues early gives you more options while decisions are
            still relatively easy and inexpensive to change.
          </strong>
        </p>
      </Section>

      <Section tone="white" padded="lg">
        <div className="mx-auto max-w-3xl text-center">
          <h2 className="font-heading tracking-heading text-3xl font-semibold text-[var(--pip-ink)] md:text-4xl">
            Network Expertise From Planning Through Opening
          </h2>
          <p className="mt-5 text-base leading-relaxed text-slate-700 md:text-lg">
            You shouldn&apos;t have to become a network specialist to open a
            restaurant. PluggedIn Pros helps you understand your infrastructure
            needs, navigate technology decisions, and coordinate network
            requirements with the other professionals involved in your project—so
            you can spend more time focusing on your restaurant.
          </p>
        </div>
        <div className="mt-10 grid gap-5 lg:grid-cols-3">
          {stages.map((stage) => {
            const Icon = stage.icon;
            return (
              <Surface key={stage.title} tone="white" padding="md" radius="md" border shadow={false} className="h-full">
                <div className="flex h-full flex-col">
                  <div className="flex items-start gap-3">
                    <Icon className="mt-1 h-6 w-6 shrink-0 text-[var(--pip-orange)]" strokeWidth={1.8} aria-hidden="true" />
                    <h3 className="text-[22px] font-semibold leading-snug text-[var(--pip-ink)]">{stage.title}</h3>
                  </div>
                  <p className="mt-3 text-[17px] leading-[1.75] text-slate-700">{stage.description}</p>
                  {stage.href && (
                    <div className="mt-auto pt-6">
                      <Link href={stage.href} className="group/link inline-flex items-center gap-2 text-[16px] font-semibold text-[var(--pip-ink)] no-underline">
                        <span aria-hidden="true" className="text-[17px] text-[var(--pip-orange)] transition-transform duration-200 group-hover/link:translate-x-0.5">→</span>
                        <span className="underline-offset-4 group-hover/link:underline">{stage.label}</span>
                      </Link>
                    </div>
                  )}
                </div>
              </Surface>
            );
          })}
        </div>
      </Section>

      <Section tone="light" padded="lg">
        <div className="grid items-center gap-10 lg:grid-cols-2 lg:gap-12">
          <div className="max-w-2xl lg:order-last">
            <h2 className="font-heading tracking-heading text-3xl font-semibold text-[var(--pip-ink)] md:text-4xl">
              The Right Level of Support for Your Restaurant
            </h2>
            <div className="mt-6 space-y-4 text-[17px] leading-[1.75] text-slate-700">
              <p>
                Not every restaurant needs an extensive network planning engagement or
                a completely new network.
              </p>
              <p>
                If you&apos;re opening a small café or taking over an existing
                restaurant space, you may simply need help determining what
                infrastructure can be reused, confirming POS and wireless
                requirements, or identifying a few important changes before opening.
              </p>
              <p>
                A more extensive renovation or a project involving multiple technology
                providers may benefit from detailed network planning, design, and
                coordination throughout the project.
              </p>
              <p>
                <strong className="font-semibold">Our involvement is tailored to what your restaurant actually needs.</strong>{" "}
                Engage us to address a specific infrastructure question, evaluate an
                existing network, or support your project from early planning through opening.
              </p>
              <p>
                Planning and coordination are available as standalone services. You
                are not required to engage PluggedIn Pros for network implementation.
              </p>
            </div>
          </div>
          <div className="group/image relative aspect-[5/4] w-full overflow-hidden rounded-xl shadow-sm lg:order-first">
            <Image
              src="/images/restaurants/engagement-flexibility/neighborhood-cafe-operations-v1.webp"
              alt="A café worker behind the counter of a small neighborhood café."
              fill
              sizes="(min-width: 1024px) 50vw, 100vw"
              className="object-cover transition-transform duration-700 ease-out motion-safe:group-hover/image:scale-[1.02] motion-reduce:transition-none"
            />
          </div>
        </div>
      </Section>

      <Section tone="white" padded="lg">
        <h2 className="mx-auto max-w-3xl text-center font-heading tracking-heading text-3xl font-semibold text-[var(--pip-ink)] md:text-4xl">
          Supporting Your Restaurant Beyond Opening Day
        </h2>
        <div className="mt-10 grid items-start gap-8 lg:grid-cols-2 lg:gap-12">
          <div className="max-w-xl">
            <div className="space-y-4 text-[17px] leading-[1.75] text-slate-700">
              <p>
                Your restaurant&apos;s network needs will continue to evolve after
                opening. Equipment ages, new technologies are introduced, and
                connectivity problems can interrupt daily operations.
              </p>
              <p>
                PluggedIn Pros provides focused troubleshooting, maintenance, and
                network improvements to help keep your infrastructure reliable,
                manageable, and aligned with the changing needs of your restaurant.
              </p>
              <p>
                We also support networks installed by other providers, subject to an
                evaluation of the existing equipment, configuration, and available
                access.
              </p>
            </div>
            <div className="mt-6">
              <Link href="/services/network-maintenance-support" className="group/link inline-flex items-center gap-2 text-[16px] font-semibold text-[var(--pip-ink)] no-underline">
                <span aria-hidden="true" className="text-[17px] text-[var(--pip-orange)] transition-transform duration-200 group-hover/link:translate-x-0.5">→</span>
                <span className="underline-offset-4 group-hover/link:underline">Explore Network Maintenance &amp; Support</span>
              </Link>
            </div>
          </div>
          <Surface tone="light" padding="md" radius="md" border shadow={false} className="sm:p-8">
            <h3 className="font-heading text-2xl font-semibold leading-snug text-[var(--pip-ink)]">
              Common Restaurant Network Challenges
            </h3>
            <ul className="mt-5 space-y-4 text-[17px] leading-[1.75] text-slate-700">
              {networkChallenges.map((challenge) => (
                <li key={challenge} className="flex gap-3">
                  <Check className="mt-1 h-5 w-5 shrink-0 text-[var(--pip-orange)]" strokeWidth={1.8} aria-hidden="true" />
                  <span>{challenge}</span>
                </li>
              ))}
            </ul>
          </Surface>
        </div>
      </Section>

      <Section tone="navy" padded="xl">
        <div className="mx-auto max-w-3xl text-center">
          <h2 className="font-heading tracking-heading text-3xl font-bold text-white md:text-4xl">
            Let&apos;s Discuss Your Restaurant Project
          </h2>
          <p className="mt-5 text-[17px] leading-[1.8] text-slate-200">
            Whether you&apos;re reviewing plans for a new restaurant, taking over an
            existing space, or already working with contractors and technology
            providers, an early conversation can help identify where network
            expertise would be useful.
          </p>
          <p className="mt-4 text-[17px] leading-[1.8] text-slate-200">
            <strong className="font-semibold">
              You don&apos;t need to have all the technical requirements figured out before reaching out.
            </strong>{" "}
            Tell us what you&apos;re working on, and we&apos;ll discuss your needs and
            explore practical next steps.
          </p>
          <div className="mt-8 flex justify-center">
            <Link href="/contact?intent=general" className="btn-tap btn-mobile-full inline-flex min-h-12 items-center justify-center whitespace-nowrap rounded-md bg-[var(--pip-orange)] px-6 py-3.5 text-[16px] font-medium text-white no-underline transition hover:opacity-90 tracking-[0.02em]">
              Discuss Your Restaurant Project
            </Link>
          </div>
          <p className="mt-4 text-sm font-medium text-slate-300">Response within one business day.</p>
        </div>
      </Section>
    </main>
  );
}
