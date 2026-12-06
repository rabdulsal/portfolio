import type { Metadata } from "next";
import type { ReactNode } from "react";
import { Playfair_Display } from "next/font/google";
import Link from "next/link";
import BlogShell from "@/components/custom/BlogShell";
import { Panel, WavesBackdrop } from "@/components/custom/surfaces";
import { Reveal, ParallaxImage, ScanBar } from "@/components/custom/PresenceFx";
import FaqAccordion from "@/components/custom/FaqAccordion";
import { INDUSTRY_FAQ_CORE } from "@/components/custom/faqs";

export const metadata: Metadata = {
  title: "Web Design — A Website That Books | Rashad Salaam",
  description:
    "Practice websites that book, not brochures: services and prices up front, booking wired in, built to be found on Google and named by AI.",
};

// House style (Specimen A): Playfair headlines, numbered rule
// eyebrows, sharp square corners, scrollcraft motion — the same
// treatment as /services, /book, and /aeo.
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

const ROWS = [
  {
    n: "01",
    title: "Booking wired in",
    body: "Patients book from the page, at any hour. Your existing booking system connects to the site, confirmations go out on their own, and the phone stops being the only door.",
    image: "/screenshots/brightpath-dental.jpg",
    alt: "The Brightpath Dental concept site, with online booking",
  },
  {
    n: "02",
    title: "Services and prices, up front",
    body: "People decide in under a minute. The site answers what you do, what it costs, and what happens next, in plain language — before they ever have to call and ask.",
    image: "/images/home-help-web.jpg",
    alt: "A frosted glass browser window over a warm background",
  },
  {
    n: "03",
    title: "Built to be found",
    body: "The same build that books also feeds search: a complete Google profile, consistent listings, and pages written so AI can quote them. Found first, booked second.",
    image: "/images/home-help-search.jpg",
    alt: "A glass map with a gold location pin",
  },
];

const INCLUDED = [
  "Services and pricing pages, in plain language",
  "Booking wired into the system you already use",
  "Intake and contact forms that reach you",
  "Google profile connected and completed",
  "Built for phones first, tested before launch",
  "Kept secure, fast, and current after launch",
];

export default function WebDesignPage() {
  return (
    <BlogShell>
      <div className="relative min-h-screen">
        <WavesBackdrop image="/images/web-design-backdrop.jpg" />
        <main className="relative z-10 mx-auto max-w-6xl px-6 pt-12 pb-20">
        <Reveal>
          <Eyebrow>Services · Web design</Eyebrow>
          <h1 style={serif} className="mt-4 max-w-3xl text-4xl font-bold leading-tight md:text-5xl">
            A website that <span className="text-orange italic">books</span>, not a brochure.
          </h1>
          <p className="mt-5 max-w-2xl leading-relaxed text-muted-foreground">
            Most practice websites are brochures: nice to look at, silent,
            and finished the day they launch. A booking website works.
            It answers, it books, and it keeps working while you are with
            a patient.
          </p>
        </Reveal>
        <div className="mt-10">
          <ScanBar />
        </div>

        <div className="mt-12 space-y-14 md:space-y-20">
          {ROWS.map((row, i) => (
            <Reveal key={row.n}>
              <div className="grid items-center gap-8 md:grid-cols-2 md:gap-14">
                <ParallaxImage
                  src={row.image}
                  alt={row.alt}
                  className={`aspect-[4/3] ${i % 2 === 1 ? "md:order-2" : ""}`}
                />
                <div>
                  <p className="font-mono text-xs tracking-widest text-orange">{row.n}</p>
                  <h2 style={serif} className="mt-3 text-2xl font-bold md:text-3xl">
                    {row.title}
                  </h2>
                  <p className="mt-3 leading-relaxed text-muted-foreground">{row.body}</p>
                </div>
              </div>
            </Reveal>
          ))}
        </div>

        <Reveal>
          <div className="mt-16 grid overflow-hidden rounded-none border border-foreground/10 bg-background md:grid-cols-2">
            <div className="p-6 md:p-8">
              <Eyebrow>What is included</Eyebrow>
              <div className="mt-6 grid gap-y-3">
                {INCLUDED.map((item) => (
                  <p key={item} className="flex gap-3 leading-relaxed text-foreground/85">
                    <span className="mt-2 h-1.5 w-1.5 shrink-0 rounded-full bg-orange" />
                    {item}
                  </p>
                ))}
              </div>
            </div>
            <ParallaxImage
              bare
              src="/images/web-design-included-checks.jpg"
              alt="Three frosted glass panels with gold checkmarks"
              className="h-64 md:h-auto"
            />
          </div>
        </Reveal>

        <Reveal>
          <Panel className="mt-16">
            <h2 style={serif} className="text-2xl font-bold md:text-3xl">
              What is the phone costing you?
            </h2>
            <p className="mt-3 max-w-2xl leading-relaxed text-muted-foreground">
              A website that books starts with the calls you are missing.
              Put your own number on them — free, in your numbers only.
            </p>
            <Link
              href="/tools/missed-call-leak"
              className="mt-6 inline-block rounded-none bg-orange px-6 py-3 font-mono text-xs font-bold tracking-widest text-white uppercase transition-opacity hover:opacity-85"
            >
              Run the Missed-Call Leak Calculator
            </Link>
          </Panel>
        </Reveal>

        <Reveal>
          <div className="mt-16">
            <Eyebrow>Questions</Eyebrow>
            <h2 style={serif} className="mt-4 mb-8 text-3xl font-bold md:text-4xl">
              Asked, answered.
            </h2>
            <FaqAccordion items={INDUSTRY_FAQ_CORE} />
          </div>
        </Reveal>

        <Reveal>
          <p className="mt-14 font-mono text-xs tracking-widest text-muted-foreground uppercase">
            The other services:{" "}
            <Link href="/seo" className="text-orange hover:text-foreground">
              Search optimization
            </Link>{" "}
            ·{" "}
            <Link href="/aeo" className="text-orange hover:text-foreground">
              AI answers
            </Link>{" "}
            ·{" "}
            <Link href="/services" className="text-orange hover:text-foreground">
              All services
            </Link>
          </p>
        </Reveal>

        <Reveal>
          <Panel className="mt-8 text-center">
            <h2 style={serif} className="mb-3 text-3xl font-bold md:text-4xl">
              Start with the check.
            </h2>
            <p className="mx-auto mb-8 max-w-xl text-sm leading-relaxed text-muted-foreground md:text-base">
              Thirty minutes, free, and you leave with the findings whether
              we work together or not.
            </p>
            <Link
              href="/book"
              className="inline-block rounded-none bg-primary px-6 py-3 font-mono text-xs tracking-widest text-primary-foreground uppercase transition-opacity hover:opacity-85"
            >
              Book the free discovery call
            </Link>
          </Panel>
        </Reveal>
        </main>
      </div>
    </BlogShell>
  );
}
