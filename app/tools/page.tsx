import type { Metadata } from "next";
import { Playfair_Display } from "next/font/google";

const playfair = Playfair_Display({
  subsets: ["latin"],
  weight: ["400", "500", "600", "700", "800", "900"],
  style: ["normal", "italic"],
});
const serif = { fontFamily: `${playfair.style.fontFamily}, Georgia, serif` };
import Link from "next/link";

// DROP-IN CHECK: Confirm the real prop API for Panel and Card in
// "@/components/custom/surfaces" before merging — className / children /
// as props are assumed here and may need adjusting to the actual API.
import { Card, Panel, WavesBackdrop } from "@/components/custom/surfaces";
import BlogShell from "@/components/custom/BlogShell";
import { Reveal, ParallaxImage } from "@/components/custom/PresenceFx";

export const metadata: Metadata = {
  title: "Tools — Practice Calculators | Rashad Salaam",
  description:
    "Free calculators for your practice. Put your own number on missed calls, empty chairs, and patients due back — in minutes, with your numbers only.",
};

const calculators = [
  {
    name: "Missed-Call Leak Calculator",
    image: "/images/tools-abstract-missed-call.jpg",
    alt: "A frosted glass telephone handset over broken rings of teal, gold, and orange glass",
    href: "/tools/missed-call-leak",
    promise: "What the calls you miss are worth — in your numbers, not a stat.",
    looksAt:
      "Looks at the calls that ring out and what a new patient is worth to you.",
    linkText: "Run the calculator",
  },
  {
    name: "No-Show Cost Calculator",
    image: "/images/tools-abstract-no-show.jpg",
    alt: "A glass calendar grid lit in gold with one empty square in the middle",
    href: "/tools/no-show-cost",
    promise: "What empty chairs cost you a month.",
    looksAt: "Looks at the appointments that get booked and never happen.",
    linkText: "Run the calculator",
  },
  {
    name: "Recall & Reactivation Calculator",
    image: "/images/tools-abstract-recall.jpg",
    alt: "A stack of frosted glass file cards circled by a gold arrow",
    href: "/tools/recall-reactivation",
    promise: "How many patients are sitting in your file, due back, unbooked.",
    looksAt: "Looks at the patients who were due back and never got the call.",
    linkText: "Run the calculator",
  },
];

const checks = [
  {
    name: "Local Standing Check",
    image: "/images/tools-abstract-local-standing.jpg",
    alt: "Three glass map pins of increasing height, the tallest glowing gold",
    href: "/book",
    promise:
      "See exactly how you stack up against the three practices your patients also find.",
    detail:
      "We run it before your discovery call and walk you through what we found.",
    linkText: "Book a free discovery call",
  },
  {
    name: "Booking Friction Check",
    image: "/images/aeo-step-booking.jpg",
    alt: "A glass calendar card with one day highlighted above a plum booking button",
    href: "/book",
    promise:
      "How difficult is it for a patient or customer to find you and get booked?",
    detail: "Learn the friction that is slowing down your scheduling flow.",
    linkText: "Book a free discovery call",
  },
  {
    name: "AI Visibility Check",
    image: "/images/presence-aeo-answers.jpg",
    alt: "Layered frosted glass in warm tones",
    href: "/aeo",
    promise: "When customers ask AI for a practice like yours, do you show up?",
    detail: "Run it yourself. See where you stand before we talk.",
    linkText: "Try the free check",
  },
];

const cardLinkClassName =
  "mt-6 inline-flex items-center justify-center rounded-none bg-primary px-5 py-2.5 font-mono text-xs font-medium tracking-widest uppercase text-primary-foreground transition hover:opacity-85 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary/40 focus-visible:ring-offset-2";

export default function CalculatorsPage() {
  return (
    <BlogShell>
      <WavesBackdrop image="/images/aeo-circles.jpg" />
      <main className="relative z-10 mx-auto w-full max-w-6xl px-6 py-16 sm:py-20">
        <Reveal>
          <Panel>
            <p className="flex items-center gap-3 font-mono text-[11px] tracking-[0.25em] uppercase text-muted-foreground">
              <span className="h-px w-10 bg-orange" aria-hidden="true" />
              <span>Practice calculators</span>
            </p>
            <h1
              style={serif}
              className="mt-4 text-4xl font-semibold sm:text-5xl"
            >
              Know your numbers.
            </h1>
            <p className="mt-6 max-w-2xl text-base leading-relaxed text-foreground/75">
              Every practice leaks money in places it cannot see — the phone,
              the schedule, the patient file. These calculators put your own
              number on three of those leaks. Free to run. Your numbers, nobody
              else&apos;s.
            </p>
          </Panel>
        </Reveal>

        <Reveal>
          <section aria-label="Self-serve calculators" className="mt-12">
            <div className="grid gap-6 md:grid-cols-3">
              {calculators.map((calculator) => (
                <Card key={calculator.href} className="flex flex-col">
                  <ParallaxImage
                    bare
                    src={calculator.image}
                    alt={calculator.alt}
                    className="-m-6 mb-6 h-44 md:-m-8 md:mb-8"
                  />
                  <h2 style={serif} className="text-xl font-semibold">
                    {calculator.name}
                  </h2>
                  <p className="mt-3 leading-relaxed text-foreground/75">
                    {calculator.promise}
                  </p>
                  <p className="mt-3 text-sm leading-relaxed text-foreground/60">
                    {calculator.looksAt}
                  </p>
                  <div className="mt-auto">
                    <Link href={calculator.href} className={cardLinkClassName}>
                      {calculator.linkText}
                    </Link>
                  </div>
                </Card>
              ))}
            </div>
          </section>
        </Reveal>

        <Reveal>
          <section aria-labelledby="checks-heading" className="mt-20">
            <h2
              id="checks-heading"
              style={serif}
              className="text-3xl font-semibold"
            >
              Checks we run for you
            </h2>
            <p className="mt-3 max-w-2xl leading-relaxed text-foreground/75">
              No form. No homework. We do the looking, then walk you through it.
            </p>
            <div className="mt-8 grid gap-6 md:grid-cols-3">
              {checks.map((check) => (
                <Card key={check.name} className="flex flex-col">
                  <ParallaxImage
                    bare
                    src={check.image}
                    alt={check.alt}
                    className="-m-6 mb-6 h-44 md:-m-8 md:mb-8"
                  />
                  <h3 style={serif} className="text-xl font-semibold">
                    {check.name}
                  </h3>
                  <p className="mt-3 leading-relaxed text-foreground/75">
                    {check.promise}
                  </p>
                  <p className="mt-3 text-sm leading-relaxed text-foreground/60">
                    {check.detail}
                  </p>
                  <div className="mt-auto">
                    <Link href={check.href} className={cardLinkClassName}>
                      {check.linkText}
                    </Link>
                  </div>
                </Card>
              ))}
            </div>
          </section>
        </Reveal>

        <Reveal>
          <Panel className="mt-20 text-center">
            <p className="mx-auto max-w-2xl text-lg leading-relaxed">
              Every check ends the same way: a free 30-minute discovery call,
              and one clear first step.
            </p>
            <Link href="/book" className={cardLinkClassName}>
              Book a free discovery call
            </Link>
          </Panel>
        </Reveal>
      </main>
    </BlogShell>
  );
}
