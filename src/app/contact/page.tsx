import { Suspense } from "react";
import ContactClient from "./ContactClient";

export const metadata = {
  title: "Contact",
  description:
    "Contact PluggedIn Pros to discuss network infrastructure planning, implementation, troubleshooting, or improvements for your San Francisco restaurant or small business.",
  alternates: { canonical: "/contact" },
  openGraph: {
    title: "Contact",
    description:
      "Contact PluggedIn Pros to discuss network infrastructure planning, implementation, troubleshooting, or improvements for your San Francisco restaurant or small business.",
    url: "/contact",
  },
};

export default function ContactPage() {
  return (
    <Suspense fallback={<div className="mx-auto max-w-3xl px-6 py-12">Loading…</div>}>
      <ContactClient />
    </Suspense>
  );
}
