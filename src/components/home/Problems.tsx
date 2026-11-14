import {
  Cable,
  ClipboardCheck,
  Waypoints,
} from "lucide-react";
import Section from "@/components/layout/Section";
import SectionHeading from "@/components/layout/SectionHeading";
import Surface from "@/components/layout/Surface";

const problems = [
  {
    title: "Infrastructure Needs Discovered Too Late",
    body: "Network connections and equipment locations overlooked during construction can lead to additional work after a space is finished.",
    icon: Cable,
    flip: false,
  },
  {
    title: "Uncoordinated Technology Vendors",
    body: "POS, Wi-Fi, and other systems may have overlapping infrastructure needs that aren't addressed together.",
    icon: Waypoints,
    flip: false,
  },
  {
    title: "Services That Don't Fit",
    body: "Internet and managed-network services may have limitations that affect intended features or future flexibility.",
    icon: ClipboardCheck,
    flip: false,
  },
];

export default function Problems() {
  return (
    <Section tone="light" padded="lg">
      <SectionHeading
        align="center"
        title="Better Network Decisions Start Early"
        body="POS systems, business and guest Wi-Fi, security cameras, and other technologies often rely on the same network infrastructure. When their requirements aren't considered together, businesses can face unexpected installation work, equipment conflicts, or service limitations."
      />

      <div className="mt-10 grid grid-cols-1 gap-5 lg:grid-cols-3">
        {problems.map((problem) => {
          const Icon = problem.icon;

          return (
            <Surface
              key={problem.title}
              className="h-full bg-white transition duration-200 hover:-translate-y-0.5 hover:border-[var(--pip-ink)] hover:shadow-sm"
              padding="md"
              radius="md"
              border
              shadow={false}
            >
              <div className="mx-auto flex h-full w-full max-w-md flex-col items-center gap-4 text-center">
                <Icon
                  className={`h-7 w-7 text-[var(--pip-orange)]/90 ${problem.flip ? "scale-x-[-1]" : ""}`}
                  strokeWidth={1.8}
                  aria-hidden="true"
                />

                <h3 className="w-full text-[22px] font-semibold leading-snug text-[var(--pip-ink)] lg:flex lg:min-h-[2lh] lg:items-center lg:justify-center">
                  {problem.title}
                </h3>

                <p className="w-full text-[17px] leading-relaxed text-slate-700">
                  {problem.body}
                </p>
              </div>
            </Surface>
          );
        })}
      </div>

      <div className="mx-auto mt-10 max-w-3xl">
        <p className="text-center text-base font-medium leading-relaxed text-[var(--pip-ink)] md:text-lg">
          Identifying these requirements early can help reduce rework, clarify
          vendor responsibilities, and support better infrastructure decisions
          before construction and purchasing commitments are made.
        </p>
      </div>
    </Section>
  );
}
