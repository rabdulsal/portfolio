import type { Metadata } from "next";
import Link from "next/link";
import BlogShell from "@/components/custom/BlogShell";
import { WavesBackdrop, Panel } from "@/components/custom/surfaces";

export const metadata: Metadata = {
  title: "Search Optimization Pricing | Salaam Solutions",
  description:
    "Search optimization pricing from Salaam Solutions: Web Presence Assessments, Google Business Profile setup, and an SEO + AEO setup sprint.",
  robots: { index: false, follow: false },
};

const PRICES = [
  {
    name: "Quick Web Presence Assessment",
    price: "Free",
    line: "You give a business name. You get the headline finding: how you show up on Google and in AI answers.",
  },
  {
    name: "Comprehensive Web Presence Assessment",
    price: "$495",
    line: "The full report: SEO, AI search, and the gaps costing you calls. Often included before a discovery call, and credited toward a project that starts within 30 days.",
  },
  {
    name: "Google Business Profile setup or fix",
    price: "From $495",
    line: "Your profile built or repaired: categories, services, photos, and the details Google ranks on. Without a proper profile, you do not show up in local search.",
  },
  {
    name: "SEO + AEO setup sprint",
    price: "From $1,500",
    line: "Four weeks of setup: profile, citations, site structure, and the fixes that get you named in AI answers.",
  },
  {
    name: "Review system setup",
    price: "From $450",
    line: "A request flow that asks every patient or client for a review, right after the visit or the job, while it is fresh.",
  },
];

export default function SearchOptimizationPricingPage() {
  return (
    <BlogShell>
      <WavesBackdrop />
      <main className="relative z-10 mx-auto max-w-6xl px-6 pt-12 pb-20">
        <Link
          href="/secret-pricing"
          className="font-mono text-xs font-bold tracking-wide text-muted-foreground underline underline-offset-4 hover:text-orange transition-colors"
        >
          ← All pricing
        </Link>
        <p className="mt-8 font-mono text-[11px] tracking-widest uppercase text-orange">
          Salaam Solutions · Pricing · Search optimization
        </p>
        <h1 className="mt-3 font-display text-4xl font-bold leading-tight md:text-5xl">
          Search
          <br />
          <span className="text-orange">optimization.</span>
        </h1>
        <p className="mt-5 max-w-3xl leading-relaxed text-muted-foreground">
          Customers search two ways now. They Google you, and they ask AI who
          to hire. This work covers both: SEO for the search results, AEO for
          the AI answers. Most agencies sell them separately, at agency
          prices. Here they come together.
        </p>

        <section className="mt-12">
          <Panel>
            <div className="divide-y divide-foreground/10">
              {PRICES.map((item) => (
                <div
                  key={item.name}
                  className="flex flex-col gap-2 py-5 first:pt-0 last:pb-0 sm:flex-row sm:items-baseline sm:justify-between sm:gap-8"
                >
                  <div className="max-w-2xl">
                    <h2 className="font-display text-xl font-semibold">
                      {item.name}
                    </h2>
                    <p className="mt-1 text-sm leading-relaxed text-muted-foreground">
                      {item.line}
                    </p>
                  </div>
                  <p className="shrink-0 font-display text-xl font-semibold text-orange">
                    {item.price}
                  </p>
                </div>
              ))}
            </div>
          </Panel>
        </section>

        <section className="mt-12">
          <Panel>
            <h2 className="font-display text-2xl font-semibold">
              Keeping it right is monthly
            </h2>
            <p className="mt-2 leading-relaxed text-foreground/85">
              Search results and AI answers change. Ongoing optimization lives
              in the monthly tiers: Care keeps your profile accurate, and
              Partner does the monthly SEO and AI search work on top.
            </p>
            <div className="mt-6 flex flex-wrap gap-3">
              <Link
                href="/secret-pricing#monthly"
                className="inline-flex items-center gap-2 bg-orange text-background font-mono text-xs font-bold px-5 py-2.5 rounded-lg tracking-wide hover:bg-orange/90 transition-colors"
              >
                See the monthly tiers
              </Link>
              <Link
                href="/book"
                className="inline-flex items-center gap-2 border border-foreground/20 text-foreground font-mono text-xs px-5 py-2.5 rounded-lg tracking-wide hover:border-foreground/40 transition-colors"
              >
                Book a free discovery call
              </Link>
            </div>
          </Panel>
        </section>
      </main>
    </BlogShell>
  );
}
