"use client";

import { useEffect, useRef, useState } from "react";
import Link from "next/link";
import PlugIcon from "@/components/icons/PlugIcon";

const servicesLinks = [
  { href: "/services", label: "Services Overview" },
  { href: "/services/network-planning", label: "Plan & Coordinate" },
  {
    href: "/services/network-design-implementation",
    label: "Design & Implement",
  },
  {
    href: "/services/network-maintenance-support",
    label: "Maintain & Support",
  },
];

const navLinks = [
  { href: "/restaurants", label: "Restaurants" },
  { href: "/about", label: "About" },
  { href: "/contact?intent=general", label: "Contact" },
];

export default function Nav() {
  const [menuOpen, setMenuOpen] = useState(false);
  const [servicesOpen, setServicesOpen] = useState(false);
  const [desktopServicesOpen, setDesktopServicesOpen] = useState(false);
  const desktopServicesRef = useRef<HTMLDivElement>(null);
  const desktopServicesButtonRef = useRef<HTMLButtonElement>(null);

  useEffect(() => {
    if (!desktopServicesOpen) return;

    const dismissOutside = (event: PointerEvent) => {
      if (event.target instanceof Node && !desktopServicesRef.current?.contains(event.target)) {
        setDesktopServicesOpen(false);
      }
    };
    const dismissOnEscape = (event: KeyboardEvent) => {
      if (event.key !== "Escape") return;
      setDesktopServicesOpen(false);
      if (desktopServicesRef.current?.contains(document.activeElement)) {
        desktopServicesButtonRef.current?.focus();
      }
    };

    document.addEventListener("pointerdown", dismissOutside);
    document.addEventListener("keydown", dismissOnEscape);
    return () => {
      document.removeEventListener("pointerdown", dismissOutside);
      document.removeEventListener("keydown", dismissOnEscape);
    };
  }, [desktopServicesOpen]);

  const closeMenu = () => {
    setMenuOpen(false);
    setServicesOpen(false);
    setDesktopServicesOpen(false);
  };

  return (
    <header className="sticky top-0 z-50 w-full border-b border-[var(--pip-border)] bg-white/95 backdrop-blur">
      <div className="mx-auto max-w-[var(--pip-layout-max-width)] px-4 sm:px-6">
        <div className="flex min-h-16 items-center justify-between gap-4 py-3">
          <Link
            href="/"
            className="hidden shrink-0 items-center gap-2 no-underline lg:flex"
            onClick={closeMenu}
          >
            <PlugIcon className="h-[34px] w-[34px] shrink-0 text-[var(--pip-orange)]" />
            <span className="font-wordmark text-[30px] font-bold text-[var(--pip-wordmark)]">
              PluggedIn Pros
            </span>
          </Link>

          <Link
            href="/"
            className="flex shrink-0 items-center no-underline lg:hidden"
            onClick={closeMenu}
            aria-label="PluggedIn Pros home"
          >
            <PlugIcon className="h-8 w-8 shrink-0 text-[var(--pip-orange)]" />
          </Link>

          <div className="hidden items-center gap-8 lg:flex">
            <nav className="flex items-center gap-6 text-sm text-[var(--pip-ink)]">
              <div
                ref={desktopServicesRef}
                className="relative flex items-center gap-1"
                onPointerEnter={(event) => {
                  if (event.pointerType === "mouse") setDesktopServicesOpen(true);
                }}
                onPointerLeave={(event) => {
                  if (event.pointerType !== "mouse") return;

                  if (!desktopServicesRef.current?.contains(document.activeElement)) {
                    setDesktopServicesOpen(false);
                  }
                }}
                onBlur={(event) => {
                  if (!event.currentTarget.contains(event.relatedTarget)) {
                    setDesktopServicesOpen(false);
                  }
                }}
              >
                <Link
                  href="/services"
                  className="underline-offset-4 hover:underline"
                >
                  Services
                </Link>

                <button
                  ref={desktopServicesButtonRef}
                  type="button"
                  aria-label="Toggle Services submenu"
                  aria-expanded={desktopServicesOpen}
                  aria-controls="desktop-services"
                  onClick={() => setDesktopServicesOpen((open) => !open)}
                  className="inline-flex min-h-10 min-w-10 shrink-0 items-center justify-center rounded-md text-[var(--pip-ink)] hover:bg-[var(--pip-bg-light)]"
                >
                  <svg
                    aria-hidden="true"
                    className={`h-4 w-4 transition-transform ${desktopServicesOpen ? "rotate-180" : ""}`}
                    viewBox="0 0 24 24"
                    fill="none"
                    stroke="currentColor"
                    strokeWidth="2"
                    strokeLinecap="round"
                    strokeLinejoin="round"
                  >
                    <path d="m6 9 6 6 6-6" />
                  </svg>
                </button>

                <div id="desktop-services" hidden={!desktopServicesOpen} className="absolute left-0 top-full z-50 w-80 pt-3">
                  <div className="rounded-md border border-[var(--pip-border)] bg-white p-2">
                    {servicesLinks.map((link, index) => (
                      <Link
                        key={link.href}
                        href={link.href}
                        onClick={() => setDesktopServicesOpen(false)}
                        className={[
                          "block rounded-sm px-3 py-2 text-sm text-[var(--pip-ink)] no-underline hover:bg-[var(--pip-bg-light)]",
                          index === 1
                            ? "mt-2 border-t border-[var(--pip-border)] pt-3"
                            : "",
                        ].join(" ")}
                      >
                        {link.label}
                      </Link>
                    ))}
                  </div>
                </div>
              </div>

              {navLinks.map((link) => (
                <Link
                  key={link.href}
                  href={link.href}
                  className="underline-offset-4 hover:underline"
                >
                  {link.label}
                </Link>
              ))}
            </nav>

            <Link
              href="/contact?intent=general"
              className="inline-flex min-h-10 shrink-0 items-center justify-center whitespace-nowrap rounded-md bg-[var(--pip-orange)] px-4 py-2 text-sm font-medium text-white no-underline transition hover:opacity-90"
            >
              Discuss Your Project
            </Link>
          </div>

          <div className="flex items-center lg:hidden">
            <button
              type="button"
              aria-expanded={menuOpen}
              aria-controls="mobile-navigation"
              aria-label={menuOpen ? "Close menu" : "Open menu"}
              onClick={() => {
                if (menuOpen) closeMenu();
                else setMenuOpen(true);
              }}
              className="inline-flex min-h-10 min-w-10 items-center justify-center rounded-md border border-[var(--pip-border)] bg-white text-[var(--pip-ink)]"
            >
              <span className="sr-only">
                {menuOpen ? "Close menu" : "Open menu"}
              </span>
              <svg
                className="h-5 w-5"
                viewBox="0 0 24 24"
                fill="none"
                stroke="currentColor"
                strokeWidth="2"
                strokeLinecap="round"
                strokeLinejoin="round"
                aria-hidden="true"
              >
                {menuOpen ? (
                  <path d="M18 6 6 18M6 6l12 12" />
                ) : (
                  <>
                    <path d="M3 6h18" />
                    <path d="M3 12h18" />
                    <path d="M3 18h18" />
                  </>
                )}
              </svg>
            </button>
          </div>
        </div>
      </div>

      <div id="mobile-navigation" hidden={!menuOpen} className="border-t border-[var(--pip-border)] bg-white lg:hidden">
        <div className="mx-auto max-w-[var(--pip-layout-max-width)] px-4 py-4 sm:px-6">
          <nav className="flex flex-col gap-1">
            <div>
              <button
                type="button"
                onClick={() => setServicesOpen((open) => !open)}
                className="flex w-full items-center justify-between rounded-md px-2 py-3 text-left text-[15px] text-[var(--pip-ink)] hover:bg-[var(--pip-bg-light)]"
                aria-expanded={servicesOpen}
                aria-controls="mobile-services"
              >
                <span>Services</span>
                <span aria-hidden="true">{servicesOpen ? "−" : "+"}</span>
              </button>

              <div id="mobile-services" hidden={!servicesOpen} className="pb-2 pl-4">
                {servicesLinks.map((link, index) => (
                  <Link
                    key={link.href}
                    href={link.href}
                    onClick={closeMenu}
                    className={[
                      "block rounded-md px-2 py-2 text-sm text-slate-700 no-underline hover:bg-[var(--pip-bg-light)]",
                      index === 1
                        ? "mt-2 border-t border-[var(--pip-border)] pt-3"
                        : "",
                    ].join(" ")}
                  >
                    {link.label}
                  </Link>
                ))}
              </div>
            </div>

            {navLinks.map((link) => (
              <Link
                key={link.href}
                href={link.href}
                onClick={closeMenu}
                className="rounded-md px-2 py-3 text-[15px] text-[var(--pip-ink)] no-underline hover:bg-[var(--pip-bg-light)]"
              >
                {link.label}
              </Link>
            ))}

            <Link
              href="/contact?intent=general"
              onClick={closeMenu}
              className="mt-3 inline-flex min-h-11 items-center justify-center rounded-md bg-[var(--pip-orange)] px-4 py-3 text-sm font-medium text-white no-underline transition hover:opacity-90"
            >
              Discuss Your Project
            </Link>
          </nav>
        </div>
      </div>
    </header>
  );
}
