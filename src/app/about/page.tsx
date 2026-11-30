import type { Metadata } from "next";
import Link from "next/link";
import Image from "next/image";
import { Compass, FileCheck, Handshake, Target } from "lucide-react";
import Section from "@/components/layout/Section";

export const metadata: Metadata = {
  title: "About",
  description:
    "Learn about PluggedIn Pros, a founder-led San Francisco network infrastructure business built on decades of enterprise systems experience and hands-on restaurant and small-business networking work.",
  alternates: { canonical: "/about" },
  openGraph: {
    title: "About",
    description:
      "Learn about PluggedIn Pros, a founder-led San Francisco network infrastructure business built on decades of enterprise systems experience and hands-on restaurant and small-business networking work.",
    url: "/about",
  },
};

const principles = [
  {
    title: "Business Requirements First",
    body: "We begin by understanding how your business operates, which technology systems it depends on, and what your network needs to support. Those requirements guide our recommendations—not the other way around.",
    icon: Target,
  },
  {
    title: "Coordination Across Technologies",
    body: "POS providers, internet service providers, cabling installers, security vendors, and other specialists each bring their own requirements. We help identify shared dependencies and clarify network-related responsibilities so their work can fit together.",
    icon: Handshake,
  },
  {
    title: "Practical, Independent Recommendations",
    body: "We consider your existing infrastructure, operational needs, project scope, and budget when evaluating network solutions. Our objective is to recommend what makes sense for your business, rather than introduce unnecessary equipment, services, or complexity.",
    icon: Compass,
  },
  {
    title: "Infrastructure You Can Maintain",
    body: "We emphasize thoughtful implementation, testing, and documentation so that your network can be understood, maintained, and adapted as your business evolves. Where specialized installation work is required, we coordinate with qualified contractors.",
    icon: FileCheck,
  },
] as const;

export default function AboutPage() {
  return (
    <main className="w-full">
      <Section tone="warm" padded="md">
        <nav aria-label="Breadcrumb" className="mb-10 text-sm text-slate-500">
          <ol className="flex flex-wrap items-center gap-2">
            <li className="flex items-center gap-2">
              <Link href="/" className="no-underline transition hover:text-[var(--pip-ink)] hover:underline">
                Home
              </Link>
              <span aria-hidden="true" className="text-slate-400">/</span>
            </li>
            <li><span aria-current="page" className="text-slate-600">About</span></li>
          </ol>
        </nav>
        <div className="grid gap-10 lg:grid-cols-2 lg:items-center">
          <div className="max-w-[42rem]">
            <p className="text-sm font-semibold uppercase tracking-[0.14em] text-[color:var(--pip-orange-text,#c44320)]">
              ABOUT PLUGGEDIN PROS
            </p>
            <h1 className="mt-4 font-heading tracking-heading text-[2rem] font-semibold leading-[1.05] text-[var(--pip-ink)] sm:text-[2.25rem] lg:text-[2.55rem]">
              Focused Network Expertise, Grounded in Real-World Experience
            </h1>
            <div className="mt-6 max-w-xl space-y-4 text-[18px] leading-[1.75] text-slate-700">
              <p>
                PluggedIn Pros is an independent San Francisco business specializing
                in network infrastructure for restaurants and small businesses. We
                help businesses make informed network decisions, coordinate
                technology requirements, and build reliable infrastructure that
                supports their daily operations.
              </p>
              <p>
                Founded by Mark Steiner, PluggedIn Pros brings together decades of
                enterprise infrastructure experience and hands-on work with
                networking and technology systems in operating businesses.
              </p>
              <p>
                Our focus is on practical solutions that reflect each
                business&apos;s needs, from early planning and implementation
                through ongoing maintenance and support.
              </p>
            </div>
            <div className="mt-8 flex flex-col gap-4 sm:flex-row sm:items-center sm:gap-5">
              <Link href="/contact?intent=general" className="btn-tap btn-mobile-full inline-flex min-h-12 items-center justify-center whitespace-nowrap rounded-md bg-[var(--pip-orange)] px-6 py-3.5 text-[16px] font-medium text-white no-underline transition hover:opacity-90">
                Discuss Your Project
              </Link>
            </div>
          </div>
          <div className="group/image relative aspect-[5/4] w-full overflow-hidden rounded-xl shadow-sm">
            <Image
              src="/images/about/hero/san-francisco-neighborhood-businesses-v1.webp"
              alt="Neighborhood cafés and independent shops along a tree-lined, San Francisco-inspired streetscape."
              fill
              sizes="(min-width: 1024px) 50vw, 100vw"
              priority
              className="object-contain transition-transform duration-700 ease-out motion-safe:group-hover/image:scale-[1.02] motion-reduce:transition-none"
            />
          </div>
        </div>
      </Section>

      <Section tone="white" padded="lg">
        <h2 className="mx-auto max-w-3xl text-center font-heading tracking-heading text-3xl font-semibold text-[var(--pip-ink)] md:text-4xl">
          Experience Across Enterprise and Small-Business Environments
        </h2>
        <div className="mx-auto mt-10 grid max-w-6xl items-start gap-8 lg:grid-cols-[20rem_minmax(0,1fr)] lg:gap-12">
          <figure className="mx-auto w-full max-w-xs lg:mx-0">
            <Image
              src="/images/about/founder/mark-steiner-headshot-v1.webp"
              alt="Mark Steiner, founder of PluggedIn Pros."
              width={800}
              height={800}
              sizes="(min-width: 352px) 320px, calc(100vw - 32px)"
              className="h-auto w-full rounded-xl"
            />
            <figcaption className="mt-4 text-left text-[17px] leading-[1.75] text-slate-700">
              <p className="text-[var(--pip-ink)]"><strong className="font-semibold">Mark Steiner</strong></p>
              <p className="mt-1">Founder, PluggedIn Pros</p>
            </figcaption>
          </figure>
          <div className="min-w-0 max-w-3xl space-y-4 text-[17px] leading-[1.75] text-slate-700">
            <p>
              Mark began his technology career supporting UNIX systems and networked
              infrastructure in enterprise environments. Over more than two decades,
              his work included production systems, networking services, monitoring,
              infrastructure upgrades, and other systems where reliability and
              operational continuity were essential.
            </p>
            <p>
              Beginning in 2015, his work increasingly focused on small-business and
              restaurant technology. As an independent consultant and later as a
              network and systems technician, he designed, installed, configured,
              and troubleshot networks supporting POS systems, wireless devices,
              surveillance, audiovisual systems, and other connected technologies.
            </p>
            <p>
              Working in operating restaurants and small businesses provided
              firsthand experience with the challenges that arise when technology
              systems are selected and installed independently, without sufficient
              consideration of their shared network requirements.
            </p>
            <p>
              PluggedIn Pros was founded to help businesses address these
              challenges, bringing network expertise into the decision-making
              process earlier and providing practical support throughout the life of
              their infrastructure.
            </p>
          </div>
        </div>
      </Section>

      <Section tone="light" padded="lg">
        <div className="mx-auto max-w-3xl text-center">
          <h2 className="font-heading tracking-heading text-3xl font-semibold text-[var(--pip-ink)] md:text-4xl">
            How We Approach Your Network
          </h2>
          <p className="mt-5 text-base leading-relaxed text-slate-700 md:text-lg">
            Every business has different technology requirements, physical
            constraints, and operational priorities. Our approach is built around
            understanding those differences and making network decisions that serve
            the business.
          </p>
        </div>
        <ul className="mx-auto mt-10 grid max-w-6xl gap-8 md:grid-cols-2 lg:gap-12">
          {principles.map((principle) => {
            const Icon = principle.icon;
            return (
              <li key={principle.title}>
                <div className="flex items-start gap-3">
                  <Icon className="mt-1 h-6 w-6 shrink-0 text-[var(--pip-orange)]" strokeWidth={1.8} aria-hidden="true" />
                  <h3 className="text-[22px] font-semibold leading-snug text-[var(--pip-ink)]">
                    {principle.title}
                  </h3>
                </div>
                <p className="mt-3 text-[17px] leading-[1.75] text-slate-700">
                  {principle.body}
                </p>
              </li>
            );
          })}
        </ul>
      </Section>

      <Section tone="navy" padded="xl">
        <div className="mx-auto max-w-3xl text-center">
          <h2 className="font-heading tracking-heading text-3xl font-bold text-white md:text-4xl">
            Let&apos;s Discuss Your Network Needs
          </h2>
          <p className="mt-5 text-[17px] leading-[1.8] text-slate-200">
            Whether you&apos;re planning a new location, improving existing
            infrastructure, or addressing a network problem, we can help you
            determine an appropriate next step.
          </p>
          <p className="mt-4 text-[17px] leading-[1.8] text-slate-200">
            <strong className="font-semibold">
              You don&apos;t need to have all the technical details figured out
              before reaching out.
            </strong>{" "}
            Tell us about your business and what you&apos;re working on, and
            we&apos;ll explore practical next steps together.
          </p>
          <div className="mt-8 flex justify-center">
            <Link href="/contact?intent=general" className="btn-tap btn-mobile-full inline-flex min-h-12 items-center justify-center whitespace-nowrap rounded-md bg-[var(--pip-orange)] px-6 py-3.5 text-[16px] font-medium text-white no-underline transition hover:opacity-90 tracking-[0.02em]">
              Discuss Your Project
            </Link>
          </div>
          <p className="mt-4 text-sm font-medium text-slate-300">Response within one business day.</p>
        </div>
      </Section>
    </main>
  );
}
