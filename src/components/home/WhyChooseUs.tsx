import Section from "@/components/layout/Section";
import SectionHeading from "@/components/layout/SectionHeading";
import { Brain, FolderOpen, Handshake, Target } from "lucide-react";
import Image from "next/image";

const reasons = [
  {
    title: "Focused Network Expertise",
    body: "We specialize in the network infrastructure your business depends on, helping you make informed design decisions, identify performance issues, and build reliable networks suited to your business environment.",
    icon: Brain,
  },
  {
    title: "Coordination Across Technologies",
    body: "We work alongside POS providers, audiovisual specialists, security vendors, internet service providers, and cabling installers to identify shared network requirements, address dependencies, and clarify responsibilities.",
    icon: Handshake,
  },
  {
    title: "Business-First Recommendations",
    body: "We start with your business requirements and recommend practical network solutions that fit your operations, project scope, and budget—not simply a particular vendor's offerings.",
    icon: Target,
  },
  {
    title: "Documentation & Clear Handoffs",
    body: "We document your network equipment, configurations, and important infrastructure details so you have a clear understanding of your network and useful information for future maintenance, upgrades, or changes in service providers.",
    icon: FolderOpen,
  },
];

export default function WhyChooseUs() {
  return (
    <Section tone="white" padded="lg">
      <SectionHeading
        align="center"
        title="The PluggedIn Pros Approach"
        body="A reliable business network is more than a collection of connected equipment. It should be designed around how your business operates, support the systems you depend on, and provide a foundation for future changes."
      />

      <div className="mt-10 grid gap-8 lg:grid-cols-[1fr_0.95fr] lg:items-center">
        <div className="max-w-[34rem] mx-auto lg:mx-0">
          <ul className="space-y-6">
            {reasons.map((reason) => {
              const Icon = reason.icon;

              return (
                <li key={reason.title} className="group/item flex gap-3 rounded-md px-2 py-1.5 transition duration-200 hover:bg-[var(--pip-bg-light)]">
                  <Icon
                    className="mt-1 h-6 w-6 shrink-0 text-[var(--pip-orange)]"
                    strokeWidth={1.8}
                    aria-hidden="true"
                  />

                  <div>
                    <h3 className="text-[22px] font-semibold leading-snug text-[var(--pip-ink)]">
                      {reason.title}
                    </h3>

                    <p className="mt-1.5 text-[17px] leading-relaxed text-slate-700">
                      {reason.body}
                    </p>
                  </div>
                </li>
              );
            })}
          </ul>
        </div>

        <div className="group h-fit self-center overflow-hidden rounded-xl shadow-sm">
          <div className="relative aspect-[5/4] w-full">
            <Image
              src="/images/home/why-choose-us/network-documentation-and-workmanship-v1.webp"
              alt="Network equipment, labeled connections, and technical documentation being reviewed in a small business workspace."
              fill
              sizes="(min-width: 1024px) 50vw, 100vw"
              className="object-cover transition-transform duration-700 ease-out motion-safe:group-hover:scale-[1.02] motion-reduce:transition-none"
            />
          </div>
        </div>
      </div>
    </Section>
  );
}
