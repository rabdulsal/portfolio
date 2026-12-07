import type { Metadata } from "next";
import Link from "next/link";
import BlogShell from "@/components/custom/BlogShell";
import { WavesBackdrop, Panel } from "@/components/custom/surfaces";

export const metadata: Metadata = {
  title: "Web Design Pricing | Salaam Solutions",
  description:
    "Web design pricing from Salaam Solutions: one-page sites, standard practice sites, rebuilds, and custom builds, priced plainly.",
  robots: { index: false, follow: false },
};

const BUILDS = [
  {
    name: "One-page site",
    price: "From $1,200",
    line: "One page that says who you are, what you do, and how to book. Right for a new practice or a single service.",
  },
  {
    name: "Standard practice site",
    price: "From $2,700",
    line: "Five to seven pages. Services and prices up front. Booking wired in. This is the site most practices need.",
  },
  {
    name: "Rebuild or redesign",
    price: "From $2,400",
    line: "Your current site, rebuilt. Same address, same content that works, none of what slows it down or dates it.",
  },
  {
    name: "Custom build or integrations",
    price: "From $4,800",
    line: "Work beyond the standard site: deeper integrations, custom features, more moving parts. Scoped in writing first.",
  },
];

const ADD_ONS = [
  { name: "Extra page", price: "From $300" },
  { name: "Booking wired into an existing site", price: "From $450" },
  { name: "Intake or contact forms", price: "From $450" },
  { name: "Copy cleanup", price: "From $300" },
];

export default function WebDesignPricingPage() {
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
          Salaam Solutions · Pricing · Web design
        </p>
        <h1 className="mt-3 font-display text-4xl font-bold leading-tight md:text-5xl">
          Web
          <br />
          <span className="text-orange">design.</span>
        </h1>
        <p className="mt-5 max-w-3xl leading-relaxed text-muted-foreground">
          You get a site that is built, deployed, and kept secure and fast.
          You never touch the machinery. Prices are starting prices at the
          founding rate, fixed in writing before work begins.
        </p>

        <section className="mt-12">
          <Panel>
            <div className="divide-y divide-foreground/10">
              {BUILDS.map((item) => (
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
            <p className="mt-6 border-t border-foreground/10 pt-4 text-sm leading-relaxed text-muted-foreground">
              Every build is paid in thirds. The standard site is three
              payments of $900: to start, at draft approval, before launch.
            </p>
          </Panel>
        </section>

        <section className="mt-12">
          <h2 className="font-mono text-[11px] tracking-widest uppercase text-muted-foreground">
            Add-ons
          </h2>
          <Panel className="mt-5">
            <div className="divide-y divide-foreground/10">
              {ADD_ONS.map((item) => (
                <div
                  key={item.name}
                  className="flex items-baseline justify-between gap-8 py-4 first:pt-0 last:pb-0"
                >
                  <p className="leading-relaxed text-foreground/85">{item.name}</p>
                  <p className="shrink-0 font-display text-lg font-semibold text-orange">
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
              Not sure which one fits?
            </h2>
            <p className="mt-2 leading-relaxed text-foreground/85">
              Start with the free Web Presence Assessment. Then book the free
              discovery call. You leave with a plan and one clear first step.
            </p>
            <div className="mt-6 flex flex-wrap gap-3">
              <Link
                href="/book"
                className="inline-flex items-center gap-2 bg-orange text-background font-mono text-xs font-bold px-5 py-2.5 rounded-lg tracking-wide hover:bg-orange/90 transition-colors"
              >
                Book a free discovery call
              </Link>
              <Link
                href="/secret-pricing"
                className="inline-flex items-center gap-2 border border-foreground/20 text-foreground font-mono text-xs px-5 py-2.5 rounded-lg tracking-wide hover:border-foreground/40 transition-colors"
              >
                Back to all pricing
              </Link>
            </div>
          </Panel>
        </section>
      </main>
    </BlogShell>
  );
}
