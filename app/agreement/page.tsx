import type { Metadata } from "next";
import BlogShell from "@/components/custom/BlogShell";

export const metadata: Metadata = {
  title: "Client Agreement | Rashad Media",
  description:
    "The Rashad Media client agreement, in plain language: what is built, what it costs in three payments, and the terms both sides work under.",
  robots: { index: false, follow: false },
};

const STAGES = [
  {
    step: "Stage One · $500 to start",
    title: "Start and setup",
    body: "Work begins when the first payment clears. We set up access, gather your materials, audit how your business shows up on Google and in AI answers, and agree the build plan in writing. This stage ends with something you can see: the audit and the plan.",
  },
  {
    step: "Stage Two · $500 at approval",
    title: "Build and draft",
    body: "Your website and booking path are built and shown to you as a working draft. You review it, we revise it together, and your written approval of the draft releases the second payment and moves us to launch.",
  },
  {
    step: "Stage Three · $500 before launch",
    title: "Launch and handover",
    body: "The final payment lands before anything goes live. Then the site launches, your Google Business Profile is finished and linked, booking is tested end to end, and everything is handed over with a short walkthrough.",
  },
];

const BEFORE_WE_START = [
  "Access to your Google Business Profile, website, and booking tool, granted once, up front.",
  "Your logo, photos, and service details, or your go-ahead for us to work from what is public.",
  "Tool subscriptions in your business's name, billed to your business. Our fee buys work, not software.",
  "One short check-in a week while we build. That call is how this stays steered.",
];

const NOT_INCLUDED = [
  {
    title: "Ongoing care and management",
    body: "Monthly website care, profile upkeep, and review campaigns after launch. A separate monthly service, priced separately, cancellable monthly.",
  },
  {
    title: "Paid advertising",
    body: "Running Google or Meta ad campaigns. If we ever test ads, the spend is paid by your business directly and the management is scoped on its own.",
  },
  {
    title: "Content beyond the build",
    body: "Ongoing blog posts, social media posting, and email campaigns after launch. Separate services, quoted separately.",
  },
  {
    title: "Custom software",
    body: "New apps or systems built from scratch. We connect tools that already exist; anything beyond that is a separate conversation with its own price.",
  },
];

export default function AgreementPage() {
  return (
    <BlogShell>
      <main className="mx-auto max-w-3xl px-6 pt-12 pb-20">
        <p className="font-mono text-[11px] tracking-widest uppercase text-orange">
          Rashad Media · Client Agreement · Draft
        </p>
        <h1 className="mt-3 font-display text-3xl font-semibold leading-tight text-white md:text-5xl">
          Working together, in writing
        </h1>
        <p className="mt-5 leading-relaxed text-muted-foreground">
          This agreement is between Salaam Solutions LLC, doing business as
          Rashad Media, and your business. It says what gets built, what it
          costs, and what each side owes the other, in plain language, before
          any money moves. It is a working draft for review, not legal advice,
          and it gets an attorney&apos;s pass before anyone signs.
        </p>
        <p className="mt-5 leading-relaxed text-muted-foreground">
          You have seen the demo and the free AI Visibility Check. If you want
          to start, this is the paper that starts it: three payments of $500,
          each one buying a stage you can see.
        </p>

        <section className="mt-12 rounded-xl border border-white/10 p-6">
          <p className="font-mono text-[11px] tracking-widest uppercase text-orange">
            The work · Three stages · $1,500 total in this example
          </p>
          <h2 className="mt-3 font-display text-2xl font-semibold text-white">
            Each payment buys a stage
          </h2>
          <div className="mt-6 grid gap-4">
            {STAGES.map((item) => (
              <div
                key={item.step}
                className="rounded-xl border border-white/10 p-5"
              >
                <p className="font-mono text-[11px] tracking-widest uppercase text-orange">
                  {item.step}
                </p>
                <h3 className="mt-2 font-display text-lg font-semibold text-white">
                  {item.title}
                </h3>
                <p className="mt-2 text-sm leading-relaxed text-muted-foreground">
                  {item.body}
                </p>
              </div>
            ))}
          </div>
          <h3 className="mt-8 font-mono text-[11px] tracking-widest uppercase text-muted-foreground">
            Before we start, we need four things from you
          </h3>
          <ul className="mt-4 space-y-3">
            {BEFORE_WE_START.map((line) => (
              <li
                key={line}
                className="flex gap-3 text-sm leading-relaxed text-muted-foreground"
              >
                <span className="mt-1.5 h-1.5 w-1.5 shrink-0 rounded-full bg-orange" />
                <span>{line}</span>
              </li>
            ))}
          </ul>
        </section>

        <section className="mt-8 rounded-xl border border-white/10 p-6">
          <h2 className="font-display text-2xl font-semibold text-white">
            The payment terms, plainly
          </h2>
          <ul className="mt-4 space-y-3">
            {[
              "$1,500 total in this example, in three payments of $500: on signing, at draft approval, and before launch. On a different total, the same thirds apply.",
              "Every payment is credited against the total. You are never paying twice.",
              "No work begins until the first payment has cleared.",
              "Each payment is non-refundable once its stage has begun. That stage is reserved time and work started for your business, and it cannot be resold.",
              "If we cannot deliver a stage, the unused portion of its payment is refunded. Non-refundable protects work done, not work never delivered.",
              "The final payment is due before the site goes live or final files are handed over.",
            ].map((line) => (
              <li
                key={line}
                className="flex gap-3 text-sm leading-relaxed text-muted-foreground"
              >
                <span className="mt-1.5 h-1.5 w-1.5 shrink-0 rounded-full bg-orange" />
                <span>{line}</span>
              </li>
            ))}
          </ul>
        </section>

        <section className="mt-12">
          <h2 className="font-mono text-[11px] tracking-widest uppercase text-muted-foreground">
            Not included in this agreement
          </h2>
          <p className="mt-4 leading-relaxed text-muted-foreground">
            So there are no surprises later: the fee covers the stages above,
            and only those. These are separate services with their own pricing,
            available whenever you want them, never folded quietly into this
            fee.
          </p>
          <div className="mt-5 grid gap-4 sm:grid-cols-2">
            {NOT_INCLUDED.map((item) => (
              <div
                key={item.title}
                className="rounded-xl border border-white/10 p-5"
              >
                <h3 className="font-display text-lg font-semibold text-white">
                  {item.title}
                </h3>
                <p className="mt-2 text-sm leading-relaxed text-muted-foreground">
                  {item.body}
                </p>
              </div>
            ))}
          </div>
        </section>

        <section className="mt-12 rounded-xl border border-white/10 p-6">
          <h2 className="font-display text-2xl font-semibold text-white">
            The rest of the terms, plainly
          </h2>
          <ul className="mt-4 space-y-3">
            {[
              "Two rounds of revisions are included at each stage. Further changes are quoted before they are done, never billed as a surprise.",
              "Your content, photos, and the finished website are yours once the final payment lands. Our templates, tools, and working methods stay ours.",
              "We do not need, and will not take, your customers' private records. Your business systems hold that data; we work on the public and booking side.",
              "Anything your business approves in writing is what goes live. Nothing speaks for your business without your sign-off.",
              "If materials or approvals from your side are delayed, the launch date moves with them. That is a shared schedule, not a breach by either side.",
              "Either side may end this agreement in writing. You pay for stages completed, we hand over the work finished to that point, and neither side owes the stages not yet begun.",
            ].map((line) => (
              <li
                key={line}
                className="flex gap-3 text-sm leading-relaxed text-muted-foreground"
              >
                <span className="mt-1.5 h-1.5 w-1.5 shrink-0 rounded-full bg-orange" />
                <span>{line}</span>
              </li>
            ))}
          </ul>
        </section>

        <section className="mt-12 rounded-xl border border-white/10 p-6">
          <h2 className="font-display text-2xl font-semibold text-white">
            Agreed and signed
          </h2>
          <p className="mt-4 leading-relaxed text-muted-foreground">
            Signing below accepts this agreement and releases the first $500
            payment, which starts Stage One.
          </p>
          <div className="mt-8 grid gap-8 sm:grid-cols-2">
            <div>
              <p className="font-mono text-[11px] tracking-widest uppercase text-muted-foreground">
                For the client business
              </p>
              <div className="mt-10 border-b border-white/20" />
              <p className="mt-2 text-sm text-muted-foreground">
                Signature, name, title, date
              </p>
            </div>
            <div>
              <p className="font-mono text-[11px] tracking-widest uppercase text-muted-foreground">
                For Salaam Solutions LLC, dba Rashad Media
              </p>
              <div className="mt-10 border-b border-white/20" />
              <p className="mt-2 text-sm text-muted-foreground">
                Rashad Salaam, Founder · Date
              </p>
            </div>
          </div>
          <p className="mt-8 text-sm leading-relaxed text-muted-foreground">
            Draft for iteration and attorney review. Not legal advice, and not
            for signing until that review is done.
          </p>
        </section>
      </main>
    </BlogShell>
  );
}
