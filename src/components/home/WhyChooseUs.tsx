import Section from "@/components/layout/Section";
import SectionHeading from "@/components/layout/SectionHeading";
import Surface from "@/components/layout/Surface";
import PlugIcon from "@/components/icons/PlugIcon";
import Image from "next/image";
import Link from "next/link";

const reasons = [
  {
    title: "Focused Network Expertise",
    body: "PluggedIn Pros specializes in the network infrastructure that connects business-critical systems, including POS, staff and guest Wi-Fi, security, and other connected technologies.",
  },
  {
    title: "Coordination Across Technologies",
    body: "We work alongside POS providers, ISPs, security vendors, contractors, and other specialists to identify shared network requirements and clarify responsibilities.",
  },
  {
    title: "Client-Centered Recommendations",
    body: "We start with your business requirements and recommend practical network solutions that fit your operations, project scope, and budget—not simply a particular vendor's offerings.",
  },
  {
    title: "Documentation & Clear Handoffs",
    body: "We document network equipment, configurations, and important infrastructure details so businesses have useful information for ongoing support, maintenance, and future changes.",
  },
];

export default function WhyChooseUs() {
  return (
    <Section tone="white" padded="lg">
      <SectionHeading
        align="center"
        title="Why Small Businesses Choose PluggedIn Pros"
        body="Reliable business networks depend on more than individual products or installations. They require focused network expertise, coordination across technologies, and decisions grounded in how the business operates."
      />

      <div className="mt-10 grid gap-8 lg:grid-cols-[1fr_0.95fr] lg:items-center">
        <div className="max-w-[34rem] mx-auto lg:mx-0">
          <ul className="space-y-6">
            {reasons.map((reason) => (
              <li key={reason.title} className="group/item flex gap-3 rounded-md px-2 py-1.5 transition duration-200 hover:bg-[var(--pip-bg-light)]">
                <PlugIcon className="mt-1 h-3.5 w-3.5 shrink-0 text-[var(--pip-orange)]" />

                <div>
                  <h3 className="text-[22px] font-semibold leading-snug text-[var(--pip-ink)]">
                    {reason.title}
                  </h3>

                  <p className="mt-1.5 text-[17px] leading-relaxed text-slate-700">
                    {reason.body}
                  </p>
                </div>
              </li>
            ))}
          </ul>
        </div>

        <Surface
          tone="light"
          padding="sm"
          radius="md"
          border
          shadow={false}
          className="group h-fit self-center overflow-hidden"
        >
          <div className="relative aspect-[4/3] w-full">
            <Image
              src="/images/home/why-choose-us/network-rack-patch-cables-technician-v1.webp"
              alt="Technician organizing patch cables in a network rack"
              fill
              className="object-cover transition-transform duration-700 ease-out group-hover:scale-[1.02]"
            />
          </div>
        </Surface>
      </div>
      <p className="mt-6 text-center text-[16px] leading-relaxed text-slate-700">
        Our approach combines{" "}
        <Link
          href="/about"
          className="font-medium text-[var(--pip-ink)] underline underline-offset-4 decoration-[var(--pip-orange)]/45 hover:decoration-[var(--pip-orange)]"
        >
          hands-on experience in business environments
        </Link>{" "}
        with practical planning, implementation, and support.
      </p>
    </Section>
  );
}
