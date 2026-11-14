import Image from "next/image";
import Link from "next/link";
import Section from "@/components/layout/Section";
import Surface from "@/components/layout/Surface";

export default function FinalCta() {
  return (
    <Section tone="navy" padded="xl">
      <div className="grid items-center gap-10 lg:grid-cols-[1fr_1fr] lg:gap-12">

        {/* LEFT: TEXT */}
        <div className="max-w-[42rem]">
          <h2 className="font-heading tracking-heading text-3xl font-bold text-white md:text-4xl">
            Let&apos;s Discuss Your Network Project
          </h2>

          <p className="mt-5 text-[17px] leading-[1.8] text-slate-200">
            Opening a new location, renovating an existing space, or planning
            network improvements? PluggedIn Pros can help you identify
            infrastructure requirements, coordinate with technology providers,
            and determine practical next steps.
          </p>

          <p className="mt-4 text-[17px] leading-[1.8] text-slate-200">
            Whether you&apos;re early in planning or need help with an existing
            network, tell us what you&apos;re working on.
          </p>

          <div className="mt-8 flex flex-col items-start gap-4 sm:flex-row sm:items-center">
            <Link
              href="/contact?intent=general"
              className="btn-tap btn-mobile-full inline-flex min-h-12 items-center justify-center whitespace-nowrap rounded-md bg-[var(--pip-orange)] px-6 py-3.5 text-[16px] font-medium text-white no-underline transition hover:opacity-90 tracking-[0.02em]"
            >
              Discuss Your Project
            </Link>
          </div>

          <p className="mt-8 text-sm font-medium text-slate-300">
            Response within one business day.
          </p>
        </div>

        {/* RIGHT: IMAGE */}
        <Surface
          tone="light"
          padding="sm"
          radius="lg"
          border={false}
          shadow={false}
          className="group overflow-hidden bg-white/10"
        >
          <div className="relative aspect-[4/3] w-full">
            <Image
              src="/images/home/network-assessment/wifi-analysis-tablet-cafe-v1.webp"
              alt="Technician analyzing Wi-Fi performance on a tablet in a café environment"
              fill
              className="object-cover transition-transform duration-700 ease-out group-hover:scale-[1.02]"
            />
          </div>
        </Surface>

      </div>
    </Section>
  );
}
