import type { Metadata } from "next";
import type { ReactNode } from "react";
import { Playfair_Display } from "next/font/google";
import BlogShell from "@/components/custom/BlogShell";
import AdvisoryForm from "@/components/AdvisoryForm";
import { WavesBackdrop, Panel } from "@/components/custom/surfaces";
import FaqAccordion from "@/components/custom/FaqAccordion";
import type { FaqItem } from "@/components/custom/faqs";
import { Reveal, ScanBar, ParallaxImage } from "@/components/custom/PresenceFx";

export const metadata: Metadata = {
  title: "30-Minute Advisory Session | Rashad Salaam",
  description:
    "Thirty minutes of direct advice on your website, your AI tools, or your back office. Bring one problem. Leave with a plan and a first step. $29.99.",
};

// House style (Specimen A, chosen 2026-12-05): Playfair headlines,
// numbered rule eyebrows, sharp square corners. Same treatment as
// /book and /services. This page is the paid door, kept separate from
// /book on purpose: the free discovery call for practices lives
// there, the paid advisory session lives here, and the two offers
// never share a page (decided 2026-12-09).
const playfair = Playfair_Display({
  subsets: ["latin"],
  weight: ["400", "500", "600", "700", "800", "900"],
  style: ["normal", "italic"],
});
const serif = { fontFamily: `${playfair.style.fontFamily}, Georgia, serif` };

function Eyebrow({ n, children }: { n?: string; children: ReactNode }) {
  return (
    <p className="flex items-center gap-3 font-mono text-[11px] tracking-[0.25em] uppercase text-muted-foreground">
      {n ? <span className="font-semibold text-orange">{n}</span> : null}
      <span className="h-px w-10 bg-orange" aria-hidden="true" />
      <span>{children}</span>
    </p>
  );
}

const STEPS = [
  {
    n: "1",
    img: "/images/advisory-step-1.jpg",
    alt: "A frosted-glass calendar with one day marked in orange beside a clock",
    title: "Book your time",
    body: "The short form below asks what the problem is, so the clock starts working, not warming up. I reply with a payment link and a scheduling link. Your slot is confirmed when payment lands.",
  },
  {
    n: "2",
    img: "/images/advisory-step-2.jpg",
    alt: "Two frosted-glass speech bubbles, one dotted orange, one dotted teal",
    title: "We talk for 30 minutes",
    body: "One problem, worked properly. You get a direct answer, the reasoning behind it, and a first step you can take the same day.",
  },
  {
    n: "3",
    img: "/images/advisory-step-3.jpg",
    alt: "A frosted-glass page with written lines and a teal pen beside it",
    title: "You get the recap in writing",
    body: "A short summary lands in your inbox after the call: what we decided, why, and the first step. Yours to keep, whether or not we ever work together.",
  },
];

const NOT_BLOCKS: {
  title: string;
  body: string;
  href?: string;
  link?: string;
}[] = [
  {
    title: "Not a full audit",
    body: "Thirty minutes holds one problem, worked well. A full review of your web presence is a bigger job, and for local practices it starts free with the discovery call.",
    href: "/book",
    link: "See the free discovery call →",
  },
  {
    title: "Not a build",
    body: "You leave with direction, not deliverables. If the plan turns into a project, that is a separate conversation, with its own scope and price.",
  },
  {
    title: "Not a sales call in disguise",
    body: "You are paying for the advice. The advice is the product. Nothing on the call is a funnel into anything else.",
  },
];

const ADVISORY_FAQS: FaqItem[] = [
  {
    q: "What kinds of problems fit?",
    a: "Anything where an experienced builder's judgment saves you weeks: a tool choice, a website that is not converting, an AI feature you are weighing, a back office process held together by hand. If your problem sits outside what I know, I will tell you in the first five minutes and refund you in full.",
  },
  {
    q: "Why charge for this when the discovery call is free?",
    a: "Different doors for different people. The discovery call is for local practices considering ongoing work together. This session is for anyone who wants the answer itself, with no project behind it. The fee keeps the advice honest: I work for the person on the call, not for a sale after it.",
  },
  {
    q: "What if I need more than 30 minutes?",
    a: "Then the recap will say so, plainly, and name what the bigger job looks like. You decide from there. There is no meter running past the half hour.",
  },
  {
    q: "Can I book more than one session?",
    a: "Yes, when the problem earns it. Most people need one. Bring the next problem when you have it.",
  },
];

export default function AdvisoryPage() {
  return (
    <BlogShell>
      <WavesBackdrop image="/images/book-arcs.jpg" />
      <main className="relative z-10 mx-auto max-w-6xl px-6 pt-12 pb-20">
        <Reveal>
          <Panel>
            <div className="grid items-center gap-8 md:grid-cols-[1.15fr_1fr]">
              <div>
            <Eyebrow>Paid advisory · 30 minutes · $29.99</Eyebrow>
            <h1
              style={serif}
              className="mt-4 text-3xl font-semibold leading-tight md:text-5xl"
            >
              Bring one problem. Leave with a{" "}
              <span className="text-orange italic">plan.</span>
            </h1>
            <p className="mt-5 max-w-2xl leading-relaxed text-muted-foreground">
              Thirty minutes of direct advice on your website, your AI
              tools, or your back office, from a builder with a decade of
              enterprise software behind him. A dollar a minute. No
              retainer. No pitch.
            </p>
            <a
              href="#book"
              className="mt-7 inline-block rounded-none bg-orange px-6 py-3 font-mono text-xs tracking-widest uppercase text-white transition hover:opacity-90"
            >
              Book your 30 minutes →
            </a>
            <p className="mt-4 text-sm text-muted-foreground">
              Three slots a week. When they are gone, the week is closed.
            </p>
              </div>
              <ParallaxImage
                src="/images/advisory-hero.jpg"
                alt="A tangled knot of thread resolving into one straight line"
                className="aspect-[4/3] w-full"
              />
            </div>
          </Panel>
        </Reveal>
        <div className="mt-10">
          <ScanBar />
        </div>

        <Reveal>
          <section className="mt-12">
            <Eyebrow n="01">What this is</Eyebrow>
            <h2
              style={serif}
              className="mt-4 text-4xl font-bold leading-tight md:text-5xl"
            >
              One problem, worked <span className="text-orange italic">properly.</span>
            </h2>
            <div className="mt-8 max-w-3xl space-y-4 leading-relaxed text-foreground/85">
              <p>
                You have a question you keep circling. Which tool. Which
                direction. Whether the thing you are about to pay for is
                worth paying for. This session is where it gets answered,
                by someone who builds this work for a living.
              </p>
              <p>
                Bring the problem as it stands. Messy is fine. Thirty
                minutes later you have a plan, the reasoning behind it, and
                a first step small enough to take the same day.
              </p>
            </div>
          </section>
        </Reveal>

        <Reveal>
          <section className="mt-12">
            <Eyebrow n="02">How it works</Eyebrow>
            <h2
              style={serif}
              className="mt-4 text-4xl font-bold leading-tight md:text-5xl"
            >
              How it <span className="text-orange italic">works.</span>
            </h2>
            <div className="mt-10 space-y-12 md:space-y-16">
              {STEPS.map((step, i) => (
                <Reveal key={step.n}>
                  <div className="grid items-center gap-8 md:grid-cols-2 md:gap-14">
                    <ParallaxImage
                      src={step.img}
                      alt={step.alt}
                      className={`aspect-[4/3] ${i % 2 === 1 ? "md:order-2" : ""}`}
                    />
                    <div>
                      <p
                        style={serif}
                        className="text-4xl font-semibold text-orange md:text-5xl"
                      >
                        {step.n}
                      </p>
                      <h3
                        style={serif}
                        className="mt-3 text-2xl font-semibold md:text-3xl"
                      >
                        {step.title}
                      </h3>
                      <p className="mt-3 leading-relaxed text-muted-foreground">
                        {step.body}
                      </p>
                    </div>
                  </div>
                </Reveal>
              ))}
            </div>
          </section>
        </Reveal>

        <Reveal>
          <section className="mt-12">
            <Eyebrow n="03">What it is not</Eyebrow>
            <h2
              style={serif}
              className="mt-4 text-4xl font-bold leading-tight md:text-5xl"
            >
              What it is <span className="text-orange italic">not.</span>
            </h2>
            <div className="mt-8 grid gap-px border border-foreground/10 bg-foreground/10 md:grid-cols-3">
              {NOT_BLOCKS.map((block) => (
                <div key={block.title} className="bg-background p-6 md:p-8">
                  <h3 style={serif} className="text-xl font-semibold">
                    {block.title}
                  </h3>
                  <p className="mt-3 text-sm leading-relaxed text-muted-foreground">
                    {block.body}
                  </p>
                  {block.href ? (
                    <a
                      href={block.href}
                      className="mt-4 inline-block font-mono text-xs tracking-widest uppercase text-orange hover:text-foreground"
                    >
                      {block.link}
                    </a>
                  ) : null}
                </div>
              ))}
            </div>
          </section>
        </Reveal>

        <div id="book" className="mt-12 scroll-mt-24">
          <Eyebrow n="04">Book the session</Eyebrow>
        </div>
        <Reveal>
          <Panel className="mt-5">
            <div className="max-w-2xl">
              <h2 style={serif} className="text-2xl font-bold md:text-3xl">
                Book your 30 minutes · $29.99
              </h2>
              <p className="mt-4 leading-relaxed text-muted-foreground">
                Tell me the problem. I reply with a payment link and a
                scheduling link, and your slot is confirmed when payment
                lands.
              </p>
              <AdvisoryForm />
              <p className="mt-6 text-sm leading-relaxed text-muted-foreground">
                Payment confirms the slot. Reschedule once, up to 12 hours
                before, at no charge. If I cannot help with your problem, I
                will say so in the first five minutes and refund you in
                full.
              </p>
            </div>
          </Panel>
        </Reveal>

        <Reveal>
          <section className="mt-12">
            <Eyebrow n="05">Questions</Eyebrow>
            <h2
              style={serif}
              className="mt-4 text-4xl font-bold leading-tight md:text-5xl"
            >
              Questions<span className="text-orange">.</span>
            </h2>
            <div className="mt-8">
              <FaqAccordion items={ADVISORY_FAQS} />
            </div>
          </section>
        </Reveal>
      </main>
    </BlogShell>
  );
}
