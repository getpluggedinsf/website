import type { Metadata } from "next";
import { ClipboardCheck, Waypoints, Wifi } from "lucide-react";
import { ServiceFamilyPage } from "@/components/services/detail/ServiceFamilyPage";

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

export default function NetworkDesignImplementationPage() {
  return (
    <ServiceFamilyPage
      hero={{
        family: "DESIGN & IMPLEMENT",
        serviceName: "Network Design, Implementation & Commissioning",
        headline:
          "A network should work as a system, not a collection of devices.",
        paragraphs: [
          "Your business depends on connected systems working together—from POS terminals and office workstations to Wi-Fi, security, and internet services. Getting those systems connected is only part of the job. The underlying network needs to be designed and configured to support how your business operates.",
          "PluggedIn Pros designs, configures, and implements business network infrastructure, coordinating with technology providers and qualified installation contractors to bring the pieces together. We test and document the finished network so you can move forward with confidence.",
        ],
      }}
      scenarios={{
        heading: "There's more to a working network than getting connected",
        items: [
          {
            heading: "Connected doesn't always mean properly configured",
            icon: Waypoints,
            body: "Network equipment may be connected and functioning individually, but that doesn't mean the network is configured appropriately for the business. Traffic separation, device communication, and other network settings need to be considered together.",
          },
          {
            heading: "Wireless coverage that doesn't match the space",
            icon: Wifi,
            body: "Even capable wireless equipment can leave important work areas with unreliable connectivity. Access point placement, building conditions, and the requirements of connected devices all affect how well Wi-Fi serves the business.",
          },
          {
            heading: "An installation that nobody has properly verified",
            icon: ClipboardCheck,
            body: "Equipment is installed and the internet appears to work, but important connections haven't been tested, configurations aren't documented, and the business has little information to support future troubleshooting or changes.",
          },
        ],
        conclusion:
          "A well-designed and carefully implemented network addresses these considerations as part of the overall project—not as disconnected tasks.",
      }}
      service={{
        heading: "Built to work. Tested and documented.",
        paragraphs: [
          "PluggedIn Pros translates business and technology requirements into practical network designs, equipment recommendations, and configurations suited to the project.",
          "Depending on the engagement, we may design network topology, configure routing and network segmentation, integrate wired and wireless equipment, and coordinate network requirements with technology providers and qualified installation contractors.",
          "We take care to organize and label the network equipment and connections within our scope of work, taking existing conditions into account. A clean, understandable installation makes future maintenance, troubleshooting, and changes easier.",
          "Before handoff, we test the implemented network against agreed requirements and provide documentation appropriate to the engagement. The goal is infrastructure that not only works, but can be understood and maintained by the people responsible for it.",
          "Our involvement can cover a complete network design and implementation or a defined portion of a larger project. We can also work from an existing design after reviewing its suitability for the intended environment.",
        ],
      }}
      finalCta={{
        heading: "Let's discuss your network project",
        paragraphs: [
          "Whether you're building a network for a new location, upgrading existing infrastructure, or need help completing a defined portion of a project, tell us what you're planning.",
          "We'll help determine the appropriate network services and next steps for your project.",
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
