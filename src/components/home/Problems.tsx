import {
  CircleAlert,
  Construction,
  Waypoints,
} from "lucide-react";
import Section from "@/components/layout/Section";
import SectionHeading from "@/components/layout/SectionHeading";
import Surface from "@/components/layout/Surface";

const problems = [
  {
    title: "Overlooked Requirements, Costly Changes",
    body: "Network connections, equipment locations, or other infrastructure needs missed during planning can mean opening up finished walls, adding unexpected installation work, or delaying your opening.",
    icon: Construction,
  },
  {
    title: "When Vendors Aren't on the Same Page",
    body: "Your POS, internet, Wi-Fi, and security providers may each have different requirements and assumptions about who's responsible for what. Without coordination, gaps can surface late, creating delays, extra costs, and last-minute decisions.",
    icon: Waypoints,
  },
  {
    title: "Locked Into the Wrong Service",
    body: "An internet or managed-network service may seem like the right choice until you discover it doesn't support an important business requirement. By then, you may be committed to an expensive contract, face costly upgrades, or have limited flexibility to make changes.",
    icon: CircleAlert,
  },
];

export default function Problems() {
  return (
    <Section tone="light" padded="lg">
      <Surface tone="white" padding="sm" radius="md" border shadow={false} className="sm:p-6 lg:p-8">
        <SectionHeading
          align="center"
          title="When Network Planning Falls Short"
          body="POS systems, business and guest Wi-Fi, security cameras, and other technologies often rely on the same network infrastructure. When their requirements aren't considered together, businesses can face unexpected installation work, equipment conflicts, or service limitations."
        />

        <div className="mt-10 grid grid-cols-1 divide-y divide-[var(--pip-border)] lg:grid-cols-3 lg:divide-x lg:divide-y-0">
          {problems.map((problem) => {
            const Icon = problem.icon;

            return (
              <div
                key={problem.title}
                className="min-w-0 py-6 text-left first:pt-0 last:pb-0 lg:px-6 lg:py-0 lg:first:pl-0 lg:last:pr-0"
              >
                <div className="flex items-start gap-3">
                  <Icon
                    className="mt-1 h-7 w-7 shrink-0 text-[var(--pip-orange)]/90"
                    strokeWidth={1.8}
                    aria-hidden="true"
                  />
                  <h3 className="min-w-0 text-[22px] font-semibold leading-snug text-[var(--pip-ink)] lg:min-h-[2lh]">
                    {problem.title}
                  </h3>
                </div>
                <p className="mt-4 text-[17px] leading-relaxed text-slate-700">
                  {problem.body}
                </p>
              </div>
            );
          })}
        </div>

        <div className="mx-auto mt-10 max-w-3xl">
          <p className="text-center text-base font-medium leading-relaxed text-[var(--pip-ink)] md:text-lg">
            Identifying network requirements early can help prevent costly rework,
            clarify vendor responsibilities, and avoid unsuitable equipment or service
            commitments—before decisions become difficult or expensive to change.
          </p>
        </div>
      </Surface>
    </Section>
  );
}
