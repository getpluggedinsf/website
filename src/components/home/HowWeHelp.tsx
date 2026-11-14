import Image from "next/image";
import Link from "next/link";
import Section from "@/components/layout/Section";
import SectionHeading from "@/components/layout/SectionHeading";
import Surface from "@/components/layout/Surface";

const services = [
  {
    step: "01",
    title: "Plan & Coordinate",
    body: "Identify network requirements before construction or purchasing decisions. Coordinate with technology vendors and clarify infrastructure needs, responsibilities, and dependencies to help prevent costly surprises.",
    href: "/services/network-planning",
    image: "/images/home/how-we-help/wifi-network-diagnostics-tablet-cafe-v1.webp",
    alt: "Technician analyzing Wi-Fi network diagnostics on a tablet in a café",
  },
  {
    step: "02",
    title: "Design & Implement",
    body: "Design, configure, install, and document business network equipment and infrastructure. Coordinate structured cabling and other specialized installation work with qualified contractors, integrate connected systems, and validate network performance before handoff.",
    href: "/services/network-design-implementation",
    image: "/images/home/how-we-help/network-rack-ethernet-cable-troubleshooting-v1.webp",
    alt: "Technician troubleshooting ethernet connections in a network rack",
  },
  {
    step: "03",
    title: "Maintain & Support",
    body: "Keep your network infrastructure reliable and aligned with changing business needs. From routine maintenance and configuration changes to equipment upgrades and troubleshooting, PluggedIn Pros provides practical, on-demand support to help your network adapt as your business evolves.",
    href: "/services/network-maintenance-support",
    image: "/images/home/how-we-help/wifi-access-point-installation-ceiling-technician-v1.webp",
    alt: "Technician installing a ceiling-mounted Wi-Fi access point",
  },
];

export default function HowWeHelp() {
  return (
    <Section tone="mid" padded="lg">
      <SectionHeading
        align="center"
        title="How We Help"
        body="PluggedIn Pros helps businesses plan, implement, and maintain reliable network infrastructure—from early project coordination through installation and ongoing support. Whether you're opening a new location, upgrading an existing network, or addressing changing operational needs, we can help at the stage that fits your project."
      />

      <div className="mt-8 grid gap-5 lg:grid-cols-3">
        {services.map((service) => (
          <Link
            key={service.title}
            href={service.href}
            className="group/card block h-full no-underline"
          >
            <Surface
              className="h-full overflow-hidden bg-white transition duration-200 group-hover/card:-translate-y-0.5 group-hover/card:border-[var(--pip-orange)]/60 group-hover/card:shadow-sm"
              padding="md"
              radius="md"
              border
              shadow={false}
            >
              <div className="flex h-full flex-col">
                <div className="mb-4 aspect-[16/9] overflow-hidden rounded-md">
                  <Image
                    src={service.image}
                    alt={service.alt}
                    width={1600}
                    height={900}
                    className="h-full w-full object-cover transition-transform duration-700 ease-out group-hover/card:scale-[1.02]"
                  />
                </div>

                <div className="mx-auto flex h-10 w-10 items-center justify-center text-sm font-bold tracking-[0.08em] text-[var(--pip-orange)] transition duration-200 group-hover/card:rounded-full group-hover/card:bg-[var(--pip-orange)]/10 group-hover/card:scale-105">
                  {service.step}
                </div>

                <h3 className="mt-4 text-[22px] font-semibold leading-snug text-[var(--pip-ink)]">
                  {service.title}
                </h3>

                <p className="mt-3 text-[16px] leading-[1.75] text-slate-700">
                  {service.body}
                </p>

                <div className="mt-auto pt-6">
                  <span className="inline-flex items-center gap-2 text-[16px] font-semibold text-[var(--pip-ink)] no-underline">
                    <span
                      aria-hidden="true"
                      className="text-[17px] text-[var(--pip-orange)] transition-transform duration-200 group-hover/card:translate-x-0.5"
                    >
                      →
                    </span>
                    <span className="underline-offset-4 group-hover/card:underline">
                      Learn more
                    </span>
                  </span>
                </div>
              </div>
            </Surface>
          </Link>
        ))}
      </div>

      <div className="mx-auto mt-8 max-w-3xl">
        <p className="text-center text-base font-medium leading-relaxed text-[var(--pip-ink)] md:text-lg">
          Whether you&apos;re planning a new project, improving an existing network,
          or adapting to new requirements, PluggedIn Pros provides focused network
          expertise when you need it.
        </p>
      </div>
    </Section>
  );
}
