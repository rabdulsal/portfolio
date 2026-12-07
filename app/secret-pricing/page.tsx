import type { Metadata } from "next";
import Link from "next/link";
import BlogShell from "@/components/custom/BlogShell";
import { WavesBackdrop, Panel, Card } from "@/components/custom/surfaces";

export const metadata: Metadata = {
  title: "Pricing | Salaam Solutions",
  description:
    "What Salaam Solutions work costs: web design, AI consulting, and search optimization for local practices, priced plainly.",
  robots: { index: false, follow: false },
};

const SERVICES = [
  {
    name: "Web design",
    line: "A website customers can find, with services and prices up front and booking wired in.",
    price: "Standard practice site from $2,700",
    href: "/secret-pricing/web-design",
  },
  {
    name: "AI consulting",
    line: "AI wired into the work you already do: scheduling, payments, follow-ups, the inbox.",
    price: "Single workflow build from $1,500",
    href: "/secret-pricing/ai-consulting",
  },
  {
    name: "Search optimization",
    line: "Get found on Google, and get named when customers ask AI. SEO and AI search, together.",
    price: "SEO + AEO setup sprint from $1,500",
    href: "/secret-pricing/search-optimization",
  },
];

const CARE_POINTS = [
  "Hosting and deployment oversight, updates, security, backups, uptime monitoring",
  "One hour of small edits a month",
  "A Google Business Profile accuracy check every month",
  "A plain-English monthly snapshot: what was done, what is next",
];

const PARTNER_POINTS = [
  "Everything in Care",
  "Monthly local SEO and AI search work: profile posts, review replies, AI-answer checks and fixes, citations kept clean",
  "One improvement a month: a page, a workflow tweak, or a booking-path fix",
  "Your analytics read for you: sessions, sources, bookings",
  "A quarterly steering call",
];

export default function SecretPricingPage() {
  return (
    <BlogShell>
      <WavesBackdrop />
      <main className="relative z-10 mx-auto max-w-6xl px-6 pt-12 pb-20">
        <p className="font-mono text-[11px] tracking-widest uppercase text-orange">
          Salaam Solutions · Pricing
        </p>
        <h1 className="mt-3 font-display text-4xl font-bold leading-tight md:text-5xl">
          What it
          <br />
          <span className="text-orange">costs.</span>
        </h1>
        <p className="mt-5 max-w-3xl leading-relaxed text-muted-foreground">
          This page is not linked from the site. It exists so a practice owner
          can see real numbers before we talk. Every price is a starting
          price. Your exact price is fixed in writing before any work begins.
        </p>
        <p className="mt-4 max-w-3xl leading-relaxed text-muted-foreground">
          The rates below are a founding rate for my first local clients.
          They sit below what agencies and most studios charge for the same
          work. They are a launch rate, not a permanent markdown, and they
          will rise as the client list fills.
        </p>

        <section className="mt-12">
          <h2 className="font-mono text-[11px] tracking-widest uppercase text-muted-foreground">
            The three services
          </h2>
          <div className="mt-5 grid gap-4 md:grid-cols-3">
            {SERVICES.map((s) => (
              <Card key={s.name} className="flex flex-col">
                <h3 className="font-display text-xl font-semibold">{s.name}</h3>
                <p className="mt-2 flex-1 text-sm leading-relaxed text-muted-foreground">
                  {s.line}
                </p>
                <p className="mt-4 font-display text-lg font-semibold text-orange">
                  {s.price}
                </p>
                <Link
                  href={s.href}
                  className="mt-4 font-mono text-xs font-bold tracking-wide text-foreground underline underline-offset-4 hover:text-orange transition-colors"
                >
                  See the breakdown →
                </Link>
              </Card>
            ))}
          </div>
        </section>

        <section className="mt-12">
          <Panel>
            <h2 className="font-display text-2xl font-semibold">
              Start with the assessment
            </h2>
            <p className="mt-2 leading-relaxed text-foreground/85">
              The quick Web Presence Assessment is free. You give a business
              name. You get the headline finding: how the business shows up on
              Google and in AI answers.
            </p>
            <p className="mt-3 leading-relaxed text-foreground/85">
              The comprehensive assessment is the full report: SEO, AI search,
              and the gaps between you and the next call. It is a{" "}
              <span className="font-semibold text-foreground">$495</span> line
              item. It is often included before a discovery call, and it is
              credited in full toward any project that starts within 30 days.
            </p>
            <div className="mt-6 flex flex-wrap gap-3">
              <Link
                href="/aeo"
                className="inline-flex items-center gap-2 bg-orange text-background font-mono text-xs font-bold px-5 py-2.5 rounded-lg tracking-wide hover:bg-orange/90 transition-colors"
              >
                Run the free check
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

        <section id="monthly" className="mt-12">
          <h2 className="font-display text-4xl font-bold leading-tight md:text-5xl">
            Month to
            <br />
            <span className="text-orange">month.</span>
          </h2>
          <p className="mt-4 max-w-3xl leading-relaxed text-muted-foreground">
            A site is not finished when it launches. It needs care, and it
            needs to keep being found. Two monthly tiers cover both.
          </p>
          <div className="mt-8 grid gap-4 md:grid-cols-2">
            <Card>
              <p className="font-mono text-[11px] tracking-widest uppercase text-orange">
                Care
              </p>
              <p className="mt-2 font-display text-3xl font-semibold">
                $249<span className="text-base text-muted-foreground">/mo</span>
              </p>
              <p className="mt-2 text-sm leading-relaxed text-muted-foreground">
                Your site stays up, secure, and current. You never touch the
                machinery.
              </p>
              <ul className="mt-5 space-y-3">
                {CARE_POINTS.map((point) => (
                  <li
                    key={point}
                    className="flex gap-3 text-sm leading-relaxed text-foreground/85"
                  >
                    <span className="mt-1.5 h-1.5 w-1.5 shrink-0 rounded-full bg-orange" />
                    <span>{point}</span>
                  </li>
                ))}
              </ul>
            </Card>
            <Card accent>
              <p className="font-mono text-[11px] tracking-widest uppercase text-orange">
                Partner
              </p>
              <p className="mt-2 font-display text-3xl font-semibold">
                $899<span className="text-base text-muted-foreground">/mo</span>
              </p>
              <p className="mt-2 text-sm leading-relaxed text-muted-foreground">
                Care, plus the work that gets you found and keeps the back
                office improving.
              </p>
              <ul className="mt-5 space-y-3">
                {PARTNER_POINTS.map((point) => (
                  <li
                    key={point}
                    className="flex gap-3 text-sm leading-relaxed text-foreground/85"
                  >
                    <span className="mt-1.5 h-1.5 w-1.5 shrink-0 rounded-full bg-orange" />
                    <span>{point}</span>
                  </li>
                ))}
              </ul>
            </Card>
          </div>
          <p className="mt-6 text-sm leading-relaxed text-muted-foreground">
            Need more than that? Partner Plus / Fractional — from $1,999/mo,
            scoped per practice. A set number of hours a month, named work, a
            named cadence. Ask on the discovery call.
          </p>
        </section>

        <section className="mt-12">
          <Panel>
            <h2 className="font-display text-2xl font-semibold">
              How payment works
            </h2>
            <ul className="mt-4 space-y-3">
              {[
                "Projects are paid in thirds, tied to stages you can see: a third to start, a third at draft approval, a third before launch.",
                "No work begins until the start payment clears. That payment is credited to your total, and it is non-refundable once its stage has begun.",
                "Tools are paid by you, directly to the tool: booking, automation, hosting add-ons. I wire them together. I do not resell them.",
              ].map((line) => (
                <li
                  key={line}
                  className="flex gap-3 leading-relaxed text-foreground/85"
                >
                  <span className="mt-2 h-1.5 w-1.5 shrink-0 rounded-full bg-orange" />
                  <span>{line}</span>
                </li>
              ))}
            </ul>
            <div className="mt-6 flex flex-wrap gap-3">
              <Link
                href="/book"
                className="inline-flex items-center gap-2 bg-orange text-background font-mono text-xs font-bold px-5 py-2.5 rounded-lg tracking-wide hover:bg-orange/90 transition-colors"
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
