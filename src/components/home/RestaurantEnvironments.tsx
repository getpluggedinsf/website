import Image from "next/image";
import Link from "next/link";
import Section from "@/components/layout/Section";

export default function RestaurantEnvironments() {
  return (
    <Section tone="light" padded="lg">
      <div className="grid items-center gap-10 lg:grid-cols-[1fr_1fr] lg:gap-12">
        <div className="max-w-2xl lg:order-last">
          <h2 className="font-heading tracking-heading text-3xl font-bold text-[var(--pip-ink)] md:text-4xl">
            Reliable Restaurant Networks Start Before Opening Day
          </h2>

          <div className="mt-6 space-y-4 text-[17px] leading-[1.8] text-slate-700">
            <p>
              Opening or renovating a restaurant involves countless decisions,
              competing priorities, and tight deadlines. From taking orders and
              processing payments to managing the kitchen and creating the right
              dining atmosphere, many of the technologies that support your
              restaurant&apos;s operations rely on a common network infrastructure.
            </p>

            <p>
              Whether you&apos;re taking over an existing restaurant space or starting
              with a complete buildout, understanding{" "}
              <strong className="font-semibold">
                what infrastructure is already available, what can be reused, and
                what needs to be added or upgraded
              </strong>{" "}
              can help you avoid unnecessary expenses and surprises as opening day
              approaches.
            </p>

            <p>
              PluggedIn Pros works alongside restaurant owners, project teams, and
              technology providers to help ensure your network infrastructure is
              ready to support your operations from opening day onward.
            </p>
          </div>

          <div className="mt-8">
            <Link href="/restaurants">
              <span className="group/link inline-flex items-center gap-2 text-[16px] font-semibold text-[var(--pip-ink)] no-underline">
                <span
                  aria-hidden="true"
                  className="text-[var(--pip-orange)] text-[17px] transition-transform duration-200 group-hover/link:translate-x-0.5"
                >
                  →
                </span>
                <span className="underline-offset-4 group-hover/link:underline">
                  Explore Network Services for Restaurants
                </span>
              </span>
            </Link>
          </div>
        </div>

        <div className="group overflow-hidden rounded-xl shadow-sm lg:order-first">
          <div className="relative aspect-[5/4] w-full">
            <Image
              src="/images/home/designed-for-restaurants/restaurant-team-preparing-for-opening-v1.webp"
              alt="Restaurant staff setting up the dining area and point-of-sale system before opening."
              fill
              className="object-cover transition-transform duration-700 ease-out motion-safe:group-hover:scale-[1.02] motion-reduce:transition-none"
            />
          </div>
        </div>
      </div>
    </Section>
  );
}
