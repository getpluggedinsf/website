import type { Metadata } from "next";
import { Fragment } from "react";
import { Cable, ClipboardCheck, Waypoints } from "lucide-react";
import { ServiceFamilyPage } from "@/components/services/detail/ServiceFamilyPage";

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

export default function NetworkPlanningPage() {
  return (
    <ServiceFamilyPage
      hero={{
        family: "PLAN & COORDINATE",
        serviceName: "Network Infrastructure Planning & Coordination",
        headline:
          "Get the network requirements right before the expensive decisions are made.",
        paragraphs: [
          "Opening a restaurant, renovating a commercial space, or introducing new technology involves decisions that affect more than one system. POS, Wi-Fi, internet service, security, and other connected technologies all depend on network infrastructure—but their requirements aren't always considered together.",
          "PluggedIn Pros helps identify those requirements, clarify responsibilities, and coordinate network-related decisions with your technology providers and project partners, so you can focus on your business instead of sorting through the technical details.",
        ],
      }}
      scenarios={{
        heading: "Small oversights can become expensive problems",
        items: [
          {
            heading: "Missing connections after construction",
            icon: Cable,
            body: "A newly renovated space is finished before anyone confirms where POS terminals, kitchen printers, or wireless access points need network connections. Adding them afterward may mean exposed cabling, additional expense, or disruption to the finished space.",
          },
          {
            heading: "Technology requirements that don't line up",
            icon: Waypoints,
            body: "Your POS, security, internet, and other technology providers each have their own requirements, but nobody has reconciled how those systems will share the network or what infrastructure each will need.",
          },
          {
            heading: "Purchasing a solution that doesn't fit",
            icon: ClipboardCheck,
            body: "A business commits to an internet or Wi-Fi service before confirming that it supports the features, connectivity, or integrations the business actually needs.",
          },
        ],
        conclusion:
          "These are the kinds of issues that early network planning and coordination can help identify—while there is still time to make informed decisions.",
      }}
      service={{
        heading: "A clearer plan, with fewer loose ends",
        paragraphs: [
          "PluggedIn Pros works with business owners, project teams, and technology providers to bring network requirements into focus.",
          "Depending on your project, that may involve reviewing plans, gathering vendor requirements, identifying cabling and equipment needs, and clarifying who is responsible for resolving outstanding questions.",
          <Fragment key="planning-brief">
            A focused preliminary planning engagement produces a{" "}
            <strong className="font-semibold">
              Network Infrastructure Planning Brief
            </strong>{" "}
            documenting key requirements, preliminary recommendations,
            dependencies, responsibilities, unresolved decisions, and recommended
            next steps.
          </Fragment>,
          "The brief provides a practical basis for moving forward—not an installation-ready engineering design. Additional design or implementation work can be addressed separately.",
          "Planning is available as a standalone engagement. You are not required to purchase additional services from PluggedIn Pros.",
        ],
      }}
      finalCta={{
        heading: "Let's discuss your project",
        paragraphs: [
          "Whether you're early in planning or facing decisions about construction, connectivity, or technology purchases, tell us what you're working on.",
          "We'll help determine whether a focused planning engagement makes sense for your situation.",
        ],
        response: "Response within one business day.",
      }}
      cta={{
        label: "Discuss Your Project",
        href: "/contact?intent=general",
      }}
    />
  );
}
