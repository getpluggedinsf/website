import type { Metadata } from "next";
import Link from "next/link";
import Image from "next/image";
import Section from "@/components/layout/Section";
import Surface from "@/components/layout/Surface";
import { HoverImage } from "@/components/common/HoverImage";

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
    title: "The connections weren't planned before construction",
    description:
      "A restaurant finishes its renovation before discovering that kitchen printers, POS terminals, or wireless access points need network connections in locations where cabling wasn't provided. Adding those connections afterward can mean additional expense, exposed cabling, or disruption to the finished space.",
  },
  {
    title: "The technology providers have different requirements",
    description:
      "A POS provider, security installer, and internet service provider may each have specific connectivity or equipment requirements. Without someone reviewing how those requirements fit together, important dependencies can be overlooked until installation or commissioning.",
  },
  {
    title: "The network doesn't fit the way the restaurant operates",
    description:
      "A restaurant selects internet or wireless equipment without fully considering its connected devices, physical environment, or operational needs. The result may be a network that requires changes just as the business is preparing to open.",
  },
];

const capabilities = [
  {
    title: "Planning and coordination",
    description:
      "We identify network requirements, review technology dependencies, clarify responsibilities, and help resolve important questions before equipment purchases or construction decisions create unnecessary complications.",
  },
  {
    title: "Network design and implementation",
    description:
      "We develop practical network designs, select and configure appropriate equipment, and coordinate network requirements with qualified installation contractors and technology providers.",
  },
  {
    title: "Testing, documentation, and handoff",
    description:
      "We validate the implemented network against agreed requirements and document relevant equipment, configurations, and connections so the finished installation can be understood and maintained.",
  },
];

export default function RestaurantsPage() {
  return (
    <main className="w-full">
      <Section tone="navy" padded="lg">
        <nav aria-label="Breadcrumb" className="mb-10 text-sm text-slate-300">
          <ol className="flex flex-wrap items-center gap-2">
            <li className="flex items-center gap-2">
              <Link href="/" className="hover:text-white hover:underline">
                Home
              </Link>
              <span aria-hidden="true" className="text-slate-400">/</span>
            </li>
            <li><span aria-current="page">Restaurants</span></li>
          </ol>
        </nav>
        <div className="grid items-center gap-10 lg:grid-cols-[1.05fr_0.95fr]">
          <div className="min-w-0 max-w-3xl">
            <p className="text-sm font-semibold uppercase tracking-[0.18em] text-[var(--pip-orange)]">
              RESTAURANT NETWORK INFRASTRUCTURE
            </p>
            <h1 className="mt-4 font-heading text-4xl font-bold leading-tight tracking-heading text-white md:text-5xl">
              Your restaurant has enough moving parts. Don&apos;t let the network become another surprise.
            </h1>
            <div className="mt-6 space-y-4 text-[17px] leading-[1.75] text-slate-200">
              <p>
                Opening a restaurant, renovating an existing space, or preparing a
                new location means coordinating contractors, equipment, technology
                providers, and countless operational details. Your POS system,
                kitchen printers, Wi-Fi, internet service, security, and other
                connected technologies all depend on network infrastructure that
                needs to work together.
              </p>
              <p>
                PluggedIn Pros helps San Francisco restaurants plan, implement,
                and maintain that infrastructure. From a small café opening to a
                more extensive restaurant renovation, we identify network
                requirements, coordinate with technology providers, and help
                ensure the finished network supports the way your restaurant operates.
              </p>
            </div>
            <div className="mt-8">
              <Link
                href="/contact?intent=general"
                className="btn-tap btn-mobile-full inline-flex min-h-12 items-center justify-center rounded-md bg-[var(--pip-orange)] px-6 py-3.5 text-[16px] font-semibold text-white no-underline transition hover:brightness-105"
              >
                Discuss Your Restaurant Project
              </Link>
            </div>
          </div>
          <div className="group/image relative aspect-[4/3] w-full overflow-hidden rounded-lg lg:max-w-[560px] lg:justify-self-end">
            <Image
              src="/images/restaurants/restaurant-wifi-network-busy-dining-room-pos-v1.webp"
              alt="Busy restaurant environment with staff and connected point of sale technology"
              fill
              className="object-cover transition duration-300 group-hover/image:scale-[1.02]"
              sizes="(min-width: 1024px) 45vw, 100vw"
              priority
            />
          </div>
        </div>
      </Section>

      <Section tone="white" padded="lg">
        <div className="max-w-3xl">
          <h2 className="font-heading text-3xl font-semibold leading-tight tracking-heading text-[var(--pip-ink)] md:text-4xl">
            Small network oversights can create big problems later.
          </h2>
          <p className="mt-6 text-[17px] leading-[1.75] text-slate-700">
            Restaurant technology is often selected and installed by different
            providers. Each may understand its own equipment, but the network
            requirements connecting those systems aren&apos;t always considered together.
          </p>
        </div>
        <div className="mt-10 grid grid-cols-1 gap-8 lg:grid-cols-3">
          {scenarios.map((scenario) => (
            <div key={scenario.title} className="min-w-0 border-t border-[var(--pip-border)] pt-5">
              <h3 className="text-[22px] font-semibold leading-snug text-[var(--pip-ink)]">
                {scenario.title}
              </h3>
              <p className="mt-3 max-w-md text-[17px] leading-[1.75] text-slate-700">
                {scenario.description}
              </p>
            </div>
          ))}
        </div>
        <p className="mt-10 max-w-3xl text-[17px] leading-[1.75] text-slate-700">
          Identifying these issues early helps restaurant owners and project teams
          make informed decisions while there is still time to address them.
        </p>
      </Section>

      <Section tone="mid" padded="lg">
        <div className="max-w-3xl">
          <h2 className="font-heading text-3xl font-semibold leading-tight tracking-heading text-[var(--pip-ink)] md:text-4xl">
            Network expertise from early planning through implementation.
          </h2>
          <p className="mt-6 text-[17px] leading-[1.75] text-slate-700">
            PluggedIn Pros focuses on the network infrastructure that connects and
            supports restaurant technology. We help bring network requirements
            into focus, develop practical solutions, and coordinate network-related
            work with the other providers involved in the project.
          </p>
        </div>
        <div className="mt-8 grid grid-cols-1 gap-5 lg:grid-cols-3">
          {capabilities.map((capability) => (
            <Surface key={capability.title} padding="md" radius="lg" border shadow={false}>
              <h3 className="text-[22px] font-semibold leading-snug text-[var(--pip-ink)]">
                {capability.title}
              </h3>
              <p className="mt-3 text-[17px] leading-[1.75] text-slate-700">
                {capability.description}
              </p>
            </Surface>
          ))}
        </div>
        <div className="mt-10 max-w-3xl border-t border-[var(--pip-border)] pt-8">
          <h3 className="font-heading text-2xl font-semibold leading-snug text-[var(--pip-ink)]">
            The right level of involvement for your project
          </h3>
          <div className="mt-5 space-y-4 text-[17px] leading-[1.75] text-slate-700">
            <p>
              Not every restaurant needs an extensive network planning engagement.
              A small café or counter-service location may need help confirming
              POS connectivity, wireless requirements, internet service, and a few
              critical cabling locations before work begins.
            </p>
            <p>
              A larger restaurant, substantial renovation, or project involving
              multiple technology providers may require more detailed planning,
              design, and coordination.
            </p>
            <p>
              PluggedIn Pros can tailor its involvement to the project&apos;s actual
              requirements—whether that means resolving a handful of important
              infrastructure questions or supporting network design and
              implementation through opening.
            </p>
          </div>
        </div>
      </Section>

      <Section tone="white" padded="lg">
        <div className="max-w-3xl">
          <h2 className="font-heading text-2xl font-semibold leading-tight tracking-heading text-[var(--pip-ink)] md:text-3xl">
            Already operating? We can help with your existing network, too.
          </h2>
          <div className="mt-6 space-y-4 text-[17px] leading-[1.75] text-slate-700">
            <p>
              Restaurant networks change over time. New devices are added,
              equipment is replaced, configurations evolve, and connectivity
              problems can interrupt daily operations.
            </p>
            <p>
              PluggedIn Pros provides focused troubleshooting, maintenance, and
              network improvements for existing restaurants, including qualifying
              networks installed by other providers.
            </p>
            <p>
              Whether you&apos;re dealing with unreliable Wi-Fi, disconnected devices,
              an upcoming POS upgrade, or network equipment that has become
              difficult to manage, we can help identify what needs attention and
              recommend practical next steps.
            </p>
          </div>
          <div className="mt-6">
            <Link
              href="/services/network-maintenance-support"
              className="font-semibold text-[var(--pip-ink)] underline underline-offset-4 decoration-[var(--pip-orange)]/45 hover:decoration-[var(--pip-orange)]"
            >
              Explore Network Maintenance &amp; Support
            </Link>
          </div>
        </div>
      </Section>

      <Section tone="navy" padded="xl">
        <div className="grid items-center gap-10 lg:grid-cols-[1fr_0.9fr] lg:gap-14">
          <div className="min-w-0 max-w-2xl">
            <h2 className="font-heading text-3xl font-semibold leading-tight tracking-heading text-white md:text-4xl">
              Let&apos;s discuss your restaurant project.
            </h2>
            <div className="mt-6 space-y-4 text-[18px] leading-[1.75] text-slate-200">
              <p>
                Whether you&apos;re planning a new restaurant, renovating an existing
                location, or making changes to your network infrastructure, we&apos;d
                like to hear what you&apos;re working on.
              </p>
              <p>
                You don&apos;t need to have all the technical requirements figured
                out before contacting us. An initial conversation can help
                determine where network expertise would be useful and what the
                appropriate next steps might be.
              </p>
            </div>
            <div className="mt-8">
              <Link
                href="/contact?intent=general"
                className="btn-tap btn-mobile-full inline-flex min-h-12 items-center justify-center rounded-md bg-[var(--pip-orange)] px-6 py-3.5 text-[16px] font-semibold text-white no-underline transition hover:brightness-105 focus:outline-none focus:ring-2 focus:ring-[var(--pip-orange)] focus:ring-offset-2 focus:ring-offset-[var(--pip-navy)]"
              >
                Discuss Your Restaurant Project
              </Link>
            </div>
            <p className="mt-8 text-sm font-medium text-slate-300">
              Response within one business day.
            </p>
          </div>
          <HoverImage
            src="/images/restaurants/restaurant-owner-network-consultation-laptop-v1.webp"
            alt="Technician discussing network performance with restaurant owner over a laptop at a bar"
            sizes="(min-width: 1024px) 40vw, 100vw"
            className="rounded-lg"
          />
        </div>
      </Section>
    </main>
  );
}
