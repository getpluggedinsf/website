import { Activity, ClipboardCheck, Network } from "lucide-react";
import Link from "next/link";
import Section from "@/components/layout/Section";
import Surface from "@/components/layout/Surface";

const services = [
  {
    label: "PLAN & COORDINATE",
    title: "Network Infrastructure Planning & Coordination",
    value: "Make informed network decisions before changes become costly.",
    href: "/services/network-planning",
    icon: ClipboardCheck,
    description: [
      "Opening a new location, renovating an existing space, or introducing new technology involves decisions that affect your network infrastructure. Understanding what's already available, what can be reused, and what needs to be added or upgraded can help you avoid unnecessary expenses.",
      "We help establish network requirements and coordinate with technology providers and cabling installers so that important infrastructure needs are addressed while there's still time to make informed decisions.",
      "Our planning services help you understand what's needed, who's responsible, and which decisions still need to be made before moving forward.",
    ],
    situations: [
      "Business openings, renovations, and relocations",
      "Evaluating existing network infrastructure",
      "Projects involving multiple technology providers",
      "Planning before equipment purchases or construction",
    ],
    cta: "Explore Planning & Coordination",
  },
  {
    label: "DESIGN & IMPLEMENT",
    title: "Network Design & Implementation",
    value: "Build a reliable network around how your business operates.",
    href: "/services/network-design-implementation",
    icon: Network,
    description: [
      "Reliable networks require more than selecting equipment. Network design must account for connected systems, wireless coverage, capacity, security requirements, and the physical environment.",
      "PluggedIn Pros translates your business requirements into practical network designs, configures and installs network equipment, and coordinates specialized installation work with qualified contractors.",
      "We validate network performance and document the implemented network to provide a clear handoff and a useful foundation for future maintenance and improvements.",
    ],
    situations: [
      "New business locations and renovations",
      "Network replacements, expansions, and upgrades",
      "Integrating new systems into existing networks",
      "Network performance validation and commissioning",
    ],
    cta: "Explore Design & Implementation",
  },
  {
    label: "MAINTAIN & SUPPORT",
    title: "Network Maintenance & Support",
    value: "Keep your network reliable as your business changes.",
    href: "/services/network-maintenance-support",
    icon: Activity,
    description: [
      "Your network needs attention as equipment ages, business requirements evolve, and new technologies are introduced. Whether you're upgrading your POS system, adding connected devices, or experiencing connectivity problems, your network needs to keep pace with your operations.",
      "PluggedIn Pros provides practical network maintenance, configuration changes, equipment upgrades, and troubleshooting to help keep your infrastructure reliable and aligned with your business needs.",
      "We provide on-demand support for specific network challenges and ongoing infrastructure improvements, including networks originally installed by other providers, subject to an evaluation of the existing environment.",
    ],
    situations: [
      "Network instability or connectivity problems",
      "Equipment replacements and configuration changes",
      "Adding new technology systems or network capabilities",
      "Maintaining and improving existing infrastructure",
    ],
    cta: "Explore Maintenance & Support",
  },
] as const;

export function OurServices() {
  return (
    <Section tone="mid" padded="lg">
      <div className="mx-auto max-w-3xl text-center">
        <h2 className="font-heading tracking-heading text-3xl font-semibold text-[var(--pip-ink)] md:text-4xl">
          Our Services
        </h2>
        <div className="mt-5 space-y-4 text-base leading-relaxed text-slate-700 md:text-lg">
          <p>
            Network requirements change as businesses open, grow, and evolve.
            PluggedIn Pros offers three complementary service areas to support your
            business at each stage.
          </p>
          <p>
            <strong className="font-semibold">
              Engage us for a specific network challenge or for support throughout
              your project.
            </strong>{" "}
            We tailor the scope of our services to your business requirements,
            existing infrastructure, and project goals.
          </p>
        </div>
      </div>

      <div className="mt-12 space-y-8">
        {services.map((service) => {
          const Icon = service.icon;

          return (
            <Surface
              key={service.title}
              tone="white"
              padding="md"
              radius="md"
              border
              shadow={false}
              className="sm:p-8 lg:p-10"
            >
              <div className="flex items-center gap-3">
                <div className="flex h-12 w-12 shrink-0 items-center justify-center rounded-md bg-[var(--pip-orange)]/10 text-[var(--pip-orange)]">
                  <Icon className="h-7 w-7" strokeWidth={1.8} aria-hidden="true" />
                </div>
                <p className="text-[13px] font-semibold uppercase tracking-[0.16em] text-[var(--pip-orange)]">
                  {service.label}
                </p>
              </div>

              <h3 className="mt-4 font-heading text-3xl font-semibold leading-tight tracking-heading text-[var(--pip-ink)] md:text-[2rem]">
                {service.title}
              </h3>
              <p className="mt-4 text-[17px] leading-[1.75] text-[var(--pip-ink)]">
                <strong className="font-semibold">{service.value}</strong>
              </p>

              <div className="mt-6 grid gap-8 lg:grid-cols-[minmax(0,5fr)_minmax(0,3fr)] lg:gap-12">
                <div className="min-w-0 max-w-3xl space-y-4 text-[17px] leading-[1.75] text-slate-700">
                  {service.description.map((paragraph) => (
                    <p key={paragraph}>{paragraph}</p>
                  ))}
                </div>
                <div className="min-w-0 lg:border-l lg:border-[var(--pip-border)] lg:pl-8">
                  <h4 className="font-[family-name:var(--font-inter)] text-[17px] font-semibold leading-[1.75] text-[var(--pip-ink)]">
                    Common situations
                  </h4>
                  <ul className="mt-3 space-y-3 text-[17px] leading-[1.75] text-slate-700">
                    {service.situations.map((item) => (
                      <li key={item} className="flex gap-3">
                        <span aria-hidden="true" className="mt-[0.7rem] h-1 w-1 shrink-0 rounded-full bg-[var(--pip-orange)]" />
                        <span>{item}</span>
                      </li>
                    ))}
                  </ul>
                </div>
              </div>

              <div className="mt-8">
                <Link href={service.href} className="group/link inline-flex items-center gap-2 text-[16px] font-semibold text-[var(--pip-ink)] no-underline">
                  <span aria-hidden="true" className="text-[17px] text-[var(--pip-orange)] transition-transform duration-200 group-hover/link:translate-x-0.5">
                    →
                  </span>
                  <span className="underline-offset-4 group-hover/link:underline">
                    {service.cta}
                  </span>
                </Link>
              </div>
            </Surface>
          );
        })}
      </div>
    </Section>
  );
}
