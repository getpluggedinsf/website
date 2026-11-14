import type { Metadata } from "next";
import { Network, Unplug, Waypoints } from "lucide-react";
import { ServiceFamilyPage } from "@/components/services/detail/ServiceFamilyPage";

export const metadata: Metadata = {
  title: "Network Maintenance & Support",
  description:
    "Network troubleshooting, maintenance, and targeted improvements for San Francisco restaurants and small businesses. Practical support for existing business networks.",
  alternates: {
    canonical: "https://getpluggedinsf.com/services/network-maintenance-support",
  },
  openGraph: {
    title: "Network Maintenance & Support",
    description:
      "Network troubleshooting, maintenance, and targeted improvements for San Francisco restaurants and small businesses. Practical support for existing business networks.",
    url: "https://getpluggedinsf.com/services/network-maintenance-support",
  },
};

export default function NetworkMaintenanceSupportPage() {
  return (
    <ServiceFamilyPage
      hero={{
        family: "MAINTAIN & SUPPORT",
        serviceName: "Network Maintenance & Support",
        headline:
          "When your business technology needs attention, get the right network expertise.",
        paragraphs: [
          "Slow internet, unreliable Wi-Fi, disconnected devices, and other technology problems can interrupt daily operations. The cause isn't always obvious—and what appears to be a problem with an individual device or service may actually involve the network connecting everything together.",
          "PluggedIn Pros provides focused troubleshooting, maintenance, and network improvements for businesses that need experienced technical help. Whether we implemented your network or you're working with an existing installation, we can help identify problems, make appropriate changes, and recommend practical next steps.",
        ],
      }}
      scenarios={{
        heading: "When everyday technology stops working as expected",
        items: [
          {
            heading: "When connected systems disrupt operations",
            icon: Unplug,
            body: "A kitchen printer stops receiving orders, a payment terminal loses connectivity, or security cameras repeatedly go offline. The symptoms may point to individual devices, but the underlying problem could involve network equipment, configuration, cabling, or internet connectivity.",
          },
          {
            heading: "When small changes create a complicated network",
            icon: Waypoints,
            body: "Over time, additional devices, small switches, and configuration changes accumulate to meet changing needs. Equipment goes unlabeled, settings go undocumented, and what began as an organized network becomes difficult to understand, troubleshoot, or maintain.",
          },
          {
            heading: "When new technology introduces new demands",
            icon: Network,
            body: "A business upgrades its POS system, adds security cameras, or introduces network-connected audio and video equipment. These changes can place new demands on the existing infrastructure, requiring configuration adjustments, equipment improvements, or a review of how the systems share the network.",
          },
        ],
        conclusion:
          "Whether the situation calls for troubleshooting, maintenance, or a targeted improvement, the goal is to address the underlying need without introducing unnecessary complexity or expense.",
      }}
      service={{
        heading: "Practical support for the network you already have",
        paragraphs: [
          "PluggedIn Pros provides troubleshooting, maintenance, and targeted network improvements based on the needs of your business.",
          "Depending on the engagement, that may include diagnosing connectivity problems, reviewing network configurations, updating supported equipment, making configuration changes, replacing or integrating network devices, and coordinating with internet or technology providers.",
          "We work to identify the underlying issue, explain what we find, and recommend a practical course of action. When changes are made, we test the affected network functions and document relevant findings and modifications.",
          "Support is available for qualifying existing networks, including networks installed by other providers. We begin by understanding the equipment, configuration, and access available so we can determine what work can be performed responsibly.",
          "Engagements are arranged for specific needs, from troubleshooting an immediate problem to carrying out planned maintenance or improvements.",
        ],
      }}
      finalCta={{
        heading: "Let's discuss what your network needs",
        paragraphs: [
          "Whether you're experiencing connectivity problems, introducing new technology, or looking to improve an existing network, tell us what's happening.",
          "We'll help determine an appropriate starting point and the next steps for your situation.",
        ],
        response: "Response within one business day.",
      }}
      cta={{
        label: "Discuss Your Network Needs",
        href: "/contact?intent=general",
      }}
    />
  );
}
