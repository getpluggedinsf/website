import type { ReactNode } from "react";
import type { LucideIcon } from "lucide-react";
import Link from "next/link";
import Section from "@/components/layout/Section";

type ServiceFamilyPageProps = {
  hero: {
    family: string;
    serviceName: string;
    headline: string;
    paragraphs: readonly string[];
  };
  scenarios: {
    heading: string;
    items: readonly { heading: string; body: string; icon?: LucideIcon }[];
    conclusion: string;
  };
  service: {
    heading: string;
    paragraphs: readonly ReactNode[];
  };
  finalCta: {
    heading: string;
    paragraphs: readonly string[];
    response: string;
  };
  cta: {
    label: string;
    href: string;
  };
};

export function ServiceFamilyPage({
  hero,
  scenarios,
  service,
  finalCta,
  cta,
}: ServiceFamilyPageProps) {
  return (
    <main className="w-full">
      <Section tone="warm" padded="lg">
        <div className="max-w-4xl">
          <p className="text-sm font-semibold uppercase tracking-[0.14em] text-[var(--pip-orange)]">
            {hero.family}
          </p>
          <p className="mt-4 font-heading text-xl font-semibold leading-snug text-[var(--pip-ink)] sm:text-2xl">
            {hero.serviceName}
          </p>
          <h1 className="mt-6 font-heading text-4xl font-semibold leading-tight tracking-heading text-[var(--pip-ink)] md:text-5xl">
            {hero.headline}
          </h1>
          <div className="mt-6 max-w-3xl space-y-4 text-[18px] leading-[1.75] text-slate-700">
            {hero.paragraphs.map((paragraph) => (
              <p key={paragraph}>{paragraph}</p>
            ))}
          </div>
          <div className="mt-8">
            <Link
              href={cta.href}
              className="btn-tap btn-mobile-full inline-flex min-h-12 items-center justify-center rounded-md bg-[var(--pip-orange)] px-6 py-3.5 text-[16px] font-semibold text-white no-underline transition hover:brightness-105"
            >
              {cta.label}
            </Link>
          </div>
        </div>
      </Section>

      <Section tone="light" padded="lg">
        <h2 className="max-w-3xl font-heading text-3xl font-semibold leading-tight tracking-heading text-[var(--pip-ink)] md:text-4xl">
          {scenarios.heading}
        </h2>
        <div className="mt-10 grid grid-cols-1 gap-8 lg:grid-cols-3">
          {scenarios.items.map((scenario) => {
            const Icon = scenario.icon;

            return (
              <div key={scenario.heading} className="border-t border-[var(--pip-border)] pt-5">
                {Icon && (
                  <Icon
                    className="mb-4 h-6 w-6 text-[var(--pip-orange)]"
                    strokeWidth={1.8}
                    aria-hidden="true"
                  />
                )}
                <h3 className="text-[22px] font-semibold leading-snug text-[var(--pip-ink)]">
                  {scenario.heading}
                </h3>
                <p className="mt-3 max-w-md text-[17px] leading-[1.75] text-slate-700">
                  {scenario.body}
                </p>
              </div>
            );
          })}
        </div>
        <p className="mt-10 max-w-3xl text-[17px] leading-[1.75] text-slate-700">
          {scenarios.conclusion}
        </p>
      </Section>

      <Section tone="white" padded="lg">
        <div className="max-w-3xl">
          <h2 className="font-heading text-3xl font-semibold leading-tight tracking-heading text-[var(--pip-ink)] md:text-4xl">
            {service.heading}
          </h2>
          <div className="mt-8 space-y-4 text-[17px] leading-[1.75] text-slate-700">
            {service.paragraphs.map((paragraph, index) => (
              <p key={index}>{paragraph}</p>
            ))}
          </div>
        </div>
      </Section>

      <Section tone="navy" padded="xl">
        <div className="max-w-3xl">
          <h2 className="font-heading text-3xl font-semibold leading-tight tracking-heading text-white md:text-4xl">
            {finalCta.heading}
          </h2>
          <div className="mt-6 space-y-4 text-[18px] leading-[1.75] text-slate-200">
            {finalCta.paragraphs.map((paragraph) => (
              <p key={paragraph}>{paragraph}</p>
            ))}
          </div>
          <div className="mt-8">
            <Link
              href={cta.href}
              className="btn-tap btn-mobile-full inline-flex min-h-12 items-center justify-center rounded-md bg-[var(--pip-orange)] px-6 py-3.5 text-[16px] font-semibold text-white no-underline transition hover:brightness-105 focus:outline-none focus:ring-2 focus:ring-[var(--pip-orange)] focus:ring-offset-2 focus:ring-offset-[var(--pip-navy)]"
            >
              {cta.label}
            </Link>
          </div>
          <p className="mt-8 text-sm font-medium text-slate-300">
            {finalCta.response}
          </p>
        </div>
      </Section>
    </main>
  );
}
