import Image from "next/image";
import Link from "next/link";
import Section from "@/components/layout/Section";
import SectionHeading from "@/components/layout/SectionHeading";
import Surface from "@/components/layout/Surface";

const services = [
  {
    number: "01",
    label: "Plan & Coordinate",
    title: "Network Infrastructure Planning & Coordination",
    value: "Get network requirements addressed before they become expensive problems.",
    href: "/services/network-planning",
    image: "/images/services/our-services/wifi-network-assessment-small-business-cafe-tablet-analysis-v1.webp",
    imageAlt:
      "Technician analyzing Wi-Fi network performance on a tablet inside a small business café environment",
    description: [
      "Opening a new location, renovating an existing space, or introducing new technology involves decisions that affect network infrastructure. POS systems, connected kitchen devices, security systems, wireless coverage, and internet service may all have requirements that need to be considered together.",
      "We help identify those requirements, clarify infrastructure dependencies, and coordinate with the providers and contractors involved—so network considerations are addressed while there's still time to make informed decisions.",
      "The result can be a documented planning basis that identifies requirements, unresolved decisions, responsibilities, and recommended next steps.",
    ],
    situations: [
      "Restaurant openings, renovations, and relocations",
      "Projects involving multiple technology vendors",
      "Early planning before equipment purchases or construction",
    ],
    cta: "Explore Planning & Coordination",
  },
  {
    number: "02",
    label: "Design & Implement",
    title: "Network Design, Implementation & Commissioning",
    value: "Build network infrastructure around how your business actually operates.",
    href: "/services/network-design-implementation",
    image: "/images/services/our-services/network-rack-ethernet-cable-troubleshooting-v1.webp",
    imageAlt:
      "Technician troubleshooting ethernet connections in a network rack",
    description: [
      "Reliable networks require more than selecting equipment. Network design must account for connected systems, wireless coverage, capacity, security requirements, and the physical environment.",
      "PluggedIn Pros helps translate business requirements into practical network designs, configures and integrates network equipment, coordinates network requirements with qualified installation contractors, and validates the implemented network before handoff.",
      "Engagements can address a complete network project or a defined portion of the work, depending on project requirements.",
    ],
    situations: [
      "New business locations and major renovations",
      "Network replacements, expansions, and upgrades",
      "Projects requiring network integration, validation, or commissioning",
    ],
    cta: "Explore Design & Implementation",
  },
  {
    number: "03",
    label: "Maintain & Support",
    title: "Network Maintenance & Support",
    value: "Keep your network reliable as your business changes.",
    href: "/services/network-maintenance-support",
    image: "/images/services/our-services/network-installation-router-small-business-it-rack-v1.webp",
    imageAlt:
      "Technician installing network equipment into a small business IT rack",
    description: [
      "An existing network needs attention as equipment ages, business requirements evolve, and new systems are introduced. Problems may also arise that require focused troubleshooting and corrective work.",
      "PluggedIn Pros provides practical network maintenance, configuration changes, equipment improvements, and troubleshooting to help businesses maintain reliable infrastructure and adapt to changing operational needs.",
      "Services are provided on demand for defined maintenance, troubleshooting, and network improvement needs, including qualifying networks installed by other providers.",
    ],
    situations: [
      "Network instability or connectivity problems",
      "Equipment replacements and configuration changes",
      "Adding devices, services, or network capabilities",
      "Maintaining and improving existing infrastructure",
    ],
    cta: "Explore Maintenance & Support",
  },
] as const;

function CommonSituations({ items }: { items: readonly string[] }) {
  return (
    <div className="mt-6">
      <p className="text-sm font-semibold text-[var(--pip-ink)]">Common situations</p>
      <ul className="mt-3 grid gap-2 text-sm leading-6 text-slate-700 sm:grid-cols-3 lg:grid-cols-1">
        {items.map((item) => (
          <li key={item} className="group/item flex gap-2 rounded-md px-2 py-1 transition duration-200 hover:bg-[var(--pip-bg-light)]">
            <span className="mt-[0.55rem] h-1 w-1 shrink-0 rounded-full bg-[var(--pip-orange)]" />
            <span>{item}</span>
          </li>
        ))}
      </ul>
    </div>
  );
}

export function OurServices() {
  return (
    <Section tone="mid" padded="lg">
      <SectionHeading
        align="center"
        title="Our Services"
      />

      <p className="mx-auto mt-5 max-w-3xl text-xl leading-[1.6] text-[var(--pip-ink)] md:text-[1.4rem] text-center">
        Network requirements change as businesses open, grow, and evolve.
        PluggedIn Pros offers three complementary service areas, each available
        according to your project&apos;s needs.
      </p>

      <div className="mt-12 space-y-8">
        {services.map((service, index) => {
          const reverse = index % 2 === 1;

          return (
            <Surface
              key={service.title}
              padding="sm"
              radius="lg"
              border
              shadow={false}
              className="overflow-hidden bg-white transition duration-200 hover:-translate-y-0.5 hover:border-[var(--pip-ink)] hover:shadow-sm"
            >
              <div
                className={[
                  "grid items-stretch lg:grid-cols-2",
                  reverse ? "lg:[&>*:first-child]:order-2" : "",
                ].join(" ")}
              >
                <div className="p-4 sm:p-5 lg:p-6 lg:h-full">
                  <div className="group/image relative min-h-[260px] overflow-hidden rounded-md lg:h-full">
                    <Image
                      src={service.image}
                      alt={service.imageAlt}
                      fill
                      className="object-cover transition duration-300 group-hover/image:scale-[1.02]"
                      sizes="(min-width: 1024px) 50vw, 100vw"
                    />
                  </div>
                </div>

                <div className="flex min-h-full flex-col justify-center px-6 py-8 sm:px-8 lg:px-12 lg:py-12">
                  <div className="max-w-xl">
                    <div className="text-[13px] font-semibold uppercase tracking-[0.16em] text-[var(--pip-orange)]">
                      {service.number} {service.label}
                    </div>

                    <h3 className="mt-3 font-heading text-3xl font-semibold leading-tight tracking-heading text-[var(--pip-ink)] md:text-[2rem]">
                      {service.title}
                    </h3>

                    <p className="mt-5 text-[17px] font-semibold leading-[1.75] text-[var(--pip-ink)]">
                      {service.value}
                    </p>

                    <div className="mt-5 space-y-4 text-[17px] leading-[1.75] text-slate-700">
                      {service.description.map((paragraph) => (
                        <p key={paragraph}>{paragraph}</p>
                      ))}
                    </div>

                    <CommonSituations items={service.situations} />

                    <div className="mt-8 flex flex-col items-start gap-4">
                      <Link href={service.href}>
                        <span className="group/link inline-flex items-center gap-2 text-[16px] font-semibold text-[var(--pip-ink)] no-underline">
                          <span
                            aria-hidden="true"
                            className="text-[var(--pip-orange)] text-base font-bold transition-transform duration-200 group-hover/link:translate-x-0.5"
                          >
                            →
                          </span>
                          <span className="underline-offset-4 group-hover/link:underline">
                            {service.cta}
                          </span>
                        </span>
                      </Link>
                    </div>
                  </div>
                </div>
              </div>
            </Surface>
          );
        })}
      </div>
    </Section>
  );
}
