import { Activity, ClipboardCheck, Network } from "lucide-react";
import Link from "next/link";
import Section from "@/components/layout/Section";
import SectionHeading from "@/components/layout/SectionHeading";
import Surface from "@/components/layout/Surface";

const services = [
  {
    icon: ClipboardCheck,
    title: "Plan & Coordinate",
    body: "Establish your network requirements and make informed infrastructure, equipment, and service decisions. We coordinate with technology vendors and cabling installers to help ensure everyone understands what's needed and who's responsible.",
    href: "/services/network-planning",
  },
  {
    icon: Network,
    title: "Design & Implement",
    body: "Build a reliable network around your business requirements. We design, configure, install, and document network equipment, coordinate specialized installation work with qualified contractors, and validate network performance before handoff.",
    href: "/services/network-design-implementation",
  },
  {
    icon: Activity,
    title: "Maintain & Support",
    body: "Keep your network infrastructure reliable and aligned with changing business needs. From routine maintenance and configuration changes to equipment upgrades and troubleshooting, PluggedIn Pros provides practical, on-demand support to help your network adapt as your business evolves.",
    href: "/services/network-maintenance-support",
  },
];

export default function HowWeHelp() {
  return (
    <Section tone="mid" padded="lg">
      <SectionHeading
        align="center"
        title="How We Help"
        body="PluggedIn Pros helps bring your network and connected systems together, creating a reliable foundation for your business operations. We help manage the network-related technical details and coordinate with technology providers so you can spend more time focusing on your business."
      />

      <div className="mt-8 grid gap-5 lg:grid-cols-3">
        {services.map((service) => {
          const Icon = service.icon;

          return (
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
                  <div className="flex items-center gap-3">
                    <div className="flex h-12 w-12 shrink-0 items-center justify-center rounded-md bg-[var(--pip-orange)]/10 text-[var(--pip-orange)]">
                      <Icon className="h-7 w-7" strokeWidth={1.8} aria-hidden="true" />
                    </div>
                    <h3 className="min-w-0 text-[22px] font-semibold leading-snug text-[var(--pip-ink)]">
                      {service.title}
                    </h3>
                  </div>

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
          );
        })}
      </div>

      <div className="mx-auto mt-8 max-w-3xl">
        <p className="text-center text-base font-normal leading-relaxed text-[var(--pip-ink)] md:text-lg">
          <strong className="font-semibold">
            Projects don&apos;t have to be large or complex to benefit from professional
            network expertise.
          </strong>{" "}
          Whether you&apos;re opening a small café, coordinating a
          larger buildout, or improving an existing network, we tailor the scope of
          our services to your needs—from addressing a specific challenge to
          supporting your entire project.
        </p>
      </div>
    </Section>
  );
}
