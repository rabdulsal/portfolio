import type { Metadata } from "next";
import Link from "next/link";
import BlogShell from "@/components/custom/BlogShell";
import { WavesBackdrop, Panel, Card } from "@/components/custom/surfaces";

export const metadata: Metadata = {
  title: "AI Consulting Pricing | Salaam Solutions",
  description:
    "AI consulting pricing from Salaam Solutions: workflow audits, fixed-scope workflow builds, and back-office bundles for local practices.",
  robots: { index: false, follow: false },
};

const MODEL = [
  {
    title: "Builds are projects",
    body: "A build has a fixed scope and a fixed price, paid in thirds. You are buying a finished, working workflow. Not hours.",
  },
  {
    title: "A retainer comes after",
    body: "Monthly support starts only after a build is live. It keeps the workflow tuned and extends it. I do not sell retainers cold.",
  },
  {
    title: "Hourly is only overage",
    body: "Extra work inside an agreement is $150/hr. It is never the headline offer, and it is agreed before it is done.",
  },
];

const PRICES = [
  {
    name: "Workflow audit",
    price: "From $750",
    line: "One workflow, mapped in writing. You see where the time goes, and what the first build would cost.",
  },
  {
    name: "Single workflow build",
    price: "From $1,500",
    line: "Scheduling, follow-ups, the inbox, or payments. The right tools wired together. Your team trained on it.",
  },
  {
    name: "Back-office bundle",
    price: "From $3,600",
    line: "Two or three workflows wired together, so the back office runs as one system instead of three workarounds.",
  },
  {
    name: "Team training and handoff",
    price: "From $600",
    line: "Your team learns the workflow in person. Nobody is left guessing after I leave.",
  },
];

export default function AiConsultingPricingPage() {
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
          Salaam Solutions · Pricing · AI consulting
        </p>
        <h1 className="mt-3 font-display text-4xl font-bold leading-tight md:text-5xl">
          AI
          <br />
          <span className="text-orange">consulting.</span>
        </h1>
        <p className="mt-5 max-w-3xl leading-relaxed text-muted-foreground">
          Everyone says to use AI. This is what it costs to have it set up
          properly, inside the work your practice already does. Bring the
          report or the spreadsheet that eats your afternoon. I map the right
          tools to it, set them up, and build the custom piece when the shelf
          runs out.
        </p>

        <section className="mt-12">
          <h2 className="font-mono text-[11px] tracking-widest uppercase text-muted-foreground">
            How the pricing works
          </h2>
          <div className="mt-5 grid gap-4 md:grid-cols-3">
            {MODEL.map((item) => (
              <Card key={item.title}>
                <h3 className="font-display text-xl font-semibold">{item.title}</h3>
                <p className="mt-2 text-sm leading-relaxed text-muted-foreground">
                  {item.body}
                </p>
              </Card>
            ))}
          </div>
        </section>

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
            <p className="mt-6 border-t border-foreground/10 pt-4 text-sm leading-relaxed text-muted-foreground">
              The audit covers how your office works inside. It is different
              from the Web Presence Assessment, which covers how your business
              looks from outside, on Google and in AI answers.
            </p>
            <p className="mt-3 text-sm leading-relaxed text-muted-foreground">
              After a build, ongoing support moves to the Partner tier on the
              pricing page: $899/mo. The workflow stays watched, tuned, and
              extended.
            </p>
          </Panel>
        </section>

        <section className="mt-12">
          <Panel>
            <h2 className="font-display text-2xl font-semibold">
              Start with one workflow
            </h2>
            <p className="mt-2 leading-relaxed text-foreground/85">
              Pick the one that eats the most time. We scope it on a free
              discovery call, and the price is fixed in writing before
              anything begins.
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
