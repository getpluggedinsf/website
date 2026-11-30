import Image from "next/image";
import Link from "next/link";
import Section from "@/components/layout/Section";

export default function Hero() {
  return (
    <Section
      tone="warm"
      containerClassName="grid items-center gap-12 max-sm:pt-8 lg:grid-cols-2"
    >
      <div className="max-w-[36rem]">
        <h1 className="mb-3 font-[family-name:var(--font-inter)] text-sm font-semibold leading-[1.4] tracking-normal text-balance text-[color:var(--pip-orange-text,#c44320)] lg:text-base">
          Network Planning & Implementation for San&nbsp;Francisco Businesses
        </h1>
        <h2 className="font-heading tracking-heading text-[2rem] font-semibold leading-[1.05] text-[var(--pip-ink)] sm:text-[2.25rem] lg:text-[2.55rem]">
          Better Network Decisions Start&nbsp;Early
        </h2>

        <div className="mt-6 max-w-xl space-y-4 text-[18px] leading-[1.75] text-slate-700">
          <p>
            Opening a restaurant, renovating a space, or expanding your operations?
            We bring network planning into the project early, helping you make
            informed decisions and <strong className="font-semibold">avoid costly changes</strong> later.
          </p>

          <p>
            From coordinating technology providers to designing and implementing
            your network, PluggedIn Pros helps manage the network-related technical
            details so you can <strong className="font-semibold">stay focused on your business.</strong>
          </p>
        </div>

        <div className="mt-8 flex flex-col gap-4 sm:flex-row sm:items-center sm:gap-5">
          <Link
            href="/contact?intent=general"
            className="btn-tap btn-mobile-full inline-flex min-h-12 items-center justify-center whitespace-nowrap rounded-md bg-[var(--pip-orange)] px-6 py-3.5 text-[16px] font-medium text-white no-underline transition hover:opacity-90"
          >
            Discuss Your Project
          </Link>
        </div>
      </div>

      <div className="relative hidden h-[460px] overflow-hidden rounded-xl border border-[var(--pip-border)] bg-white shadow-sm md:h-[560px] lg:block">
        <Image
          src="/images/home/hero/restaurant-network-planning-consultation-v1.webp"
          alt="Two people reviewing floor plans in a café undergoing renovation."
          fill
          className="object-cover transition-transform duration-700 ease-out motion-safe:hover:scale-[1.02] motion-reduce:transition-none"
          priority
          sizes="(max-width: 768px) 100vw, 50vw"
        />
      </div>
    </Section>
  );
}
