// src/components/Footer.tsx
// NOTE: Rendered globally via src/app/layout.tsx. Do not mount inside pages.

import Link from "next/link";
import PlugIcon from "@/components/icons/PlugIcon";

const navigationGroups = [
  {
    title: "Services",
    links: [
      { href: "/services", label: "Services Overview" },
      { href: "/services/network-planning", label: "Plan & Coordinate" },
      { href: "/services/network-design-implementation", label: "Design & Implement" },
      { href: "/services/network-maintenance-support", label: "Maintain & Support" },
    ],
  },
  {
    title: "Company",
    links: [
      { href: "/restaurants", label: "Restaurants" },
      { href: "/about", label: "About" },
      { href: "/contact?intent=general", label: "Contact" },
    ],
  },
];

export default function Footer() {
  return (
    <footer className="border-t border-[var(--pip-border)] bg-[var(--pip-bg-warm)]">
      <div className="mx-auto max-w-[var(--pip-layout-max-width)] px-4 py-12 sm:px-6">

        <div className="grid items-start gap-x-8 gap-y-8 lg:grid-cols-2 lg:gap-x-12">
          <div className="max-w-md">
            <Link href="/" className="inline-flex items-center gap-2 no-underline">
              <PlugIcon className="h-6 w-6 shrink-0 text-[var(--pip-orange)]" />
              <span className="font-wordmark text-[26px] font-bold text-[var(--pip-wordmark)]">
                PluggedIn Pros
              </span>
            </Link>

            <p className="mt-1 text-[17px] leading-[1.75] text-slate-700">
              Network planning, implementation, and support for San&nbsp;Francisco
              restaurants and small businesses.
            </p>
          </div>

          <div className="grid items-start gap-x-8 gap-y-8 min-[360px]:grid-cols-2 lg:grid-cols-[max-content_max-content] lg:justify-center lg:gap-x-16">
            {navigationGroups.map((group) => (
              <nav key={group.title} aria-label={`Footer ${group.title}`} className="min-w-0 text-[var(--pip-ink)]">
                <h2 className="font-[family-name:var(--font-inter)] text-[17px] font-semibold tracking-normal">{group.title}</h2>
                <ul className="mt-3 text-[17px]">
                  {group.links.map((link) => (
                    <li key={link.href}>
                      <Link href={link.href} className="inline-flex min-h-11 items-center py-2 underline-offset-4 hover:underline">
                        {link.label}
                      </Link>
                    </li>
                  ))}
                </ul>
              </nav>
            ))}
          </div>
        </div>

        <div className="mt-8 flex flex-col gap-4 border-t border-[var(--pip-border)] pt-6 text-sm text-slate-600 lg:flex-row lg:items-center lg:justify-between">
          <nav aria-label="Footer legal" className="flex flex-wrap gap-x-6 gap-y-2">
            <Link href="/legal/privacy-policy" className="inline-flex min-h-11 items-center underline-offset-4 hover:underline">
              Privacy Policy
            </Link>
            <Link href="/legal/client-service-terms" className="inline-flex min-h-11 items-center underline-offset-4 hover:underline">
              Client Service Terms
            </Link>
          </nav>
          <p className="lg:order-first">© 2026 PluggedIn Pros · San Francisco, CA</p>
        </div>
      </div>
    </footer>
  );
}
